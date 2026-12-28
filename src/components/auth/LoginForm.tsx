"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { roleHome, isUserRole } from "@/lib/auth";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

type Mode = "signin" | "signup";

export function LoginForm() {
  const router = useRouter();
  const configured = isSupabaseConfigured();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function ensureProfile(userId: string, name: string) {
    await fetch("/api/auth/ensure-profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, fullName: name }),
    });
  }

  async function resolveRedirect() {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return "/patient";

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    const role = isUserRole(profile?.role) ? profile.role : "patient";
    return roleHome[role];
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!configured) {
      setError("Supabase keys missing. Check .env.local and restart npm run dev.");
      return;
    }
    if (!email.includes("@") || password.length < 6) {
      setError("Use a valid email and a password of at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();

      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: fullName.trim() || email.split("@")[0] },
          },
        });
        if (signUpError) throw signUpError;

        if (data.user) {
          await ensureProfile(
            data.user.id,
            fullName.trim() || email.split("@")[0],
          );
        }

        if (data.session) {
          const dest = await resolveRedirect();
          router.push(dest);
          router.refresh();
          return;
        }

        setMessage(
          "Account created. If email confirmation is enabled in Supabase, check your inbox, then sign in.",
        );
        setMode("signin");
        return;
      }

      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
      if (signInError) throw signInError;

      if (data.user) {
        await ensureProfile(
          data.user.id,
          fullName.trim() ||
            String(data.user.user_metadata?.full_name || email.split("@")[0]),
        );
      }

      const dest = await resolveRedirect();
      router.push(dest);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-8 space-y-4 rounded-[2rem] border border-lilac/40 bg-surface p-6 sm:p-8"
    >
      <div className="flex gap-2 rounded-full bg-mist p-1 text-sm">
        {(["signin", "signup"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setError(null);
              setMessage(null);
            }}
            className={`flex-1 rounded-full py-2 font-semibold capitalize ${
              mode === m ? "bg-rebecca text-white" : "text-muted"
            }`}
          >
            {m === "signin" ? "Sign in" : "Sign up"}
          </button>
        ))}
      </div>

      {!configured ? (
        <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
          Demo mode — Supabase env not loaded. Restart the server after saving
          `.env.local`.
        </p>
      ) : (
        <p className="rounded-xl bg-lilac-soft px-3 py-2 text-sm text-plum">
          Live auth connected. New accounts start as <strong>patient</strong>.
          Promote staff/doctor/admin in Supabase → Table Editor → profiles.
        </p>
      )}

      {mode === "signup" ? (
        <label className="block text-sm">
          <span className="font-medium text-ink">Full name</span>
          <input
            className="mt-1 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            autoComplete="name"
          />
        </label>
      ) : null}

      <label className="block text-sm">
        <span className="font-medium text-ink">Email</span>
        <input
          type="email"
          required
          className="mt-1 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
      </label>
      <label className="block text-sm">
        <span className="font-medium text-ink">Password</span>
        <input
          type="password"
          required
          minLength={6}
          className="mt-1 w-full rounded-xl border border-lilac/50 bg-mist px-3 py-2.5 outline-none focus:border-rebecca"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
        />
      </label>

      {error ? (
        <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="rounded-xl bg-lilac-soft px-3 py-2 text-sm text-plum">
          {message}
        </p>
      ) : null}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading
          ? "Please wait…"
          : mode === "signin"
            ? "Sign in"
            : "Create patient account"}
      </Button>
    </form>
  );
}
