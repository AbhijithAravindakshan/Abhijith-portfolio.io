import * as THREE from "three";
import { ICE, AZ, WHITE, THREAT } from "./constants";
import { lineMat, points, circleGeo, getDot, rnd, clamp } from "./helpers";

export function createTraffic(world) {
  /* traffic */
  var NP = 240,
    P = new Float32Array(NP * 3),
    C = new Float32Array(NP * 3);
  var dirs = [],
    rad = new Float32Array(NP),
    spd = new Float32Array(NP),
    thr = new Uint8Array(NP),
    st = new Uint8Array(NP),
    fade = new Float32Array(NP);
  var state = { blocked: 0, alert: 0 };

  function reset(i, initial) {
    var u = rnd(-1, 1),
      a = rnd(0, Math.PI * 2),
      s = Math.sqrt(1 - u * u);
    dirs[i] = [s * Math.cos(a), u, s * Math.sin(a)];
    spd[i] = rnd(0.8, 1.9);
    thr[i] = Math.random() < 0.18 ? 1 : 0;
    st[i] = 0;
    fade[i] = 1;
    rad[i] = initial ? rnd(1, 10.5) : rnd(9, 10.8);
    if (thr[i] && rad[i] < 2.7) rad[i] = rnd(2.7, 10.5);
  }
  for (var pi = 0; pi < NP; pi++) reset(pi, true);
  var tg2 = new THREE.BufferGeometry();
  var posAttr = new THREE.BufferAttribute(P, 3),
    colAttr = new THREE.BufferAttribute(C, 3);
  tg2.setAttribute("position", posAttr);
  tg2.setAttribute("color", colAttr);
  var traffic = new THREE.Points(
    tg2,
    new THREE.PointsMaterial({
      size: 0.2,
      map: getDot(),
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    }),
  );
  world.add(traffic);

  function stepTraffic(dt) {
    for (var i = 0; i < NP; i++) {
      if (st[i] === 0) {
        rad[i] -= spd[i] * dt;
        if (thr[i]) {
          if (rad[i] <= 2.5) {
            st[i] = 1;
            fade[i] = 1;
            state.blocked++;
            state.alert = 1;
          }
        } else if (rad[i] <= 0.9) {
          reset(i, false);
        }
      } else {
        fade[i] -= dt * 2;
        if (fade[i] <= 0) reset(i, false);
      }
      var d = dirs[i],
        r = rad[i];
      P[i * 3] = d[0] * r;
      P[i * 3 + 1] = d[1] * r;
      P[i * 3 + 2] = d[2] * r;
      var f;
      if (thr[i]) {
        f = st[i] ? 0.35 + 0.65 * fade[i] : 1;
        C[i * 3] = 1 * f;
        C[i * 3 + 1] = 0.42 * f;
        C[i * 3 + 2] = 0.34 * f;
      } else {
        f = clamp((r - 0.9) / 0.8, 0, 1) * clamp((10.8 - r) / 1.2, 0, 1);
        C[i * 3] = 0.55 * f;
        C[i * 3 + 1] = 0.85 * f;
        C[i * 3 + 2] = 1 * f;
      }
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  return { traffic, step: stepTraffic, state };
}
