import { reminderWhatsAppUrl } from "@/lib/whatsapp";
import { demoAppointments } from "@/lib/demo-data";
import { doctorsSeed } from "@/lib/clinic";

export default function StaffRemindersPage() {
  const due = demoAppointments.filter(
    (a) => a.status === "confirmed" || a.status === "pending",
  );

  return (
    <section className="rounded-3xl border border-lilac/40 bg-surface p-6">
      <h2 className="font-display text-2xl text-ink">Reminders queue</h2>
      <p className="mt-2 text-sm text-muted">
        Email reminders run via free Resend + GitHub Actions cron. WhatsApp stays
        one-click (no Twilio bill).
      </p>
      <ul className="mt-6 space-y-3">
        {due.map((a) => {
          const doctor =
            doctorsSeed.find((d) => d.id === a.doctorId)?.name ?? "Doctor";
          const href = reminderWhatsAppUrl({
            patientName: a.patientName,
            date: a.date,
            time: a.time,
            doctorName: doctor,
          });
          return (
            <li
              key={a.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-lilac/30 bg-mist px-4 py-3 text-sm"
            >
              <div>
                <p className="font-semibold text-ink">{a.patientName}</p>
                <p className="text-muted">
                  {a.date} {a.time} · {doctor}
                </p>
              </div>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-rebecca px-4 py-2 text-xs font-semibold text-white"
              >
                Send WhatsApp
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
