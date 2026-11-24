import * as THREE from "three";
import { ICE, AZ, WHITE, THREAT } from "./constants";
import { lineMat, points, circleGeo, getDot, rnd, clamp } from "./helpers";

export function buildNetwork(world, reg) {
  /* layer 1: network lattice */
  var network = new THREE.Group();
  world.add(network);
  var icoG = new THREE.IcosahedronGeometry(2.35, 1);
  var lattice = new THREE.LineSegments(
    new THREE.EdgesGeometry(icoG),
    lineMat(AZ, 0.32),
  );
  var seen = {},
    verts = [],
    pa = icoG.attributes.position;
  for (var vi = 0; vi < pa.count; vi++) {
    var key =
      pa.getX(vi).toFixed(3) +
      "," +
      pa.getY(vi).toFixed(3) +
      "," +
      pa.getZ(vi).toFixed(3);
    if (!seen[key]) {
      seen[key] = 1;
      verts.push(pa.getX(vi), pa.getY(vi), pa.getZ(vi));
    }
  }
  var nodes = points(verts, ICE, 0.16, 0.9);
  network.add(lattice, nodes);
  reg(1, lattice.material, 0.32, 0.6);
  reg(1, nodes.material, 0.9);

  return { network };
}
