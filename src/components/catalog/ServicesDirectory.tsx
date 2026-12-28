"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatInr } from "@/lib/utils";
import type { Service } from "@/types/database";

export function ServicesDirectory() {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetch("/api/catalog")
      .then((r) => r.json())
      .then((data) => setServices(data.services ?? []));
  }, []);

  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {services.map((service) => (
        <article
          key={service.id}
          className="flex flex-col rounded-3xl border border-lilac/40 bg-surface p-7"
        >
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-display text-2xl text-ink">{service.name}</h2>
            <span className="rounded-full bg-lilac-soft px-3 py-1 text-xs font-semibold text-plum">
              {service.durationMin} min
            </span>
          </div>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
            {service.description}
          </p>
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-lilac/30 pt-5">
            <span className="font-semibold text-ink">
              {formatInr(service.priceInr)}
            </span>
            <Button href={`/book?service=${service.id}`} className="!px-4 !py-2">
              Book
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
