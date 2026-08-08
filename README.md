# AYUSH — Gen AI Engineer Portfolio

A cinematic, 3D-accented portfolio built with Next.js (App Router), TypeScript,
Tailwind CSS v4, React Three Fiber, GSAP + Lenis, and a pinch of Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit your content (no component code required)

Everything personal lives in `data/`:

| File | What it controls |
| --- | --- |
| `data/site.ts` | Name, role, headline, tagline, bio, email, **site URL**, SEO copy, footer |
| `data/social.ts` | GitHub / LinkedIn URLs (placeholders — replace them) |
| `data/skills.ts` | The three skill groups and their tags |
| `data/projects.ts` | The four project cards + the featured case study copy |
| `data/experience.ts` | Timeline entries (placeholder history — swap in your own) |
| `data/navigation.ts` | Nav labels and section anchors |

Search for `← replace` comments to find every placeholder.

Before deploying, set `site.url` in `data/site.ts` to your real domain — it
drives Open Graph metadata, `sitemap.xml`, and `robots.txt`.

### Swapping project visuals for screenshots

Project previews are procedural SVGs (`components/projects/ProjectVisual.tsx`),
keyed by each project's `visual` field. To use a real screenshot instead, drop
an image in `public/images/` and replace the branch for that `visual` kind with
a `next/image`.

## Architecture

```
app/            layout, page, globals.css, SEO routes (og image, sitemap, robots)
components/
  navigation/   sticky navbar + mobile menu (scroll spy, focus management)
  hero/         hero section + intro timeline
  three/        R3F scenes: AI core, sculpture, shared SceneCanvas + fallbacks
  about/        about copy + animated workflow diagram
  skills/       data-driven skill groups
  projects/     project cards, procedural visuals, scroll-driven case study
  experience/   timeline
  playground/   agent / token / neural net / prompt experiments
  sculpture/    "Beyond the Interface" interactive 3D section
  contact/      final CTA
  footer/       footer
  cursor/       custom cursor (fine pointers only)
  loader/       preloader
  animations/   global scroll reveals + split-text helper
  providers/    Lenis + GSAP ScrollTrigger wiring
data/           ← all editable content
lib/            utils, hooks, animation core, lenis handle
```

## Built-in behavior worth knowing

- **Reduced motion** — `prefers-reduced-motion` disables smooth scroll,
  reveals, marquees, and 3D animation (scenes render one static frame).
- **No WebGL? No problem** — scenes fall back to a designed static SVG; a
  crash inside a scene is caught by an error boundary.
- **Performance** — three.js loads in a lazy chunk, canvases pause off-screen,
  DPR and particle counts scale down on low-end/mobile devices.
- **Accessibility** — semantic landmarks, skip link, keyboard-rotatable 3D
  sculpture (arrow keys), focus-visible states, aria-live simulation panels.
