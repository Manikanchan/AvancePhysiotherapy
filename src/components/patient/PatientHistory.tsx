"use client";

import { useEffect, useState } from "react";
import type { AppointmentRow } from "@/lib/appointments";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function PatientHistory() {
  const [rows, setRows] = useState<AppointmentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        let email: string | null = null;
        if (isSupabaseConfigured()) {
          const supabase = createClient();
          const {
            data: { user },
          } = await supabase.auth.getUser();
          email = user?.email ?? null;
        }

        const url = email
          ? `/api/appointments?email=${encodeURIComponent(email)}`
          : "/api/appointments";
        const res = await fetch(url);
        const data = await res.json();
        let list = (data.appointments ?? []) as AppointmentRow[];
        list = list
          .filter((a) => a.status === "completed" || a.status === "cancelled")
          .sort((a, b) => b.startsAt.localeCompare(a.startsAt));

        if (!email) {
          setHint("Sign in to see only your history.");
        }
        setRows(list);
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  return (
    <section className="rounded-3xl border border-lilac/40 bg-surface p-6">
      <h2 className="font-display text-2xl text-ink">Visit history</h2>
      <p className="mt-2 text-sm text-muted">
        Completed and cancelled visits from your clinic record.
      </p>
      {hint ? <p className="mt-2 text-xs text-muted">{hint}</p> : null}
      {loading ? (
        <p className="mt-6 text-sm text-muted">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="mt-6 text-sm text-muted">
          No completed visits yet. After staff marks a visit complete, it appears
          here.
        </p>
      ) : (
        <ol className="mt-8 space-y-6 border-l border-lilac/50 pl-6">
          {rows.map((visit) => (
            <li key={visit.id} className="relative">
              <span className="absolute -left-[1.91rem] top-1 h-3 w-3 rounded-full bg-rebecca" />
              <p className="text-xs font-semibold uppercase tracking-wide text-rebecca">
                {visit.date} · {visit.time}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink">
                {visit.serviceName} with {visit.doctorName} —{" "}
                <span className="capitalize">{visit.status.replace("_", " ")}</span>
                {visit.notes ? `. ${visit.notes}` : ""}
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
