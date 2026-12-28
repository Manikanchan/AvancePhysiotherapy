"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Doctor } from "@/types/database";

export function DoctorsManager() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [name, setName] = useState("");
  const [title, setTitle] = useState("Physiotherapist");
  const [bio, setBio] = useState("");
  const [specialties, setSpecialties] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/doctors");
      const data = await res.json();
      setDoctors(data.doctors ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function addDoctor(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const res = await fetch("/api/doctors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, title, bio, specialties }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || "Could not add doctor");
      return;
    }
    setName("");
    setBio("");
    setSpecialties("");
    setMessage(`Added ${data.doctor.name}. They appear on /doctors and booking.`);
    await load();
  }

  async function toggleActive(doc: Doctor) {
    const res = await fetch(`/api/doctors/${doc.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !doc.active }),
    });
    if (res.ok) await load();
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-3xl border border-lilac/40 bg-surface p-6">
        <h2 className="font-display text-2xl text-ink">Add doctor</h2>
        <p className="mt-1 text-sm text-muted">
          Saves to Supabase immediately — no code change needed when someone joins.
        </p>
        <form onSubmit={addDoctor} className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="font-medium text-ink">Full name</span>
            <input
              required
              className="mt-1 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dr …"
            />
          </label>
          <label className="text-sm">
            <span className="font-medium text-ink">Title</span>
            <input
              className="mt-1 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="font-medium text-ink">Specialties (comma-separated)</span>
            <input
              className="mt-1 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
              value={specialties}
              onChange={(e) => setSpecialties(e.target.value)}
              placeholder="MSK, Sports, Post-op"
            />
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="font-medium text-ink">Bio</span>
            <textarea
              className="mt-1 min-h-24 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </label>
          <div className="sm:col-span-2">
            <Button type="submit">Add doctor</Button>
          </div>
        </form>
        {message ? (
          <p className="mt-3 text-sm text-rebecca">{message}</p>
        ) : null}
      </section>

      <section className="rounded-3xl border border-lilac/40 bg-surface p-6">
        <h2 className="font-display text-2xl text-ink">Clinic doctors</h2>
        {loading ? (
          <p className="mt-4 text-sm text-muted">Loading…</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {doctors.map((d) => (
              <li
                key={d.id}
                className="rounded-2xl border border-lilac/30 bg-mist px-4 py-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-ink">{d.name}</p>
                    <p className="text-sm text-muted">{d.title}</p>
                    {d.bio ? (
                      <p className="mt-2 text-sm text-muted">{d.bio}</p>
                    ) : null}
                    {d.specialties?.length ? (
                      <p className="mt-2 text-xs text-rebecca">
                        {d.specialties.join(" · ")}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        d.active
                          ? "bg-emerald-100 text-emerald-900"
                          : "bg-stone-200 text-stone-700"
                      }`}
                    >
                      {d.active ? "Active" : "Inactive"}
                    </span>
                    <button
                      type="button"
                      onClick={() => void toggleActive(d)}
                      className="text-xs font-semibold text-rebecca hover:underline"
                    >
                      {d.active ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
