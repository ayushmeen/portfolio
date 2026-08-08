"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Section } from "@/components/ui/Section";
import SplitWords from "@/components/animations/SplitWords";
import MagneticButton from "@/components/ui/MagneticButton";
import { site } from "@/data/site";
import { getSocial } from "@/data/social";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const github = getSocial("github");
  const linkedin = getSocial("linkedin");
  const email = getSocial("email");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  };

  return (
    <Section id="contact" labelledBy="contact-heading" className="overflow-clip">
      <div className="container-x relative">
        {/* One restrained glow anchoring the finale */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] max-w-full -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(94,234,212,0.06), transparent 70%)",
          }}
        />

        <div className="relative flex flex-col items-center py-10 text-center md:py-16">
          <p data-reveal className="eyebrow">
            <span className="text-accent">07</span>
            <span className="mx-3 inline-block h-px w-8 translate-y-[-3px] bg-line-bright align-middle" />
            Contact
          </p>

          <h2
            id="contact-heading"
            className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,4.8rem)] font-medium leading-[1.04] tracking-[-0.02em] text-fg"
          >
            <SplitWords text="Let's Build Something Intelligent." />
          </h2>

          <p data-reveal className="mt-6 max-w-xl text-balance text-[15px] leading-7 text-body">
            Have an AI product, agent workflow, or ambitious idea? Let&apos;s
            talk — I&apos;m currently{" "}
            <span className="text-fg">
              {site.availability.toLowerCase().replace(/\bai\b/g, "AI")}
            </span>
            .
          </p>

          <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href={email.href} ariaLabel={`Email ${site.name}`}>
              <Mail size={15} aria-hidden="true" />
              Email Me
            </MagneticButton>
            <MagneticButton href={linkedin.href} variant="ghost" external cursorLabel="Open">
              <LinkedInIcon size={14} />
              LinkedIn
            </MagneticButton>
            <MagneticButton href={github.href} variant="ghost" external cursorLabel="Open">
              <GitHubIcon size={15} />
              GitHub
            </MagneticButton>
          </div>

          <div data-reveal className="mt-10 flex items-center gap-3">
            <a
              href={email.href}
              className="font-mono text-sm tracking-wide text-muted transition-colors hover:text-fg"
            >
              {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? "Email copied" : "Copy email address"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-bright hover:text-fg"
            >
              {copied ? <Check size={12} className="text-accent" /> : <Copy size={12} />}
            </button>
            <span aria-live="polite" className="sr-only">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}
