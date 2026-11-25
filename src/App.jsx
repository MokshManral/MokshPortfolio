import "./styles.css";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Works from "./components/Works";
import TechStack from "./components/TechStack";
import Journey from "./components/Journey";
import LearningFeed from "./components/LearningFeed";
import Now from "./components/Now";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useRevealAnimation from "./hooks/useRevealAnimation";
import useSmoothScroll from "./hooks/useSmoothScroll";

const getInitialTheme = () => {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useSmoothScroll();
  useRevealAnimation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#0b0b0c" : "#fafaf8"
    );
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      flushSync(() => setTheme(next));
      document.documentElement.dataset.theme = next;
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(apply);
    else apply();
  };

  return (
    <>
      <div className="bg" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-glow bg-glow--a" />
        <div className="bg-glow bg-glow--b" />
        <div className="bg-noise" />
      </div>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Works />
        <TechStack />
        <Journey />
        <LearningFeed />
        <Now />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
