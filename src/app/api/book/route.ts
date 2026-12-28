import { NextResponse } from "next/server";
import { clinic, doctorsSeed, servicesSeed } from "@/lib/clinic";
import { sendBookingConfirmationEmail } from "@/lib/email";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";

type Body = {
  serviceId?: string;
  doctorId?: string;
  date?: string;
  time?: string;
  name?: string;
  email?: string;
  phone?: string;
  notes?: string;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (
    !body.serviceId ||
    !body.doctorId ||
    !body.date ||
    !body.time ||
    !body.name?.trim() ||
    !body.email?.includes("@") ||
    !body.phone?.trim()
  ) {
    return NextResponse.json({ error: "Missing booking fields" }, { status: 400 });
  }

  const status = clinic.bookingRequiresConfirmation ? "pending" : "confirmed";
  let doctorName = doctorsSeed.find((d) => d.id === body.doctorId)?.name;
  let serviceName = servicesSeed.find((s) => s.id === body.serviceId)?.name;
  let bookingId = `apt-${Date.now()}`;
  let persisted: "supabase" | "local" = "local";

  if (isSupabaseConfigured()) {
    try {
      const admin = createAdminClient();

      const [{ data: doctor }, { data: service }] = await Promise.all([
        admin
          .from("doctors")
          .select("id, name")
          .eq("id", body.doctorId)
          .maybeSingle(),
        admin
          .from("services")
          .select("id, name")
          .eq("id", body.serviceId)
          .maybeSingle(),
      ]);

      if (!doctor || !service) {
        return NextResponse.json(
          { error: "Invalid doctor or service. Refresh the booking page." },
          { status: 400 },
        );
      }

      doctorName = doctor.name;
      serviceName = service.name;

      // Interpret clinic local time as Asia/Kolkata (+05:30)
      const startsAt = `${body.date}T${body.time}:00+05:30`;

      const { data: inserted, error } = await admin
        .from("appointments")
        .insert({
          doctor_id: doctor.id,
          service_id: service.id,
          patient_name: body.name.trim(),
          patient_email: body.email.trim(),
          patient_phone: body.phone.trim(),
          starts_at: startsAt,
          status,
          notes: body.notes?.trim() || null,
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      bookingId = inserted.id;
      persisted = "supabase";

      // Reminder job for -24h if still in the future
      const sendAt = new Date(
        new Date(startsAt).getTime() - 24 * 60 * 60 * 1000,
      ).toISOString();
      await admin.from("notification_jobs").insert({
        appointment_id: bookingId,
        channel: "email",
        send_at: sendAt,
        status: "pending",
        payload: {
          to: body.email.trim(),
          patientName: body.name.trim(),
          doctorName,
          date: body.date,
          time: body.time,
        },
      });
    } catch (err) {
      return NextResponse.json(
        {
          error:
            err instanceof Error ? err.message : "Could not save appointment",
        },
        { status: 500 },
      );
    }
  }

  const booking = {
    id: bookingId,
    serviceId: body.serviceId,
    doctorId: body.doctorId,
    date: body.date,
    time: body.time,
    name: body.name.trim(),
    email: body.email.trim(),
    phone: body.phone.trim(),
    notes: body.notes?.trim() || "",
    status,
    createdAt: new Date().toISOString(),
  };

  const emailResult = await sendBookingConfirmationEmail({
    to: booking.email,
    patientName: booking.name,
    doctorName: doctorName ?? "your physiotherapist",
    serviceName: serviceName ?? "Physiotherapy",
    date: booking.date,
    time: booking.time,
    status,
  });

  if (!emailResult.skipped) {
    await sendBookingConfirmationEmail({
      to: clinic.email,
      patientName: booking.name,
      doctorName: doctorName ?? "Doctor",
      serviceName: serviceName ?? "Service",
      date: booking.date,
      time: booking.time,
      status,
    }).catch(() => undefined);
  }

  return NextResponse.json({
    booking,
    persisted,
    email: emailResult,
  });
}
