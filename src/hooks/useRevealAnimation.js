import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EASE = "expo.out";

// "04+" -> { n: 4, pad: 2, suffix: "+" }
const parseStat = (value) => {
  const m = /^(\d+)(.*)$/.exec(value);
  return m ? { n: Number(m[1]), pad: m[1].length, suffix: m[2] } : null;
};

export default function useRevealAnimation() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    // Everything is visible by default; motion only runs when the user allows it.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // ---- Intro ----
      const intro = gsap
        .timeline({ defaults: { ease: EASE } })
        .from("nav", { opacity: 0, duration: 1, clearProps: "opacity" }, 0)
        .from(".hero-line > span", { yPercent: 105, duration: 1.3, stagger: 0.1 }, 0.1)
        .from(".hero-fade", { opacity: 0, y: 16, duration: 1.1, stagger: 0.08 }, 0.45);

      // Stats count up from zero
      gsap.utils.toArray(".hero-stats dt").forEach((el, i) => {
        const stat = parseStat(el.dataset.value || "");
        if (!stat) return;
        const counter = { v: 0 };
        const render = () => {
          el.textContent = String(Math.round(counter.v)).padStart(stat.pad, "0") + stat.suffix;
        };
        render();
        intro.to(
          counter,
          { v: stat.n, duration: 1.6, ease: "power3.out", onUpdate: render },
          0.7 + i * 0.1
        );
      });

      // ---- Background glows: slow ambient drift + gentle scroll parallax ----
      gsap.to(".bg-glow--a", { xPercent: -12, yPercent: 10, duration: 14, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(".bg-glow--b", { xPercent: 14, yPercent: -8, duration: 18, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(".bg", {
        y: -60,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 1 },
      });

      // ---- Hero parallax: content drifts up slower than the page and fades ----
      gsap.to(".hero .shell", {
        y: 120,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // ---- Single blocks (section labels, paragraphs, cards) ----
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 20,
          duration: 1.1,
          ease: EASE,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // ---- Masked headline lines outside the hero ----
      gsap.utils.toArray(".contact-heading").forEach((heading) => {
        gsap.from(heading.querySelectorAll(".mask-line > span"), {
          yPercent: 105,
          duration: 1.3,
          ease: EASE,
          stagger: 0.1,
          scrollTrigger: { trigger: heading, start: "top 88%", once: true },
        });
      });

      // ---- Lists: children cascade in as they enter the viewport ----
      const items = gsap.utils.toArray(".stagger > *");
      gsap.set(items, { opacity: 0, y: 16 });
      ScrollTrigger.batch(items, {
        start: "top 94%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: EASE,
            stagger: 0.06,
            overwrite: true,
          }),
      });

      // Restore real stat values if the context is reverted mid-count
      return () => {
        gsap.utils.toArray(".hero-stats dt").forEach((el) => {
          if (el.dataset.value) el.textContent = el.dataset.value;
        });
      };
    });

    // ---- Magnetic buttons (mouse users only) ----
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = gsap.utils.toArray(".magnetic").map((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const strength = 0.3;

        const move = (e) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * strength);
          yTo((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const leave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: true });
        };

        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });

      return () => cleanups.forEach((fn) => fn());
    });

    return () => mm.revert();
  }, []);
}
