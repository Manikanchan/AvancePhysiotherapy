import { demoAppointments } from "@/lib/demo-data";

export default function DoctorNotesPage() {
  const completed = demoAppointments.filter((a) => a.status === "completed");

  return (
    <section className="rounded-3xl border border-lilac/40 bg-surface p-6">
      <h2 className="font-display text-2xl text-ink">Visit notes</h2>
      <p className="mt-1 text-sm text-muted">
        Clinical summaries linked to completed visits. Full editor lands with
        Supabase.
      </p>
      <ul className="mt-6 space-y-4">
        {completed.map((a) => (
          <li
            key={a.id}
            className="rounded-2xl border border-lilac/30 bg-mist p-4 text-sm"
          >
            <p className="font-semibold text-ink">
              {a.patientName} · {a.date}
            </p>
            <p className="mt-2 text-muted">
              {a.notes ?? "No notes recorded yet."}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
