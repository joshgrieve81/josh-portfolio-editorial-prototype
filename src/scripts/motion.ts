import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initMotion() {
  const scrawl = document.querySelector<HTMLElement>(".hero-scrawl");
  const underline = document.querySelector<HTMLElement>(".lime-underline");

  if (reduce) {
    scrawl?.classList.add("is-on");
    underline?.classList.add("is-on");
    document.querySelectorAll(".reveal").forEach((el) => {
      (el as HTMLElement).style.opacity = "1";
      (el as HTMLElement).style.transform = "none";
    });
    return;
  }

  // 1) Hero: mess resolves — lime scrawl lands across giant type
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".hero-eyebrow", { y: 16, opacity: 0, duration: 0.6 }, 0.15)
    .from(
      ".hero-title .title-clip .xerox-line",
      { yPercent: 110, duration: 1.05, stagger: 0.08 },
      0.2,
    )
    .add(() => scrawl?.classList.add("is-on"), 0.85)
    .from(".hero-sub", { y: 20, opacity: 0, duration: 0.7 }, 1.0)
    .from(".hero-actions", { y: 16, opacity: 0, duration: 0.55 }, 1.15)
    .add(() => underline?.classList.add("is-on"), 1.2);

  // 2) Section reveals on scroll
  gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none none",
      },
    });
  });

  // 3) Decision marks: lime border draws in as evidence enters
  gsap.utils.toArray<HTMLElement>(".decision").forEach((el) => {
    gsap.from(el, {
      borderLeftColor: "rgba(200,255,0,0)",
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMotion);
} else {
  initMotion();
}
