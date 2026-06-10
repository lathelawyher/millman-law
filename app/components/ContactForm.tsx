"use client";

import { useState } from "react";

const fieldClass =
  "border-0 border-b border-ink/25 bg-transparent pb-2 text-ink outline-none transition-colors placeholder:text-slate/70 focus:border-brass-deep";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Intentionally transmits nothing. The form is a presentation prototype;
    // it is not wired to any inbox and sends no email to anyone.
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="eyebrow--field text-slate">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className={fieldClass}
          placeholder="Your full name"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="eyebrow--field text-slate">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={fieldClass}
          placeholder="you@example.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="matter" className="eyebrow--field text-slate">
          Briefly, the nature of the matter
        </label>
        <textarea
          id="matter"
          name="matter"
          rows={3}
          required
          aria-describedby="matter-note"
          className={`resize-none ${fieldClass}`}
          placeholder="A sentence or two"
        />
        <p id="matter-note" className="text-[13px] leading-relaxed text-ink-soft">
          Please do not include confidential, privileged, or time-sensitive
          information in this message.
        </p>
      </div>

      <button
        type="submit"
        disabled={sent}
        className="eyebrow--field mt-2 inline-flex w-fit items-center border border-ink px-7 py-3.5 text-ink transition-colors duration-200 hover:bg-ink hover:text-ivory focus-visible:bg-ink focus-visible:text-ivory disabled:opacity-40"
      >
        {sent ? "Received" : "Send inquiry"}
      </button>

      <p
        className="text-[13px] leading-relaxed text-slate"
        role="status"
        aria-live="polite"
      >
        {sent
          ? "Thank you. Your message has been received and the office will respond shortly."
          : "Inquiries are reviewed in the order received."}
      </p>
    </form>
  );
}
