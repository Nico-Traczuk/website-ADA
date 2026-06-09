import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initSmoothScroll() {
  if (prefersReducedMotion()) return;
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function killScrollTriggers() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

function animateHero() {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;
  const headline = hero.querySelectorAll<HTMLElement>("[data-hero-line]");
  const meta = hero.querySelector<HTMLElement>("[data-hero-meta]");
  const image = hero.querySelector<HTMLElement>("[data-hero-image]");

  if (prefersReducedMotion()) {
    gsap.set([headline, meta, image], { opacity: 1, y: 0, clipPath: "none" });
    return;
  }

  gsap.set(headline, { y: "110%" });
  gsap.set(meta, { opacity: 0, y: 20 });
  gsap.set(image, { clipPath: "inset(100% 0 0 0)", scale: 1.15 });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.to(image, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "power4.out" })
    .to(image, { scale: 1, duration: 6, ease: "none" }, "<")
    .to(headline, { y: "0%", duration: 0.9, stagger: 0.08 }, "-=1.0")
    .to(meta, { opacity: 1, y: 0, duration: 0.7 }, "-=0.4");
}

function animateReveals() {
  const els = document.querySelectorAll<HTMLElement>(".reveal");
  els.forEach((el) => {
    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      }
    );
  });

  const groups = document.querySelectorAll<HTMLElement>(".reveal-stagger");
  groups.forEach((group) => {
    const children = group.children;
    if (prefersReducedMotion()) {
      gsap.set(children, { opacity: 1, y: 0 });
      return;
    }
    gsap.fromTo(
      children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 80%", once: true },
      }
    );
  });
}

function animatePinnedStory() {
  const story = document.querySelector<HTMLElement>("[data-story]");
  if (!story || prefersReducedMotion()) return;
  const panels = story.querySelectorAll<HTMLElement>(".story-panel");
  if (panels.length === 0) return;

  gsap.set(panels, { opacity: 0 });
  gsap.set(panels[0], { opacity: 1 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: story,
      start: "top top",
      end: () => `+=${panels.length * 600}`,
      scrub: 0.6,
      pin: true,
    },
  });

  panels.forEach((panel, i) => {
    if (i === 0) return;
    tl.to(panels[i - 1], { opacity: 0, duration: 0.3 })
      .to(panel, { opacity: 1, duration: 0.3 }, "<");
  });
}

function magneticButtons() {
  if (prefersReducedMotion()) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: "power3.out" });
    };
    const onLeave = () =>
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
  });
}

export function initMotion() {
  killScrollTriggers();
  initSmoothScroll();
  animateHero();
  animateReveals();
  animatePinnedStory();
  magneticButtons();
  requestAnimationFrame(() => ScrollTrigger.refresh());
}
