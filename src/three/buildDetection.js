import * as THREE from "three";
import { ICE, AZ, WHITE, THREAT } from "./constants";
import { lineMat, points, circleGeo, getDot, rnd, clamp } from "./helpers";

export function buildDetection(world, reg) {
  /* layer 2: detection ring + radar sweep */
  var detection = new THREE.Group();
  world.add(detection);
  var dRing = new THREE.LineLoop(circleGeo(3.25, 160), lineMat(AZ, 0.6));
  var tp = [];
  for (var t = 0; t < 96; t++) {
    var a = (t / 96) * Math.PI * 2,
      r1 = 3.25 + (t % 6 === 0 ? 0.26 : 0.11);
    tp.push(
      Math.cos(a) * 3.25,
      0,
      Math.sin(a) * 3.25,
      Math.cos(a) * r1,
      0,
      Math.sin(a) * r1,
    );
  }
  var tg = new THREE.BufferGeometry();
  tg.setAttribute("position", new THREE.Float32BufferAttribute(tp, 3));
  var ticks = new THREE.LineSegments(tg, lineMat(ICE, 0.5));
  var SW = 1.1,
    sweepGeo = new THREE.CircleGeometry(3.25, 64, 0, SW),
    sp = sweepGeo.attributes.position,
    al = new Float32Array(sp.count);
  for (var si = 0; si < sp.count; si++) {
    var sx = sp.getX(si),
      sy = sp.getY(si),
      rad = Math.hypot(sx, sy) / 3.25,
      ang = Math.max(0, Math.atan2(sy, sx));
    al[si] = si === 0 ? 0 : (1 - ang / SW) * (0.25 + 0.75 * rad);
  }
  sweepGeo.setAttribute("alpha", new THREE.BufferAttribute(al, 1));
  var sweepMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(AZ) },
      uOpacity: { value: 0.55 },
    },
    vertexShader:
      "attribute float alpha;varying float vA;void main(){vA=alpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader:
      "uniform vec3 uColor;uniform float uOpacity;varying float vA;void main(){gl_FragColor=vec4(uColor,vA*uOpacity);}",
  });
  var sweep = new THREE.Mesh(sweepGeo, sweepMat);
  sweep.rotation.x = -Math.PI / 2;
  var sweepHolder = new THREE.Group();
  sweepHolder.add(sweep);
  detection.add(dRing, ticks, sweepHolder);
  reg(2, dRing.material, 0.6, 1.2);
  reg(2, ticks.material, 0.5, 1.2);
  reg(2, sweepMat, 0.55, 1.0);

  return { sweepHolder };
}
