import * as THREE from "three";
import { ICE, AZ, WHITE, THREAT } from "./constants";
import { lineMat, points, circleGeo, getDot, rnd, clamp } from "./helpers";

export function buildPosture(world, reg) {
  /* layer 3: posture shell and findings */
  var posture = new THREE.Group();
  world.add(posture);
  var sp2 = [],
    N2 = 720,
    ga = Math.PI * (3 - Math.sqrt(5));
  for (var q = 0; q < N2; q++) {
    var y = 1 - (q / (N2 - 1)) * 2,
      rr = Math.sqrt(1 - y * y),
      th = q * ga;
    sp2.push(Math.cos(th) * rr * 4.15, y * 4.15, Math.sin(th) * rr * 4.15);
  }
  var shell = points(sp2, ICE, 0.075, 0.55);
  var fp = [];
  [
    [0.3, 0.5],
    [1.1, -0.3],
    [2.0, 0.8],
    [3.0, -0.6],
    [4.1, 0.2],
    [5.2, -0.9],
    [5.9, 0.6],
  ].forEach(function (f) {
    var yy = Math.sin(f[1]),
      rr2 = Math.cos(f[1]);
    fp.push(
      Math.cos(f[0]) * rr2 * 4.15,
      yy * 4.15,
      Math.sin(f[0]) * rr2 * 4.15,
    );
  });
  var findings = points(fp, THREAT, 0.34, 1);
  posture.add(shell, findings);
  reg(3, shell.material, 0.55);

  return { posture, findings };
}
