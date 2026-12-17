// Animaciones GSAP, centralizadas para no repetir configuración en cada
// página. Respeta `prefers-reduced-motion` y no hace nada si GSAP no
// alcanza a cargar (el contenido ya es visible por defecto vía CSS).

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function initScrollAnimations(root: ParentNode = document) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduce-motion: reduce)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) return; // deja todo visible (ver global.css)

  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }

  // marca <html> para que las reglas .js-anim de global.css oculten
  // los elementos .reveal/.reveal-card ANTES de que GSAP los anime
  document.documentElement.classList.add("js-anim");

  const heroInner = root.querySelectorAll<HTMLElement>(".hero-inner");
  const heroFade = root.querySelectorAll<HTMLElement>(".fade");

  if (heroInner.length || heroFade.length) {
    gsap.set(heroInner, { y: "110%" });
    gsap.set(heroFade, { opacity: 0 });
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(heroFade[0] ?? [], { opacity: 1, duration: 0.5 })
      .to(heroInner, { y: 0, duration: 0.9, stagger: 0.08, transform: "none" }, "-=0.2")
      .to(Array.from(heroFade).slice(1), { opacity: 1, duration: 0.6, stagger: 0.15 }, "-=0.4");
  }

  root.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  root.querySelectorAll<HTMLElement>(".reveal-card").forEach((el, i) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power3.out",
      delay: (i % 4) * 0.08,
      scrollTrigger: { trigger: el, start: "top 90%" },
    });
  });

  const phoneEl = root.querySelector<HTMLElement>("[data-phone-entrance]");
  if (phoneEl) {
    gsap.set(phoneEl, { opacity: 0, y: 20 });
    gsap.to(phoneEl, { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "power3.out" });
  }

  const pulse = root.querySelector<HTMLElement>("[data-geofence-pulse]");
  if (pulse) {
    gsap.to(pulse, {
      keyframes: [
        { scale: 1, opacity: 0.5 },
        { scale: 1.4, opacity: 0 },
      ],
      duration: 2.2,
      repeat: -1,
      ease: "power1.out",
      transformOrigin: "50% 50%",
    });
  }
}

export function bumpScale(el: Element | null) {
  if (!el) return;
  gsap.fromTo(el, { scale: 1 }, { scale: 1.015, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" });
}

export function flashToast(el: Element | null) {
  if (!el) return;
  gsap.killTweensOf(el);
  gsap.fromTo(el, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" });
  gsap.to(el, { opacity: 0, delay: 1.5, duration: 0.35 });
}

export function tweenProgress(el: Element | null, percent: number) {
  if (!el) return;
  gsap.to(el, { width: `${percent}%`, duration: 0.5, ease: "power2.out" });
}
