import * as THREE from "three";
import { ICE, AZ, WHITE, THREAT } from "./constants";
import { lineMat, points, circleGeo, getDot, rnd, clamp } from "./helpers";

export const J0 = new THREE.Vector3(0, 0, -120);
export const NJ = 7;
export const NS = 360;
const up = new THREE.Vector3(0, 1, 0);

export function buildJourney(scene) {
  /* journey: a lit road through the milestones, built far from the cloud model */
  var curve = new THREE.CatmullRomCurve3(
    [
      [0, 0, 0],
      [6, 1.4, -10],
      [-5, 3, -21],
      [5.5, 4.6, -32],
      [-4.5, 6.4, -43],
      [4, 8.2, -54],
      [-2.5, 10, -65],
      [0, 12, -76],
    ].map(function (c) {
      return new THREE.Vector3(c[0], c[1], c[2]);
    }),
    false,
    "catmullrom",
    0.5,
  );
  var journey = new THREE.Group();
  journey.position.copy(J0);
  journey.visible = false;
  scene.add(journey);
  var jMats = [];
  function jreg(m, base) {
    jMats.push({ m: m, base: base });
  }
  function jline(arr, color, op) {
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    var l = new THREE.Line(g, lineMat(color, op));
    jreg(l.material, op);
    journey.add(l);
    return l;
  }
  var edgeL = [],
    edgeR = [],
    mid = [];
  for (var js = 0; js <= NS; js++) {
    var ju = js / NS,
      jp = curve.getPointAt(ju),
      jtn = curve.getTangentAt(ju);
    var jsd = new THREE.Vector3()
      .crossVectors(jtn, up)
      .normalize()
      .multiplyScalar(0.75);
    edgeL.push(jp.x - jsd.x, jp.y - jsd.y, jp.z - jsd.z);
    edgeR.push(jp.x + jsd.x, jp.y + jsd.y, jp.z + jsd.z);
    if (js % 3 === 0) mid.push(jp.x, jp.y, jp.z);
  }
  jline(edgeL, ICE, 0.26);
  jline(edgeR, ICE, 0.26);
  var trailL = jline(edgeL, AZ, 1),
    trailR = jline(edgeR, AZ, 1);
  var midPts = points(mid, ICE, 0.14, 0.7);
  journey.add(midPts);
  jreg(midPts.material, 0.7);
  var gates = [];
  for (var gi = 0; gi < NJ; gi++) {
    var gu = 0.06 + (0.88 * gi) / (NJ - 1),
      gp = curve.getPointAt(gu),
      gt = curve.getTangentAt(gu).normalize();
    var grp = new THREE.Group();
    grp.position.copy(gp);
    grp.quaternion.setFromUnitVectors(up, gt);
    var lastGate = gi === NJ - 1,
      gcol = lastGate ? AZ : ICE,
      grs = lastGate ? [2.2, 3, 3.8] : [1.9, 1.25],
      gm = [];
    for (var ri = 0; ri < grs.length; ri++) {
      var gl2 = new THREE.LineLoop(
        circleGeo(grs[ri], 96),
        lineMat(gcol, ri ? 0.5 : 0.95),
      );
      grp.add(gl2);
      gm.push({ m: gl2.material, base: ri ? 0.5 : 0.95 });
    }
    var gn = [];
    for (var nk = 0; nk < 8; nk++) {
      var na = (nk / 8) * Math.PI * 2;
      gn.push(Math.cos(na) * grs[0], 0, Math.sin(na) * grs[0]);
    }
    var gnp = points(gn, WHITE, 0.3, 0.9);
    grp.add(gnp);
    gm.push({ m: gnp.material, base: 0.9 });
    if (lastGate) {
      var gg = points([0, 0, 0], AZ, 1.6, 0.6);
      grp.add(gg);
      gm.push({ m: gg.material, base: 0.6 });
    }
    journey.add(grp);
    gates.push({ mats: gm, k: 0.2 });
  }
  var dust = [];
  for (var dn = 0; dn < 700; dn++) {
    var dp = curve.getPointAt(Math.random()),
      dx,
      dy,
      dz;
    do {
      dx = rnd(-14, 14);
      dy = rnd(-9, 9);
      dz = rnd(-6, 6);
    } while (Math.hypot(dx, dy) < 2.4);
    dust.push(dp.x + dx, dp.y + dy, dp.z + dz);
  }
  var dustPts = points(dust, ICE, 0.14, 0.55);
  journey.add(dustPts);
  jreg(dustPts.material, 0.55);
  var orb = points([0, 0, 0], WHITE, 0.7, 1),
    orbHalo = points([0, 0, 0], AZ, 2, 0.5);
  journey.add(orb, orbHalo);
  jreg(orb.material, 1);
  jreg(orbHalo.material, 0.5);

  return { journey, curve, trailL, trailR, orb, orbHalo, gates, jMats };
}
