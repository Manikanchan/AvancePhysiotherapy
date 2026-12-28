import { clinic } from "./clinic";

export function whatsappUrl(message?: string) {
  const text = encodeURIComponent(
    message ??
      `Hi Avance Physiotherapy, I'd like to enquire about an appointment with ${clinic.doctorPrimary}.`,
  );
  return `https://wa.me/${clinic.whatsapp}?text=${text}`;
}

export function reminderWhatsAppUrl(params: {
  patientName: string;
  date: string;
  time: string;
  doctorName: string;
}) {
  const message = `Hi ${params.patientName}, reminder from Avance Physiotherapy: your appointment with ${params.doctorName} is on ${params.date} at ${params.time}. Reply if you need to reschedule.`;
  return whatsappUrl(message);
}
