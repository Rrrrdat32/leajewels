"use client";

import { useState } from "react";

/**
 * Placeholder signup. It does not store or send anything yet.
 * To go live, post the email to your provider (Beehiiv, Kit, Mailchimp...) in handleSubmit.
 */
export function NewsletterSignup() {
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <div className="mx-auto max-w-xl text-center">
      <p className="text-[10px] uppercase tracking-luxe text-gold-dark">The LEA Letter</p>
      <h2 className="mt-4 font-serif text-4xl text-ink sm:text-5xl">New edits, quietly delivered.</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink/60">
        A short note when we add new pieces, gift edits and care guides. Sign-ups open soon.
      </p>
      {done ? (
        <p role="status" className="mt-8 border border-gold/30 bg-white px-6 py-4 text-sm text-ink/70">
          Thank you. Our letter is not live yet, so nothing was saved. Please check back soon.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="Your email address"
            className="flex-1 border border-ink/15 bg-white px-5 py-4 text-sm text-ink placeholder:text-ink/35 focus:border-gold focus:outline-none"
          />
          <button
            type="submit"
            className="bg-ink px-8 py-4 text-xs font-medium uppercase tracking-[0.25em] text-cream transition-colors hover:bg-gold-dark"
          >
            Notify me
          </button>
        </form>
      )}
    </div>
  );
}
