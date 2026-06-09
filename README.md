# Olivetta — Gastronomy Demo

A demo restaurant website built with **Astro + Tailwind v4 + GSAP**, designed to showcase two things at the same time:

1. **Cool animations and transitions** — scroll storytelling, page morphs, magnetic CTAs, smooth scroll.
2. **WCAG 2.1 Level AA accessibility** — the standard the ADA references in practice.

## Stack

- [Astro](https://astro.build) (static, zero JS by default)
- Tailwind CSS v4
- GSAP + ScrollTrigger (animation)
- Lenis (smooth scroll)
- Astro View Transitions API (page morphs)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:4321

## Build

```bash
npm run build      # outputs to /dist
npm run preview    # preview the build locally
```

## Animation highlights

- Hero: image mask reveal + slow Ken Burns + headline line stagger
- Pinned scroll story (3 chapters) using GSAP ScrollTrigger
- Ingredient marquee
- Menu grid → dish detail morph via Astro View Transitions (`view-transition-name`)
- Magnetic CTA buttons (desktop only)
- Scroll-triggered staggered reveals
- Lenis smooth scroll

## Accessibility highlights

- Global `prefers-reduced-motion` guard in both CSS and JS — every animation has a no-motion fallback (WCAG 2.3.3)
- Skip-to-content link, visible focus rings, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)
- One `<h1>` per page, ordered headings, `aria-current` on the active nav link
- Real `<label>`s tied to inputs, `aria-describedby` for errors, `aria-live="polite"` status region
- Contrast scrim over hero photography so cream text on photo meets WCAG AA (4.5:1+)
- Descriptive alt text on every dish image; decorative overlays marked `aria-hidden`
- Lazy-loaded images
- Magnetic interactions disabled on coarse pointers (touch devices)

## Testing accessibility

- Lighthouse (Chrome DevTools) → Accessibility → target **100**
- axe DevTools (Chrome extension) → target **0 violations**
- Manual: keyboard-only walkthrough, VoiceOver pass, 200% zoom, reduce-motion toggle

## License

Demo project — imagery from Unsplash.
