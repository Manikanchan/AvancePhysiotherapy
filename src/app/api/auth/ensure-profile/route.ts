import { NextResponse } from "next/server";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false, reason: "not_configured" });
  }

  let body: { userId?: string; fullName?: string; role?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: existing } = await admin
    .from("profiles")
    .select("id, role")
    .eq("id", body.userId)
    .maybeSingle();

  if (existing) {
    if (body.fullName) {
      await admin
        .from("profiles")
        .update({ full_name: body.fullName })
        .eq("id", body.userId);
    }
    return NextResponse.json({ ok: true, profile: existing });
  }

  const { data, error } = await admin
    .from("profiles")
    .insert({
      id: body.userId,
      full_name: body.fullName || null,
      role: "patient",
    })
    .select("id, role")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, profile: data });
}
