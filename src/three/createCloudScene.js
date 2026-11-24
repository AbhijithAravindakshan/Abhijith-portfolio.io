import * as THREE from "three";
import { clamp } from "./helpers";
import { buildCore } from "./buildCore";
import { buildIdentity } from "./buildIdentity";
import { buildNetwork } from "./buildNetwork";
import { buildDetection } from "./buildDetection";
import { buildPosture } from "./buildPosture";
import { createTraffic } from "./createTraffic";
import { buildJourney, J0, NJ, NS } from "./buildJourney";

/* Keep the look of the original r128 prototype under modern three.js. */
THREE.ColorManagement.enabled = false;

const LAYER_NAMES = ["identity", "network", "detection", "posture", "overview"];
const TARGETS = [
  { d: 7.4, el: 0.18 },
  { d: 9.4, el: 0.32 },
  { d: 10.6, el: 0.62 },
  { d: 12.4, el: 0.12 },
  { d: 12.8, el: 0.25 },
];
const HERO = { d: 12.8, el: 0.25 };

/**
 * Builds the fixed 3D cloud-environment model and the scroll-driven journey road.
 * Returns { dispose } or null when WebGL is unavailable.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {{ reducedMotion?: boolean, onHud?: (hud:{layer:string, blocked:number})=>void,
 *           onJourneyChange?: (inJourney:boolean)=>void, journeyId?: string }} options
 */
export function createCloudScene(canvas, options = {}) {
  const {
    reducedMotion = false,
    onHud,
    onJourneyChange,
    journeyId = "journey",
  } = options;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
  } catch (e) {
    return null;
  }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 400);
  const world = new THREE.Group();
  scene.add(world);

  /* layer registry: each layer's materials fade together */
  const layers = [0, 1, 2, 3].map(() => ({ entries: [], k: 0.7 }));
  const reg = (i, mat, base, pulse = 0) =>
    layers[i].entries.push({ m: mat, base, pulse });

  const { core, coreEdges, innerIco, coreGlow } = buildCore(world);
  const { spinners } = buildIdentity(world, reg);
  const { network } = buildNetwork(world, reg);
  const { sweepHolder } = buildDetection(world, reg);
  const { posture, findings } = buildPosture(world, reg);
  const {
    traffic,
    step: stepTraffic,
    state: trafficState,
  } = createTraffic(world);
  const { journey, curve, trailL, trailR, orb, orbHalo, gates, jMats } =
    buildJourney(scene);

  /* view state */
  let focus = -1;
  let prog = 0;
  let mx = 0;
  let my = 0;
  let pJ = 0; // raw journey progress
  let spJ = 0; // smoothed journey progress
  let ja = 0; // journey blend (0 = cloud model, 1 = road)
  let cf = 1; // cloud fade
  let cd = HERO.d;
  let cel = HERO.el;
  let saz = 0;
  let vw = 1;
  let vh = 1;
  let wide = true;
  let lastName = "";
  let lastBlocked = -1;
  let lastInJ = false;
  let raf = 0;
  let disposed = false;

  const journeyEl = document.getElementById(journeyId);
  const vO = new THREE.Vector3();
  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const vD = new THREE.Vector3();

  function resize() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    wide = vw >= 1000;
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh;
    const shiftX = wide ? vw * 0.2 : 0;
    const shiftY = wide ? 0 : vh * 0.2;
    camera.setViewOffset(vw, vh, -shiftX, shiftY, vw, vh);
  }

  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    prog = h > 0 ? clamp(window.scrollY / h, 0, 1) : 0;
    if (journeyEl) {
      const r = journeyEl.getBoundingClientRect();
      const total = journeyEl.offsetHeight - window.innerHeight;
      pJ = total > 0 ? clamp(-r.top / total, 0, 1) : 0;
    }
  }

  function onPointerMove(e) {
    mx = (e.clientX / vw) * 2 - 1;
    my = (e.clientY / vh) * 2 - 1;
  }

  window.addEventListener("resize", resize);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  resize();
  onScroll();

  /* which section is in the middle of the viewport decides the focused layer */
  let io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            focus = parseInt(e.target.getAttribute("data-focus"), 10);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-focus]").forEach((el) => io.observe(el));
  }

  function applyOpacity() {
    for (const layer of layers) {
      for (const e of layer.entries) {
        const v = e.base * layer.k * cf * (1 + trafficState.alert * e.pulse);
        if (e.m.isShaderMaterial) e.m.uniforms.uOpacity.value = v;
        else e.m.opacity = Math.min(1, v);
      }
    }
  }

  let last = performance.now();
  let time = 0;

  function frame(now) {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    if (document.hidden) {
      last = now;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const sdt = reducedMotion ? dt * 0.25 : dt;
    time += sdt;

    ja += ((focus === 5 ? 1 : 0) - ja) * Math.min(1, dt * 1.8);
    cf = 1 - ja;
    spJ += (pJ - spJ) * Math.min(1, dt * 5);

    /* layer emphasis */
    for (let i = 0; i < 4; i++) {
      const tk = focus < 0 || focus > 3 ? 0.7 : focus === i ? 1 : 0.2;
      layers[i].k += (tk - layers[i].k) * Math.min(1, dt * 4);
    }
    trafficState.alert = Math.max(0, trafficState.alert - dt * 2.2);
    applyOpacity();
    findings.material.opacity =
      (0.45 + 0.55 * Math.abs(Math.sin(time * 2.6))) * layers[3].k * cf;
    coreEdges.material.opacity = 0.9 * cf;
    innerIco.material.opacity = 0.8 * cf;
    coreGlow.material.opacity = 0.6 * cf;
    traffic.material.opacity = cf;
    world.visible = cf > 0.01;

    /* motion */
    core.rotation.y += sdt * 0.4;
    innerIco.rotation.y -= sdt * 0.7;
    innerIco.rotation.x += sdt * 0.3;
    spinners.forEach((spin, s) => {
      spin.rotation.y += sdt * (0.5 + s * 0.25);
    });
    network.rotation.y += sdt * 0.06;
    network.rotation.x = Math.sin(time * 0.2) * 0.1;
    sweepHolder.rotation.y -= sdt * 0.9;
    posture.rotation.y -= sdt * 0.03;
    stepTraffic(sdt);

    /* journey road */
    const jidx = Math.round(pJ * (NJ - 1));
    journey.visible = ja > 0.01;
    if (journey.visible) {
      jMats.forEach((j) => {
        j.m.opacity = j.base * ja;
      });
      gates.forEach((G, g) => {
        G.k += ((g <= jidx ? 1 : 0.22) - G.k) * Math.min(1, dt * 5);
        G.mats.forEach((gm) => {
          gm.m.opacity = gm.base * G.k * ja;
        });
      });
      const tOrb = clamp(0.06 + 0.88 * spJ - 0.045 + 0.03, 0, 1);
      curve.getPointAt(tOrb, vO);
      orb.position.set(vO.x, vO.y + 0.45 + 0.08 * Math.sin(time * 2.2), vO.z);
      orbHalo.position.copy(orb.position);
      const cnt = Math.floor(tOrb * NS) + 1;
      trailL.geometry.setDrawRange(0, cnt);
      trailR.geometry.setDrawRange(0, cnt);
    }
    const tCam = clamp(0.06 + 0.88 * spJ - 0.045, 0, 1);
    curve.getPointAt(tCam, vB);
    vB.add(J0);
    vB.y += 0.9;
    curve.getPointAt(clamp(tCam + 0.075, 0, 1), vD);
    vD.add(J0);
    vD.y += 0.4;

    /* camera */
    const T = focus < 0 ? HERO : TARGETS[focus] || HERO;
    const k = Math.min(1, dt * 2.2);
    cd += (T.d - cd) * k;
    cel += (T.el - cel) * k;
    saz += (prog * 2.4 - saz) * Math.min(1, dt * 3);
    const az = saz + mx * 0.22;
    const el = cel - my * 0.1;
    const dist = cd * (wide ? 1 : vw < 600 ? 1.9 : 1.5);
    const e3 = ja * ja * (3 - 2 * ja);
    vA.set(
      Math.sin(az) * Math.cos(el) * dist,
      Math.sin(el) * dist,
      Math.cos(az) * Math.cos(el) * dist,
    );
    camera.position.lerpVectors(vA, vB, e3);
    vC.set(0, 0, 0).lerp(vD, e3);
    camera.fov = 42 + 12 * e3;
    camera.updateProjectionMatrix();
    camera.lookAt(vC);
    renderer.render(scene, camera);

    /* report changes to React (only when something actually changed) */
    const layer = focus < 0 || focus > 3 ? "overview" : LAYER_NAMES[focus];
    if (layer !== lastName || trafficState.blocked !== lastBlocked) {
      lastName = layer;
      lastBlocked = trafficState.blocked;
      onHud?.({ layer, blocked: trafficState.blocked });
    }
    const inJ = focus >= 4;
    if (inJ !== lastInJ) {
      lastInJ = inJ;
      onJourneyChange?.(inJ);
    }
  }
  raf = requestAnimationFrame(frame);

  function dispose() {
    disposed = true;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointermove", onPointerMove);
    io?.disconnect();
    scene.traverse((obj) => {
      obj.geometry?.dispose?.();
      const m = obj.material;
      if (Array.isArray(m)) m.forEach((x) => x.dispose());
      else m?.dispose?.();
    });
    renderer.dispose();
  }

  return { dispose };
}
