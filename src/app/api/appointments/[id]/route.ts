import { NextResponse } from "next/server";
import { splitStartsAt } from "@/lib/appointments";
import { sendBookingConfirmationEmail } from "@/lib/email";
import type { AppointmentStatus } from "@/types/database";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";

const allowed: AppointmentStatus[] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
  "no_show",
];

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Ctx) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const { id } = await context.params;
  let body: { status?: AppointmentStatus };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.status || !allowed.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("appointments")
    .update({ status: body.status })
    .eq("id", id)
    .select(
      "id, status, patient_name, patient_email, starts_at, doctors(name), services(name)",
    )
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  let email:
    | { ok: boolean; skipped?: boolean; reason?: string }
    | undefined;

  if (body.status === "confirmed" && data.patient_email) {
    const { date, time } = splitStartsAt(data.starts_at);
    const doctors = data.doctors as { name?: string } | { name?: string }[] | null;
    const services = data.services as
      | { name?: string }
      | { name?: string }[]
      | null;
    const doctorName = Array.isArray(doctors)
      ? doctors[0]?.name
      : doctors?.name;
    const serviceName = Array.isArray(services)
      ? services[0]?.name
      : services?.name;

    email = await sendBookingConfirmationEmail({
      to: data.patient_email,
      patientName: data.patient_name,
      doctorName: doctorName ?? "your physiotherapist",
      serviceName: serviceName ?? "Physiotherapy",
      date,
      time,
      status: "confirmed",
    });
  }

  return NextResponse.json({ ok: true, appointment: data, email });
}
