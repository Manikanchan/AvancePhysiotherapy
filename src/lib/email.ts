import { Resend } from "resend";
import { clinic } from "@/lib/clinic";

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

function fromAddress() {
  const configured =
    process.env.RESEND_FROM_EMAIL ??
    "Avance Physiotherapy <onboarding@resend.dev>";
  // Resend cannot send from gmail.com / yahoo / etc. — only verified domains
  // or their test address onboarding@resend.dev
  if (/@(gmail|googlemail|yahoo|outlook|hotmail)\.com>/i.test(configured)) {
    return "Avance Physiotherapy <onboarding@resend.dev>";
  }
  return configured;
}

export async function sendBookingConfirmationEmail(input: {
  to: string;
  patientName: string;
  doctorName: string;
  serviceName: string;
  date: string;
  time: string;
  status: "pending" | "confirmed";
}) {
  const resend = getResend();
  if (!resend) {
    return { ok: false as const, skipped: true as const, reason: "RESEND_API_KEY missing" };
  }

  const statusLine =
    input.status === "pending"
      ? "We have received your request and will confirm shortly."
      : "Your appointment is confirmed.";

  const { error } = await resend.emails.send({
    from: fromAddress(),
    to: input.to,
    subject: `Avance Physiotherapy — appointment ${input.status}`,
    text: [
      `Hi ${input.patientName},`,
      "",
      statusLine,
      "",
      `Service: ${input.serviceName}`,
      `Doctor: ${input.doctorName}`,
      `When: ${input.date} at ${input.time} (${clinic.timezone})`,
      "",
      `Clinic: ${clinic.address}, ${clinic.city}`,
      `Phone: ${clinic.phoneDisplay}`,
      `Email: ${clinic.email}`,
      "",
      "— Avance Physiotherapy (AP)",
    ].join("\n"),
  });

  if (error) {
    return { ok: false as const, skipped: false as const, reason: error.message };
  }
  return { ok: true as const, skipped: false as const };
}

export async function sendAppointmentReminderEmail(input: {
  to: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
}) {
  const resend = getResend();
  if (!resend) {
    return { ok: false as const, skipped: true as const, reason: "RESEND_API_KEY missing" };
  }

  const { error } = await resend.emails.send({
    from: fromAddress(),
    to: input.to,
    subject: `Reminder: Avance Physiotherapy on ${input.date}`,
    text: [
      `Hi ${input.patientName},`,
      "",
      `Friendly reminder: your appointment with ${input.doctorName} is on ${input.date} at ${input.time}.`,
      "",
      `Need to reschedule? Reply to this email or WhatsApp ${clinic.phoneDisplay}.`,
      "",
      "— Avance Physiotherapy (AP)",
    ].join("\n"),
  });

  if (error) {
    return { ok: false as const, skipped: false as const, reason: error.message };
  }
  return { ok: true as const, skipped: false as const };
}

export async function sendWaitlistOfferEmail(input: {
  to: string;
  patientName: string;
  date: string;
  time: string;
  doctorName: string;
}) {
  const resend = getResend();
  if (!resend) {
    return { ok: false as const, skipped: true as const, reason: "RESEND_API_KEY missing" };
  }

  const { error } = await resend.emails.send({
    from: fromAddress(),
    to: input.to,
    subject: `Slot opened at Avance Physiotherapy — ${input.date}`,
    text: [
      `Hi ${input.patientName},`,
      "",
      `A slot opened with ${input.doctorName} on ${input.date} at ${input.time}.`,
      "Reply to this email or WhatsApp us to claim it.",
      "",
      `WhatsApp: ${clinic.phoneDisplay}`,
      "",
      "— Avance Physiotherapy (AP)",
    ].join("\n"),
  });

  if (error) {
    return { ok: false as const, skipped: false as const, reason: error.message };
  }
  return { ok: true as const, skipped: false as const };
}
