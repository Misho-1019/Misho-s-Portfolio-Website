"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal } from "./ui/Reveal";
import { AVAILABILITY } from "@/data/content";

interface ContactProps {
  email: string;
  upworkUrl?: string;
}

type Status = "idle" | "sending" | "sent" | "error";

const FETCH_TIMEOUT_MS = 15000;

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

const floatingLabel =
  "pointer-events-none absolute left-0 top-8 font-serif text-xs uppercase tracking-[0.2em] text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-gold";

export function Contact({ email, upworkUrl }: ContactProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const submittingRef = useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || submittingRef.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const website = data.get("website");
    if (typeof website === "string" && website.length > 0) {
      setStatus("sent");
      form.reset();
      return;
    }

    submittingRef.current = true;
    setStatus("sending");
    setError("");

    try {
      const res = await fetchWithTimeout(
        "/api/contact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: String(data.get("name") ?? ""),
            email: String(data.get("email") ?? ""),
            message: String(data.get("message") ?? ""),
            website,
          }),
        },
        FETCH_TIMEOUT_MS,
      );

      const result = await res.json().catch(() => ({}));

      if (!res.ok || result.success !== true) {
        throw new Error(result.error ?? "Something went wrong.");
      }

      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error && err.name !== "AbortError"
          ? err.message
          : "The request timed out. Please try again.",
      );
    } finally {
      submittingRef.current = false;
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
          <div>
            <span className="mb-6 inline-flex items-center gap-2 border border-gold/30 bg-gold/5 px-3 py-1.5 font-sans text-xs text-gold">
              <span className="pulse-dot h-2 w-2 rounded-full bg-gold" />
              {AVAILABILITY}
            </span>
            <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-cream md:text-7xl">
              Start a
              <br />
              Conversation.
            </h2>
          </div>
          <div className="mt-12 flex flex-col gap-6 md:mt-0">
            <a
              href={`mailto:${email}`}
              className="inline-block border-b border-gold pb-1 font-sans text-lg text-cream transition-colors hover:text-gold"
            >
              {email}
            </a>
            {upworkUrl && (
              <div className="flex flex-col gap-2">
                <p className="font-sans text-sm text-muted">
                  Prefer a marketplace? Find me on Upwork:
                </p>
                <a
                  href={upworkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost inline-flex self-start border border-gold px-6 py-3 font-serif text-xs uppercase tracking-[0.2em] text-gold"
                >
                  Hire Me on Upwork
                </a>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative overflow-hidden border border-outline bg-surface p-8 md:p-12">
            <div className="pointer-events-none absolute -mt-32 -mr-32 top-0 right-0 h-64 w-64 rounded-full bg-gold/5 blur-3xl" />

            {status === "sent" ? (
              <div role="status" className="relative z-10 flex flex-col items-start gap-4">
                <motion.svg
                  viewBox="0 0 52 52"
                  className="h-14 w-14"
                  aria-hidden="true"
                >
                  <motion.circle
                    cx="26"
                    cy="26"
                    r="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="text-gold/40"
                  />
                  <motion.path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 27l8 8 16-16"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3, delay: 0.4, ease: "easeOut" }}
                    className="text-gold"
                  />
                </motion.svg>
                <p className="font-serif text-2xl italic text-gold">
                  Thank you — your message has been sent.
                </p>
                <p className="font-sans text-base text-muted">
                  I&apos;ll get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="btn-ghost mt-2 self-start border border-gold px-6 py-3 font-serif text-xs uppercase tracking-[0.2em] text-gold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative z-10 flex flex-col gap-10"
              >
                <div className="relative pt-8">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={100}
                    placeholder=" "
                    className="lux-input peer w-full"
                  />
                  <label htmlFor="name" className={floatingLabel}>
                    Name
                  </label>
                </div>
                <div className="relative pt-8">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={254}
                    placeholder=" "
                    className="lux-input peer w-full"
                  />
                  <label htmlFor="email" className={floatingLabel}>
                    Email
                  </label>
                </div>
                <div className="relative pt-8">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={3}
                    maxLength={5000}
                    placeholder=" "
                    className="lux-input peer w-full resize-y"
                  />
                  <label htmlFor="message" className={floatingLabel}>
                    Project Inquiry
                  </label>
                </div>

                <div
                  className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {status === "error" && (
                  <p role="alert" className="font-sans text-sm text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  aria-busy={status === "sending"}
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
