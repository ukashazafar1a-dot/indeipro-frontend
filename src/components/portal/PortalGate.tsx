"use client";

import { useEffect, useState } from "react";
import { IntakeForm } from "./IntakeForm";
import { getApiUrl } from "@/lib/api";

type State = "loading" | "locked" | "unlocked";

export function PortalGate() {
  const [state, setState] = useState<State>("loading");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    fetch(`${getApiUrl()}/api/portal/check`, { credentials: "include" })
      .then((r) => setState(r.ok ? "unlocked" : "locked"))
      .catch(() => setState("locked"));
  }, []);

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    setChecking(true);
    setError("");
    try {
      const res = await fetch(`${getApiUrl()}/api/portal/unlock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("Incorrect password. Please try again.");
      } else {
        setState("unlocked");
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setChecking(false);
    }
  }

  async function logout() {
    await fetch(`${getApiUrl()}/api/portal/logout`, {
      method: "POST",
      credentials: "include",
    });
    setState("locked");
    setPassword("");
  }

  if (state === "loading") {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-muted">Loading…</p>
      </div>
    );
  }

  if (state === "unlocked") {
    return (
      <div className="mx-auto max-w-4xl px-3 py-12 md:px-4">
        <IntakeForm onLogout={logout} />
      </div>
    );
  }

  // Locked — exact UI match to live site
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-3 py-24 text-center md:px-4">
      <h1 className="font-display text-3xl font-bold leading-snug text-navy md:text-4xl">
        This content is password protected.
        <br />
        Please enter a password to view.
      </h1>
      <form
        onSubmit={unlock}
        className="mt-10 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-end"
      >
        <label className="flex-1 text-left text-sm font-bold text-navy">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full border border-navy/15 bg-white px-4 py-3 text-base focus:border-gold focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={checking}
          className="bg-gold px-8 py-3 text-sm font-bold tracking-wide text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {checking ? "…" : "Enter"}
        </button>
      </form>
      {error ? (
        <p className="mt-4 text-sm text-red-600">{error}</p>
      ) : null}
    </section>
  );
}
