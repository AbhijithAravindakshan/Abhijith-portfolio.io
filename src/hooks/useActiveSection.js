import { useEffect, useState } from "react";

const NAV_HEIGHT = 56;

/**
 * Returns the `data-nav` key of the section currently in view
 * (the last section whose top has passed 35% of the viewport).
 */
export function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-nav]"));
    if (!sections.length) return undefined;

    const update = () => {
      const y = NAV_HEIGHT + window.innerHeight * 0.35;
      let current = sections[0].getAttribute("data-nav");
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top <= y)
          current = s.getAttribute("data-nav");
      });
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
}
