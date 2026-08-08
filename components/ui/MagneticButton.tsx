"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { gsap } from "@/lib/animations";
import { cn, prefersReducedMotion } from "@/lib/utils";

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  external?: boolean;
  cursorLabel?: string;
  ariaLabel?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Pill CTA that leans gently toward the cursor on fine pointers.
 * Falls back to a plain link on touch devices / reduced motion.
 */
export default function MagneticButton({
  href,
  children,
  variant = "primary",
  className,
  external,
  cursorLabel,
  ariaLabel,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const canMagnet = () =>
    !prefersReducedMotion() && window.matchMedia("(pointer: fine)").matches;

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || !canMagnet()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
    gsap.to(el, { x, y, duration: 0.5, ease: "power3.out" });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)" });
  };

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-label={ariaLabel}
      data-cursor-label={cursorLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn("btn", variant === "primary" ? "btn-primary" : "btn-ghost", className)}
    >
      {children}
    </a>
  );
}
