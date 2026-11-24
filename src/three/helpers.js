import * as THREE from "three";

export const rnd = (a, b) => a + Math.random() * (b - a);
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export function dotTexture() {
  var c = document.createElement("canvas");
  c.width = c.height = 64;
  var g = c.getContext("2d"),
    gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.35, "rgba(255,255,255,.85)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export function lineMat(color, op) {
  return new THREE.LineBasicMaterial({
    color: color,
    transparent: true,
    opacity: op,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
}
export function points(arr, color, size, op) {
  var g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
  var m = new THREE.PointsMaterial({
    color: color,
    size: size,
    map: getDot(),
    transparent: true,
    opacity: op,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  return new THREE.Points(g, m);
}
export function circleGeo(r, n) {
  var p = [];
  for (var i = 0; i < n; i++) {
    var a = (i / n) * Math.PI * 2;
    p.push(Math.cos(a) * r, 0, Math.sin(a) * r);
  }
  var g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  return g;
}

let dot;
/** Soft round sprite shared by every point cloud (created lazily). */
export function getDot() {
  if (!dot) dot = dotTexture();
  return dot;
}
