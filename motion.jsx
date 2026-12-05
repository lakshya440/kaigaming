import { useEffect } from "react";
import "./motion.css";

const revealTargets =
  ".ka-heading, .ka-card, .gc-heading, .gc-track .gc-card, .xp-home > section, .xp-page > section";

export function Motion({ routeKey }) {
  useEffect(() => {
    const root = document.querySelector("main");
    if (!root) return;
    root.classList.add("kai-motion");
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let observer;
    function observe() {
      observer?.disconnect();
      if (preference.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(
        (entries) => {
          let order = 0;
          for (const { target, isIntersecting } of entries) {
            if (!isIntersecting) continue;
            const stagger = target.matches(".ka-card, .gc-card")
              ? Math.min(order++, 3) * 35
              : 0;
            target.style.setProperty("--kai-stagger", stagger + "ms");
            target.classList.add("kai-entered");
            observer.unobserve(target);
          }
        },
        { threshold: 0.05 },
      );
      root
        .querySelectorAll(revealTargets)
        .forEach((element) => observer.observe(element));
    }
    observe();
    preference.addEventListener("change", observe);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", observe);
      root.classList.remove("kai-motion");
      root.querySelectorAll(".kai-entered").forEach((element) => {
        element.classList.remove("kai-entered");
        element.style.removeProperty("--kai-stagger");
      });
    };
  }, [routeKey]);
  return null;
}
