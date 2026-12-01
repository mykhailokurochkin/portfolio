"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { CopyEmailLink } from "@/components/CopyEmailLink";
import { FloatingCard } from "@/components/FloatingCard";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

type FormStatus = "idle" | "submitting" | "sent" | "error";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg("Please fill out all fields.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          honeypot,
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Could not send message");
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error && err.message !== "Could not send message"
          ? err.message
          : `Couldn't send via form right now. You can email me directly at ${PROFILE.email}.`
      );
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="mt-20 sm:mt-24">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400/90">
          Contact
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Get in Touch
        </h2>
      </Reveal>

      <Reveal delay={80} className="mt-7">
        <FloatingCard
          accent="sky"
          floatVariant={1}
          floatDelay={-1.8}
          className="p-6 sm:p-9"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Direct contact info */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {PROFILE.status}
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  Have a project, role, or idea in mind?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Send a quick note through the form or reach out directly. I
                  usually reply within 24 hours.
                </p>
              </div>

              <div className="space-y-3 border-t border-white/[0.08] pt-5 text-sm">
                <div className="flex items-center gap-2.5 text-zinc-300">
                  <Mail className="h-4 w-4 text-sky-400 shrink-0" />
                  <CopyEmailLink />
                </div>
                <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-zinc-400">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 underline decoration-zinc-700 underline-offset-4 transition-colors duration-300 hover:text-sky-300 hover:decoration-sky-400/60"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 underline decoration-zinc-700 underline-offset-4 transition-colors duration-300 hover:text-violet-300 hover:decoration-violet-400/60"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Interactive email form */}
            <div className="lg:col-span-7">
              {status === "sent" ? (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-6 text-center">
                  <CheckCircle2 className="h-9 w-9 text-emerald-400" />
                  <h4 className="mt-3 text-base font-semibold text-white">
                    Message sent!
                  </h4>
                  <p className="mt-1.5 max-w-sm text-sm text-zinc-400">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-5 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-sky-400/40 hover:text-white cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Anti-spam honeypot */}
                  <input
                    type="text"
                    name="_honey"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-white/[0.09] bg-[#07080D]/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-sky-400/60 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/[0.09] bg-[#07080D]/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-sky-400/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, timeline, or question..."
                      className="w-full resize-none rounded-xl border border-white/[0.09] bg-[#07080D]/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>

                  {status === "error" && errorMsg && (
                    <p className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/20 px-5 py-2.5 text-sm font-medium text-sky-100 transition hover:bg-sky-500/30 hover:text-white disabled:opacity-50 cursor-pointer"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-xs text-zinc-500 transition hover:text-zinc-300"
                    >
                      or open mail app →
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </FloatingCard>
      </Reveal>
    </section>
  );
}
