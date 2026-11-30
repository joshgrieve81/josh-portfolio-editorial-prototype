import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setNavActive(id: string) {
  document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]").forEach((link) => {
    const key = link.dataset.navLink;
    const map: Record<string, string[]> = {
      belief: ["belief"],
      work: ["work", "latch", "dolly", "kbb", "notice-0", "notice-1", "index-note"],
      about: ["about"],
      contact: ["contact"],
    };
    const active = map[key ?? ""]?.includes(id) ?? false;
    link.classList.toggle("is-active", active);
  });
}

export function initMotion() {
  const scrawl = document.querySelector<HTMLElement>(".hero-scrawl");
  const underline = document.querySelector<HTMLElement>(".lime-underline");
  const progress = document.querySelector<HTMLElement>("[data-progress]");
  const chapterLabel = document.querySelector<HTMLElement>("[data-chapter-label]");

  if (reduce) {
    scrawl?.classList.add("is-on");
    underline?.classList.add("is-on");
    document.querySelectorAll(".reveal").forEach((el) => {
      (el as HTMLElement).style.opacity = "1";
      (el as HTMLElement).style.transform = "none";
    });
    document.querySelectorAll(".reveal-line").forEach((el) => {
      (el as HTMLElement).style.transform = "none";
    });
    return;
  }

  // 1) Hero: mess resolves — type rise + lime scrawl
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".hero-eyebrow", { y: 16, opacity: 0, duration: 0.55 }, 0.12)
    .from(
      ".hero-title .title-clip .xerox-line",
      { yPercent: 110, duration: 1.05, stagger: 0.08 },
      0.18,
    )
    .add(() => scrawl?.classList.add("is-on"), 0.85)
    .from(".hero-sub", { y: 20, opacity: 0, duration: 0.65 }, 0.95)
    .from(".hero-actions", { y: 16, opacity: 0, duration: 0.5 }, 1.1)
    .add(() => underline?.classList.add("is-on"), 1.15);

  // 2) Scroll progress + chapter label (hierarchy cue)
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      if (progress) progress.style.width = `${(self.progress * 100).toFixed(2)}%`;
    },
  });

  document.querySelectorAll<HTMLElement>("[data-section]").forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: "top 45%",
      end: "bottom 45%",
      onEnter: () => {
        const label =
          section.dataset.chapterLabel ||
          (section.id === "belief"
            ? "JG · Belief"
            : section.id === "work"
              ? "JG · Index"
              : section.id === "about"
                ? "JG · About"
                : section.id === "contact"
                  ? "JG · Contact"
                  : section.id === "top"
                    ? "JG · Intro"
                    : "JG");
        if (chapterLabel) chapterLabel.textContent = label;
        setNavActive(section.dataset.section || section.id);
      },
      onEnterBack: () => {
        const label =
          section.dataset.chapterLabel ||
          (section.id === "belief"
            ? "JG · Belief"
            : section.id === "work"
              ? "JG · Index"
              : section.id === "about"
                ? "JG · About"
                : section.id === "contact"
                  ? "JG · Contact"
                  : section.id === "top"
                    ? "JG · Intro"
                    : "JG");
        if (chapterLabel) chapterLabel.textContent = label;
        setNavActive(section.dataset.section || section.id);
      },
    });
  });

  // 3) Soft reveals
  gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none none",
      },
    });
  });

  // 4) Typographic line staggers (belief / questions / contact)
  gsap.utils.toArray<HTMLElement>(".belief-statement, .chapter-question, .contact-title").forEach(
    (block) => {
      const lines = block.querySelectorAll<HTMLElement>(".reveal-line");
      if (!lines.length) return;
      gsap.to(lines, {
        y: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: block,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
  );

  // 5) Decision marks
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

  // 6) Quiet parallax / scrub on real screens & hero field (Obys-inspired, restrained)
  gsap.utils.toArray<HTMLElement>("[data-parallax-wrap]").forEach((wrap) => {
    const layer = wrap.querySelector<HTMLElement>("[data-parallax]");
    if (!layer) return;
    gsap.fromTo(
      layer,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMotion);
} else {
  initMotion();
}
