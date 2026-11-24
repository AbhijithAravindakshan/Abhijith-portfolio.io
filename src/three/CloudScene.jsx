import { useEffect, useRef } from "react";
import { createCloudScene } from "./createCloudScene";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Fixed full-screen canvas hosting the 3D cloud model. Falls back to a CSS
 * gradient (the `no-gl` class on <html>) when WebGL is unavailable.
 */
export default function CloudScene({ onHud, onJourneyChange }) {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();
  const callbacks = useRef({ onHud, onJourneyChange });
  callbacks.current = { onHud, onJourneyChange };

  useEffect(() => {
    const root = document.documentElement;
    const handle = createCloudScene(canvasRef.current, {
      reducedMotion: reduced,
      onHud: (hud) => callbacks.current.onHud?.(hud),
      onJourneyChange: (inJ) => callbacks.current.onJourneyChange?.(inJ),
    });
    if (!handle) {
      root.classList.add("no-gl");
      return undefined;
    }
    root.classList.remove("no-gl");
    return () => handle.dispose();
  }, [reduced]);

  return <canvas id="gl" ref={canvasRef} aria-hidden="true" />;
}
