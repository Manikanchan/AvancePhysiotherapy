import { NextResponse } from "next/server";
import { doctorsSeed, servicesSeed } from "@/lib/clinic";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      source: "seed",
      doctors: doctorsSeed,
      services: servicesSeed,
    });
  }

  try {
    const admin = createAdminClient();
    const [{ data: doctors, error: dErr }, { data: services, error: sErr }] =
      await Promise.all([
        admin
          .from("doctors")
          .select("id, name, title, specialties, bio, active, photo_url")
          .eq("active", true)
          .order("created_at", { ascending: true }),
        admin
          .from("services")
          .select("id, name, duration_min, description, price_inr, active")
          .eq("active", true)
          .order("name", { ascending: true }),
      ]);

    if (dErr || sErr || !doctors?.length || !services?.length) {
      return NextResponse.json({
        source: "seed",
        doctors: doctorsSeed,
        services: servicesSeed,
        warning: dErr?.message || sErr?.message,
      });
    }

    return NextResponse.json({
      source: "supabase",
      doctors: doctors.map((d) => ({
        id: d.id,
        name: d.name,
        title: d.title ?? "",
        specialties: d.specialties ?? [],
        bio: d.bio ?? "",
        active: d.active,
        photoUrl: d.photo_url,
      })),
      services: services.map((s) => ({
        id: s.id,
        name: s.name,
        durationMin: s.duration_min,
        description: s.description ?? "",
        priceInr: s.price_inr,
      })),
    });
  } catch (err) {
    return NextResponse.json({
      source: "seed",
      doctors: doctorsSeed,
      services: servicesSeed,
      warning: err instanceof Error ? err.message : "catalog failed",
    });
  }
}
