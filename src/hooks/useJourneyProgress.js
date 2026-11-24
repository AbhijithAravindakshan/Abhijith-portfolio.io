import { useEffect, useState } from "react";

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

/**
 * Scroll progress (0..1) through a tall "sticky" section, plus the milestone
 * index it maps to. `count` is the number of milestones.
 */
export function useJourneyProgress(sectionRef, count) {
  const [state, setState] = useState({ p: 0, fi: 0, idx: 0 });

  useEffect(() => {
    const update = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      const p = total > 0 ? clamp(-r.top / total, 0, 1) : 0;
      const fi = p * (count - 1);
      setState((prev) => {
        const idx = Math.round(fi);
        return prev.p === p && prev.idx === idx ? prev : { p, fi, idx };
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sectionRef, count]);

  /** Scroll so that milestone `i` is the active one. */
  const goTo = (i) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const r = sec.getBoundingClientRect();
    const total = sec.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: window.scrollY + r.top + (i / (count - 1)) * total + 1,
      behavior: "smooth",
    });
  };

  return { ...state, goTo };
}
