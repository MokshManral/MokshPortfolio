import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { FiArrowUpRight } from "react-icons/fi";
import Section from "./Section";
import { projects } from "../data";

const Works = () => {
  const [active, setActive] = useState(0);
  const listRef = useRef(null);
  const previewRef = useRef(null);

  // Floating preview that glides after the cursor (mouse users only)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const list = listRef.current;
      const preview = previewRef.current;

      gsap.set(preview, { xPercent: -50, yPercent: -50, scale: 0.7, opacity: 0, rotate: -4 });
      const xTo = gsap.quickTo(preview, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(preview, "y", { duration: 0.7, ease: "power3.out" });
      let lastX = 0;

      const move = (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
        // tilt slightly in the direction of travel
        const tilt = gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.4);
        gsap.to(preview, { rotate: tilt, duration: 0.6, ease: "power3.out", overwrite: "auto" });
        lastX = e.clientX;
      };
      const enter = (e) => {
        gsap.set(preview, { x: e.clientX, y: e.clientY });
        lastX = e.clientX;
        gsap.to(preview, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out", overwrite: "auto" });
      };
      const leave = () => {
        gsap.to(preview, { scale: 0.7, opacity: 0, rotate: -4, duration: 0.45, ease: "power3.out", overwrite: "auto" });
      };

      list.addEventListener("pointermove", move);
      list.addEventListener("pointerenter", enter);
      list.addEventListener("pointerleave", leave);
      return () => {
        list.removeEventListener("pointermove", move);
        list.removeEventListener("pointerenter", enter);
        list.removeEventListener("pointerleave", leave);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <Section id="work" index="02" label="Selected work">
      <ul className="works stagger" ref={listRef}>
        {projects.map((p, i) => (
          <li key={p.title} onPointerEnter={() => setActive(i)}>
            <a className="work" href={p.link.trim()} target="_blank" rel="noreferrer">
              <span className="work-idx">{String(i + 1).padStart(2, "0")}</span>

              <div>
                {p.image && (
                  <img className="work-thumb" src={p.image} alt="" loading="lazy" decoding="async" />
                )}
                <div className="work-head">
                  <h3 className="work-title">{p.title}</h3>
                  <span className="work-tag">{p.tag}</span>
                </div>
                <p className="work-desc">{p.desc}</p>
                <p className="work-stack">{p.stack.join("  ·  ")}</p>
              </div>

              <div className="work-meta">
                <span>{p.year}</span>
                <span className="work-arrow" aria-hidden="true">
                  <FiArrowUpRight size={16} />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="work-preview" ref={previewRef} aria-hidden="true">
        <div className="work-preview-track" style={{ transform: `translateY(${-active * 100}%)` }}>
          {projects.map((p) => (
            <img key={p.title} src={p.image} alt="" decoding="async" />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Works;
