"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/navigation";
import { site } from "@/data/site";
import { socials } from "@/data/social";
import { scrollToId, stopScroll, startScroll } from "@/lib/lenis";
import { cn } from "@/lib/utils";

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Navbar() {
  const scrolled = useScrolled();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToId(id);
    history.replaceState(null, "", `#${id}`);
  };

  const openMenu = () => {
    setOpen(true);
    stopScroll();
  };

  const closeMenu = (returnFocus = true) => {
    setOpen(false);
    startScroll();
    if (returnFocus) menuButtonRef.current?.focus();
  };

  const goMobile = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    closeMenu(false);
    // Let the overlay start fading before the page moves.
    window.setTimeout(() => scrollToId(id), 60);
    history.replaceState(null, "", `#${id}`);
  };

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[90] transition-all duration-500",
          scrolled
            ? "border-b border-line bg-void/65 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6 md:h-[72px]">
          <a
            href="#home"
            onClick={(e) => go(e, "home")}
            aria-label={`${site.name} — back to top`}
            className="group flex items-baseline gap-1.5 font-display text-[15px] font-semibold tracking-[0.28em] text-fg"
          >
            {site.wordmark}
            <span className="h-1 w-1 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.id)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "relative px-3 py-2 text-[13px] tracking-tight transition-colors duration-300",
                      active === item.id ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute -bottom-px left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-accent transition-all duration-300",
                        active === item.id ? "opacity-100" : "scale-0 opacity-0",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => go(e, "contact")}
              className="hidden items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 transition-colors duration-300 hover:border-line-bright lg:flex"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-soft-pulse rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {site.availability}
              </span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-bright md:hidden"
            >
              <Menu size={17} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[95] flex flex-col bg-void/[0.97] backdrop-blur-xl md:hidden"
          >
            <div className="container-x flex h-16 items-center justify-between">
              <span className="font-display text-[15px] font-semibold tracking-[0.28em] text-fg">
                {site.wordmark}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => closeMenu()}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg"
              >
                <X size={17} strokeWidth={1.75} />
              </button>
            </div>

            <nav aria-label="Mobile" className="container-x flex flex-1 items-center">
              <ul className="w-full space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => goMobile(e, item.id)}
                      className={cn(
                        "flex items-baseline gap-4 py-3 font-display text-4xl font-medium tracking-tight transition-colors",
                        active === item.id ? "text-fg" : "text-muted",
                      )}
                    >
                      <span className="font-mono text-[11px] tracking-[0.2em] text-faint">
                        0{i + 1}
                      </span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="container-x flex items-center justify-between border-t border-line py-6"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 animate-soft-pulse rounded-full bg-accent" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {site.availability}
                </span>
              </div>
              <div className="flex gap-5">
                {socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target={s.id === "email" ? undefined : "_blank"}
                    rel={s.id === "email" ? undefined : "noopener noreferrer"}
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
