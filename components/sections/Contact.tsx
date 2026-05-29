"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROFILE } from "@/content/profile";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <SectionHeader id="contact-title" label="Contact" title="Let's build something." />
      <p className="text-text-muted leading-relaxed max-w-2xl mb-8">
        Currently taking on select freelance engagements: enterprise systems, AI integrations, and
        full-stack SaaS.{" "}
        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-text underline decoration-accent underline-offset-4 hover:text-accent rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          Connect on LinkedIn
        </a>
        , or reach out with the contact form below.
      </p>

      <form onSubmit={onSubmit} className="space-y-4 max-w-xl" noValidate>
        {/* Honeypot: visually hidden, only bots fill this */}
        <div style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }} aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="name" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-1">
            Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-bg-elev border border-border rounded px-3 py-2 text-text focus:outline-none focus:border-accent"
          />
        </div>

        <div>
          <label htmlFor="email" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-bg-elev border border-border rounded px-3 py-2 text-text focus:outline-none focus:border-accent"
          />
        </div>

        <div>
          <label htmlFor="message" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-1">
            Message
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-bg-elev border border-border rounded px-3 py-2 text-text focus:outline-none focus:border-accent resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="font-mono text-sm uppercase tracking-widest border border-accent text-accent px-5 py-2 rounded hover:bg-accent hover:text-bg transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>

        <p aria-live="polite" className="text-sm">
          {status === "success" && (
            <span className="text-accent">Thanks, I&apos;ll be in touch shortly.</span>
          )}
          {status === "error" && (
            <span className="text-accent">
              Something went wrong. Email me directly at {PROFILE.email}.
            </span>
          )}
        </p>
      </form>
    </section>
  );
}
