import { useCanvasBackground } from "./useCanvasBackground";
import { createNetworkScene } from "./network";
import { createVaultScene } from "./vault";
import { createDuskScene } from "./dusk";

const SCENES = {
  network: createNetworkScene,
  vault: createVaultScene,
  dusk: createDuskScene,
};

/** Absolute-positioned animated canvas behind a section's content. */
export default function SectionBackground({ scene, id }) {
  const ref = useCanvasBackground(SCENES[scene]);
  return <canvas className="pbg" id={id} ref={ref} aria-hidden="true" />;
}
