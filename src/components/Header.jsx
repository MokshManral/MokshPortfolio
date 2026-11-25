import { useEffect, useRef, useState } from "react";
import { FiFileText, FiMoon, FiSun } from "react-icons/fi";
import { headerData } from "../data";
import { scrollToTarget } from "../scroll";

const Header = ({ theme, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const progressRef = useRef(null);

  // Scroll state: blur background, hide on scroll down, progress bar
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
      setScrolled(y > 8);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 160);
        lastY = y;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for the section in view
  useEffect(() => {
    const sections = headerData.links
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = (id) => {
    setMenuOpen(false);
    scrollToTarget(id);
  };

  const classes = [scrolled || menuOpen ? "is-scrolled" : "", hidden && !menuOpen ? "is-hidden" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div ref={progressRef} className="progress" aria-hidden="true" />
      <nav className={classes}>
        <div className="shell nav-inner">
          <a
            href="#home"
            className="nav-logo"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(0);
            }}
          >
            {headerData.logo}
          </a>

          <div className="nav-right">
            <ul id="primary-navigation" className={`nav-links${menuOpen ? " is-open" : ""}`}>
              {headerData.links.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={active === id ? "is-active" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      go(id);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <a
                href={headerData.resume}
                target="_blank"
                rel="noreferrer"
                className="icon-btn magnetic"
                aria-label="Open resume (PDF)"
                data-tip="Resume"
              >
                <FiFileText size={16} />
              </a>

              <button
                type="button"
                className="icon-btn theme-toggle magnetic"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              >
                {theme === "dark" ? <FiSun size={16} /> : <FiMoon size={16} />}
              </button>
            </div>

            <button
              type="button"
              className={`menu-toggle${menuOpen ? " is-open" : ""}`}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
