"use client";

import { useRef, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/projects";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { gsap } from "@/lib/animations";
import ProjectVisual from "./ProjectVisual";

interface ProjectCardProps {
  project: Project;
  flip?: boolean;
}

export default function ProjectCard({ project, flip }: ProjectCardProps) {
  const tiltRef = useRef<HTMLAnchorElement>(null);

  const canTilt = () =>
    !prefersReducedMotion() && window.matchMedia("(pointer: fine)").matches;

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = tiltRef.current;
    if (!el || !canTilt()) return;
    const r = el.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    gsap.to(el, {
      rotateY: nx * 4.5,
      rotateX: -ny * 4.5,
      transformPerspective: 1100,
      duration: 0.55,
      ease: "power2.out",
    });
  };

  const onLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.9, ease: "elastic.out(1, 0.55)" });
  };

  return (
    <article className="group/card grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      {/* Visual */}
      <a
        ref={tiltRef}
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open live demo: ${project.title}`}
        data-cursor-label="View"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-reveal
        className={cn(
          "relative block overflow-clip rounded-2xl border border-line bg-panel transition-colors duration-500 hover:border-line-bright lg:col-span-7",
          flip && "lg:order-2",
        )}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="grid-lines absolute inset-0 opacity-50" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover/card:opacity-100"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 50% 42%, rgba(94,234,212,0.07), transparent 65%)",
          }}
        />
        <div className="relative aspect-[16/10] transition-transform duration-700 ease-out group-hover/card:scale-[1.04]">
          <ProjectVisual kind={project.visual} />
        </div>

        {/* Meta chrome on the visual */}
        <span className="absolute left-5 top-4 font-mono text-[11px] tracking-[0.24em] text-faint">
          {project.index}
        </span>
        <span className="absolute right-5 top-4 font-mono text-[11px] tracking-[0.24em] text-faint">
          {project.year}
        </span>
        <span className="absolute bottom-4 right-5 flex translate-y-2 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-accent opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100">
          Live demo <ArrowUpRight size={12} aria-hidden="true" />
        </span>
      </a>

      {/* Info */}
      <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
        <p data-reveal className="eyebrow">
          Project <span className="text-accent">{project.index}</span>
        </p>
        <h3
          data-reveal
          className="mt-4 font-display text-2xl font-medium tracking-tight text-fg transition-colors duration-300 md:text-[1.9rem] md:leading-tight"
        >
          {project.title}
        </h3>
        <p data-reveal className="mt-3 text-sm leading-6 text-muted">
          {project.tagline}
        </p>
        <p data-reveal className="mt-5 text-[15px] leading-7 text-body">
          {project.description}
        </p>

        {/* Problem / solution — expands on hover or keyboard focus, always open on touch */}
        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-500 ease-out",
            "grid-rows-[1fr] lg:grid-rows-[0fr] lg:group-focus-within/card:grid-rows-[1fr] lg:group-hover/card:grid-rows-[1fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className="mt-6 space-y-4 border-l border-line pl-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
                  Problem
                </p>
                <p className="mt-1.5 text-sm leading-6 text-muted">{project.problem}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent/80">
                  Solution
                </p>
                <p className="mt-1.5 text-sm leading-6 text-muted">{project.solution}</p>
              </div>
            </div>
          </div>
        </div>

        <ul data-reveal className="mt-7 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-7 flex items-center gap-6">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="Open"
            className="flex items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            <GitHubIcon size={15} />
            Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="Open"
            className="flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            Live Demo
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
