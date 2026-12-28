"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { addDays, format } from "date-fns";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { clinic } from "@/lib/clinic";
import { cn, formatInr } from "@/lib/utils";
import type { Doctor, Service } from "@/types/database";

const slots = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];

export function BookingWizard() {
  const searchParams = useSearchParams();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [source, setSource] = useState<string>("loading");
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(slots[2]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [emailNote, setEmailNote] = useState<string | null>(null);

  useEffect(() => {
    setDate(format(addDays(new Date(), 1), "yyyy-MM-dd"));
    fetch("/api/catalog")
      .then((r) => r.json())
      .then((data) => {
        const docs = (data.doctors || []) as Doctor[];
        const svcs = (data.services || []) as Service[];
        setDoctors(docs);
        setServices(svcs);
        setSource(data.source || "unknown");

        const qService = searchParams.get("service");
        const qDoctor = searchParams.get("doctor");
        const matchedService =
          svcs.find((s) => s.id === qService) ||
          svcs.find((s) => s.name.toLowerCase().includes("assessment")) ||
          svcs[0];
        const matchedDoctor =
          docs.find((d) => d.id === qDoctor) || docs[0];
        if (matchedService) setServiceId(matchedService.id);
        if (matchedDoctor) setDoctorId(matchedDoctor.id);
      })
      .catch(() => setSource("error"));
  }, [searchParams]);

  const service = services.find((s) => s.id === serviceId);
  const doctor = doctors.find((d) => d.id === doctorId);
  const dates = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const d = addDays(new Date(), i + 1);
        return { value: format(d, "yyyy-MM-dd"), label: format(d, "EEE d MMM") };
      }),
    [],
  );

  const canNext =
    step === 0
      ? Boolean(serviceId)
      : step === 1
        ? Boolean(doctorId)
        : step === 2
          ? Boolean(date && time)
          : name.trim().length > 1 && email.includes("@") && phone.trim().length >= 8;

  async function submit() {
    setSubmitting(true);
    setEmailNote(null);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId,
          doctorId,
          date,
          time,
          name,
          email,
          phone,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Booking failed");

      try {
        const existing = JSON.parse(localStorage.getItem("ap_bookings") || "[]");
        localStorage.setItem(
          "ap_bookings",
          JSON.stringify([data.booking, ...existing]),
        );
      } catch {
        /* optional */
      }

      if (data.persisted === "supabase") {
        setEmailNote(
          data.email?.ok
            ? "Saved to clinic database. Confirmation email sent."
            : data.email?.skipped
              ? "Saved to clinic database. Email skipped — check RESEND_API_KEY."
              : `Saved to clinic database. Email: ${data.email?.reason || "not sent"}`,
        );
      } else if (data.email?.skipped) {
        setEmailNote(
          "Saved locally. Add Supabase + Resend for live bookings/emails.",
        );
      } else if (data.email?.ok) {
        setEmailNote("Confirmation email sent.");
      }
      setSubmitted(true);
    } catch (err) {
      setEmailNote(err instanceof Error ? err.message : "Booking failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (source === "loading" || !services.length) {
    return (
      <div className="rounded-[2rem] border border-lilac/40 bg-surface p-8 text-sm text-muted">
        Loading doctors and services…
      </div>
    );
  }

  if (submitted && service && doctor) {
    return (
      <div className="rounded-[2rem] border border-lilac/40 bg-surface p-8 text-center sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lilac-soft text-rebecca">
          <Check className="h-7 w-7" aria-hidden />
        </div>
        <h2 className="mt-5 font-display text-3xl text-ink">Request received</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          {clinic.bookingRequiresConfirmation
            ? "Our team will confirm your appointment shortly by email or WhatsApp."
            : "Your appointment is confirmed."}
        </p>
        {emailNote ? (
          <p className="mx-auto mt-3 max-w-md text-sm text-rebecca">{emailNote}</p>
        ) : null}
        <dl className="mx-auto mt-8 max-w-sm space-y-2 text-left text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Service</dt>
            <dd className="font-medium text-ink">{service.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Doctor</dt>
            <dd className="font-medium text-ink">{doctor.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">When</dt>
            <dd className="font-medium text-ink">
              {date} · {time}
            </dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/patient">Go to patient portal</Button>
          <WhatsAppButton
            message={`Hi Avance, I just requested an appointment with ${doctor.name} on ${date} at ${time} for ${service.name}. Name: ${name}.`}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-lilac/40 bg-surface p-6 sm:p-8">
      <p className="mb-4 text-xs text-muted">
        Catalog source: {source === "supabase" ? "live Supabase" : source}
      </p>
      <ol className="mb-8 flex flex-wrap gap-2">
        {["Service", "Doctor", "Schedule", "Details"].map((label, i) => (
          <li
            key={label}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold",
              i === step
                ? "bg-rebecca text-white"
                : i < step
                  ? "bg-lilac-soft text-plum"
                  : "bg-mist text-muted",
            )}
          >
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      {step === 0 ? (
        <div className="grid gap-3">
          {services.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setServiceId(s.id)}
              className={cn(
                "rounded-2xl border p-4 text-left transition",
                serviceId === s.id
                  ? "border-rebecca bg-lilac-soft/60"
                  : "border-lilac/40 hover:border-rebecca/40",
              )}
            >
              <div className="flex justify-between gap-3">
                <span className="font-semibold text-ink">{s.name}</span>
                <span className="text-sm text-muted">{formatInr(s.priceInr)}</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {s.durationMin} min · {s.description}
              </p>
            </button>
          ))}
        </div>
      ) : null}

      {step === 1 ? (
        <div className="grid gap-3">
          {doctors.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDoctorId(d.id)}
              className={cn(
                "rounded-2xl border p-4 text-left transition",
                doctorId === d.id
                  ? "border-rebecca bg-lilac-soft/60"
                  : "border-lilac/40 hover:border-rebecca/40",
              )}
            >
              <p className="font-semibold text-ink">{d.name}</p>
              <p className="text-sm text-muted">{d.title}</p>
            </button>
          ))}
        </div>
      ) : null}

      {step === 2 ? (
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-semibold text-ink">Pick a date</p>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {dates.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDate(d.value)}
                  className={cn(
                    "shrink-0 rounded-2xl border px-3 py-3 text-sm",
                    date === d.value
                      ? "border-rebecca bg-rebecca text-white"
                      : "border-lilac/40 text-ink hover:border-rebecca/40",
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-ink">
              Pick a time ({clinic.timezone})
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={cn(
                    "rounded-xl border py-2.5 text-sm font-medium",
                    time === slot
                      ? "border-rebecca bg-rebecca text-white"
                      : "border-lilac/40 hover:border-rebecca/40",
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="grid gap-4">
          <label className="block text-sm">
            <span className="font-medium text-ink">Full name</span>
            <input
              className="mt-1 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-ink">Email</span>
            <input
              type="email"
              className="mt-1 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-ink">Phone / WhatsApp</span>
            <input
              className="mt-1 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-ink">Notes (optional)</span>
            <textarea
              className="mt-1 min-h-24 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
        </div>
      ) : null}

      {emailNote && !submitted ? (
        <p className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">
          {emailNote}
        </p>
      ) : null}

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          disabled={step === 0 || submitting}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          Back
        </Button>
        {step < 3 ? (
          <Button type="button" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>
            Continue
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Button>
        ) : (
          <Button type="button" disabled={!canNext || submitting} onClick={submit}>
            {submitting ? "Submitting…" : "Request appointment"}
          </Button>
        )}
      </div>
    </div>
  );
}
