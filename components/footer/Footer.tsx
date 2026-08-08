"use client";

import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";
import { socials } from "@/data/social";
import { scrollToId } from "@/lib/lenis";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-[11px] tracking-[0.22em] text-muted">
          {site.footer.line}
        </p>

        <nav aria-label="Social links">
          <ul className="flex items-center gap-6">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  {...(s.id === "email"
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="text-sm text-muted transition-colors duration-300 hover:text-fg"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <p className="font-mono text-[11px] text-faint">
            {site.footer.copyright} · {site.footer.colophon}
          </p>
          <button
            type="button"
            onClick={() => scrollToId("home")}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-bright hover:text-fg"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
