import * as THREE from "three";
import { ICE, AZ, WHITE, THREAT } from "./constants";
import { lineMat, points, circleGeo, getDot, rnd, clamp } from "./helpers";

export function buildIdentity(world, reg) {
  /* layer 0: identity gyroscope */
  var identity = new THREE.Group();
  world.add(identity);
  var spinners = [];
  [
    [0, 0, 0],
    [Math.PI / 3, 0, Math.PI / 5],
    [-Math.PI / 3, 0, -Math.PI / 4],
  ].forEach(function (rot, i) {
    var tilt = new THREE.Group();
    tilt.rotation.set(rot[0], rot[1], rot[2]);
    var spin = new THREE.Group();
    var ring = new THREE.LineLoop(
      circleGeo(1.55 + i * 0.12, 128),
      lineMat(ICE, 0.6),
    );
    var node = points([1.55 + i * 0.12, 0, 0], WHITE, 0.32, 0.95);
    spin.add(ring, node);
    tilt.add(spin);
    identity.add(tilt);
    spinners.push(spin);
    reg(0, ring.material, 0.6);
    reg(0, node.material, 0.95);
  });

  return { spinners };
}
