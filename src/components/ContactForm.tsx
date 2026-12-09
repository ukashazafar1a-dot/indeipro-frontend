"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    try {
      const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
      const res = await fetch(`${api}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok && res.status !== 202) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="w-full max-w-md">
      <h1 className="mb-6 text-center font-display text-[2.5rem] leading-none font-bold text-gold sm:mb-8 sm:text-5xl md:text-6xl">
        Go Indie Pro.
      </h1>

      <form
        onSubmit={onSubmit}
        className="w-full rounded-sm bg-navy/85 p-5 shadow-2xl backdrop-blur-sm sm:p-8"
      >
        <label className="mb-4 block text-xs tracking-wide text-white">
          Name
          <input
            name="name"
            required
            placeholder="Name"
            className="mt-2 w-full rounded-sm border-0 bg-[#d9d6cf] px-3 py-3 text-sm text-navy outline-none"
          />
        </label>

        <label className="mb-4 block text-xs tracking-wide text-white">
          Email
          <input
            name="email"
            type="email"
            required
            placeholder="Email"
            className="mt-2 w-full rounded-sm border-0 bg-[#d9d6cf] px-3 py-3 text-sm text-navy outline-none"
          />
        </label>

        <label className="mb-6 block text-xs tracking-wide text-white">
          Message
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Message"
            className="mt-2 w-full resize-y rounded-sm border-0 bg-[#d9d6cf] px-3 py-3 text-sm text-navy outline-none"
          />
        </label>

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full bg-gold py-3 text-sm font-bold tracking-wide text-white uppercase transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send"}
        </button>

        {status === "sent" ? (
          <p className="mt-4 text-center text-sm text-gold">
            Thanks — we’ll be in touch.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="mt-4 text-center text-sm text-red-300">
            Something went wrong. Try again.
          </p>
        ) : null}
      </form>
    </div>
  );
}
