import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Drives a 2D canvas that fills its parent section.
 * `create()` returns { setup(W,H), frame(ctx,W,H,dt,t) }. The loop only runs
 * while the section is on screen, and renders a single still frame when the
 * visitor prefers reduced motion.
 */
export function useCanvasBackground(create) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;
    const section = canvas.parentElement;
    const scene = create();
    let W = 1;
    let H = 1;
    let t = 0;
    let last = 0;
    let raf = 0;
    let running = false;

    const size = () => {
      const r = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene.setup(W, H);
      if (reduced) scene.frame(ctx, W, H, 0, 0);
    };
    const loop = (now) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      t += dt;
      scene.frame(ctx, W, H, dt, t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(section);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => (e.isIntersecting ? start() : stop())),
      { rootMargin: "100px" },
    );
    io.observe(section);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
    // `create` is a stable module-level factory
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return ref;
}
