import { site } from "./site";

/**
 * ── EDIT ME ──────────────────────────────────────────────────────────
 * Social links. GitHub and LinkedIn are placeholders — drop in your
 * real profile URLs. The email is pulled from data/site.ts.
 * ─────────────────────────────────────────────────────────────────────
 */

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
  /** Short handle shown in the footer / contact section */
  handle: string;
}

export const socials: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/your-username", // ← replace
    handle: "@your-username",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-username", // ← replace
    handle: "in/your-username",
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${site.email}`,
    handle: site.email,
  },
];

export const getSocial = (id: SocialLink["id"]) =>
  socials.find((s) => s.id === id)!;
