import * as THREE from "three";
import { ICE, AZ, WHITE, THREAT } from "./constants";
import { lineMat, points, circleGeo, getDot, rnd, clamp } from "./helpers";

export function buildCore(world) {
  /* core workload */
  var core = new THREE.Group();
  world.add(core);
  var coreEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.8, 0)),
    lineMat(WHITE, 0.9),
  );
  var innerIco = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.42, 0)),
    lineMat(ICE, 0.8),
  );
  var coreGlow = points([0, 0, 0], AZ, 3.2, 0.6);
  core.add(coreEdges, innerIco, coreGlow);

  return { core, coreEdges, innerIco, coreGlow };
}
