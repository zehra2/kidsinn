"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const TOPICS = [
  "A worksheet or book idea",
  "Something is broken",
  "Privacy or data request",
  "Partnerships & press",
  "Newsletter trouble",
  "Just to say thank you",
  "Something else",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please email us instead.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please email us instead.");
    }
  }

  if (status === "sent") {
    return (
      <div className="chunky rounded-3xl bg-paper p-8 text-center">
        <CheckCircle2 size={40} className="mx-auto text-mint" />
        <h2 className="font-display mt-3 text-[24px] font-extrabold text-ink">Message sent!</h2>
        <p className="mx-auto mt-2 max-w-[480px] text-[15px] leading-relaxed text-ink/75">
          Thank you for writing. We read everything and reply within a few days —
          privacy and broken-download messages jump the queue.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn bg-orange text-cream mt-5 px-5 py-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border-2 border-ink bg-cream px-4 py-3 text-[15px] text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-orange";
  const labelClass = "mb-1.5 block text-[13px] font-extrabold uppercase tracking-wide text-ink/70";

  return (
    <form onSubmit={onSubmit} className="chunky rounded-3xl bg-paper p-6 md:p-8">
      <h2 className="font-display text-[24px] font-extrabold text-ink">Send us a message</h2>
      <p className="mt-1 text-[14.5px] text-ink/70">
        Or email us directly at{" "}
        <a href="mailto:hello@bestkidbooks.online" className="font-bold text-orange underline">
          hello@bestkidbooks.online
        </a>
        .
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>Your name</label>
          <input id="contact-name" name="name" required maxLength={100} placeholder="e.g. Sarah" className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>Your email</label>
          <input id="contact-email" name="email" type="email" required maxLength={200} placeholder="you@example.com" className={inputClass} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-topic" className={labelClass}>What is it about?</label>
        <select id="contact-topic" name="topic" className={inputClass} defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClass}>Message</label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder="Tell us the sound, the book, the page — whatever helps us help you."
          className={inputClass}
        />
      </div>

      {/* Honeypot: hidden from people, catches bots */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {status === "error" && (
        <p className="mt-4 rounded-xl border-2 border-red-300 bg-red-50 px-4 py-3 text-[14px] font-bold text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn chunky-sm bg-honey text-ink mt-6 inline-flex items-center gap-2 px-6 py-3 text-[15px] font-extrabold hover:bg-orange hover:text-cream disabled:opacity-60"
      >
        <Send size={16} />
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
