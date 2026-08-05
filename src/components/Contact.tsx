"use client";

import { useState } from "react";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal } from "./ui/Reveal";

interface ContactProps {
  email: string;
}

type Status = "idle" | "sending" | "sent" | "error";

export function Contact({ email }: ContactProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(result.error ?? "Something went wrong.");
      }

      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <section
      id="contact"
      className="divider-gold mx-auto w-full max-w-[1200px] scroll-mt-20 border-t px-6 py-20 md:px-8 md:py-32"
    >
      <Reveal>
        <SectionLabel>05. Initiate</SectionLabel>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-8">
        <Reveal className="flex flex-col justify-between">
          <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-cream md:text-7xl">
            Start a
            <br />
            Conversation.
          </h2>
          <div className="mt-12 md:mt-0">
            <a
              href={`mailto:${email}`}
              className="inline-block border-b border-gold pb-1 font-sans text-lg text-cream transition-colors hover:text-gold"
            >
              {email}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative overflow-hidden border border-outline bg-surface p-8 md:p-12">
            <div className="pointer-events-none absolute -mt-32 -mr-32 top-0 right-0 h-64 w-64 rounded-full bg-gold/5 blur-3xl" />

            {status === "sent" ? (
              <div className="relative z-10 flex flex-col gap-4">
                <p className="font-serif text-2xl italic text-gold">
                  Thank you — your message has been sent.
                </p>
                <p className="font-sans text-base text-muted">
                  I&apos;ll get back to you shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative z-10 flex flex-col gap-10"
              >
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="font-serif text-xs uppercase tracking-[0.2em] text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="John Doe"
                    className="lux-input w-full"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="font-serif text-xs uppercase tracking-[0.2em] text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="john@company.com"
                    className="lux-input w-full"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="font-serif text-xs uppercase tracking-[0.2em] text-muted"
                  >
                    Project Inquiry
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={3}
                    placeholder="Tell me about your vision..."
                    className="lux-input w-full resize-none"
                  />
                </div>

                {status === "error" && (
                  <p className="font-sans text-sm text-red-400">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-ghost mt-4 self-start border border-gold px-8 py-4 font-serif text-xs uppercase tracking-[0.2em] text-gold disabled:opacity-50"
                >
                  {status === "sending" ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
