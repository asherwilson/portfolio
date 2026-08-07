"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setError(body.error ?? "Something went wrong.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setError("Could not reach the server.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <output className="mt-8 block leading-relaxed text-neutral-600">
        Thanks, that came through. I&apos;ll get back to you.
      </output>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-6">
      <label className="flex flex-col gap-2">
        <span className="text-sm text-neutral-500">Name</span>
        <input
          name="name"
          required
          maxLength={120}
          autoComplete="name"
          className="border border-neutral-200 px-4 py-3"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-neutral-500">Email</span>
        <input
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          className="border border-neutral-200 px-4 py-3"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-neutral-500">Message</span>
        <textarea
          name="message"
          required
          rows={6}
          maxLength={5000}
          className="border border-neutral-200 px-4 py-3"
        />
      </label>

      {/* Honeypot. Hidden from people, irresistible to bots. */}
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="border border-black bg-black px-6 py-3 text-white transition-opacity duration-300 hover:opacity-70 disabled:opacity-40"
        >
          {status === "sending" ? "Sending…" : "Send"}
        </button>

        {error && (
          <p className="text-sm text-neutral-600" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
