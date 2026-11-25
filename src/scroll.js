// Shared smooth-scroll helper. Uses Lenis when it is running,
// otherwise falls back to native smooth scrolling.
let lenis = null;

export const setLenis = (instance) => {
  lenis = instance;
};

export function scrollToTarget(target) {
  if (target === 0 || target === "#home") {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.getElementById(target.replace(/^#/, "")) : target;
  if (!el) return;
  // Both paths honour the CSS scroll-padding-top, which leaves room for the nav
  if (lenis) lenis.scrollTo(el);
  else el.scrollIntoView({ behavior: "smooth" });
}
