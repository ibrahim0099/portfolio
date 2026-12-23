import { useEffect } from "react";
import Header from "./components/Header";
import { About, BuiltStrip, FinalCta, Footer, Hero, Problems, Services, Steps, Videos, WideBreak, Work } from "./components/Sections";

/** Fades in blocks below the first screen. Does nothing when reduced motion is on. */
function useReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of els) {
      el.classList.add("reveal");
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <BuiltStrip />
        <Problems />
        <Services />
        <Steps />
        <Work />
        <WideBreak />
        <About />
        <Videos />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
