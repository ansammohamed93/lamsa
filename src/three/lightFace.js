// lamsa's object: a profile of a face with hair, drawn in light over a deep plum
// mass. The silhouette comes first - a forehead rolling into a brow, a nose with a
// real tip, lips, a chin, the jaw running back into a neck, and a hair mass over the
// crown ending in a low bun. Everything else is line work on that mass: the hair is
// combed back in strands of two weights, and the face carries its own construction.

import {
  Group,
  Mesh,
  Shape,
  ExtrudeGeometry,
  LineSegments,
  BufferGeometry,
  Float32BufferAttribute,
  PlaneGeometry,
  ShaderMaterial,
  Color,
  DoubleSide,
} from "three";
import { inkLine, inkFill, INK } from "./ink.js";

const DEPTH = 1.7;

// The face, seen from the side, facing +x. Written as curve segments rather than a
// spline through points: a spline rounds the nose tip and the lips into a blob, and
// those two are what make a profile read as a face.
function headShape() {
  const s = new Shape();
  s.moveTo(0.62, 3.3); // crown, where the hair meets the forehead
  s.quadraticCurveTo(0.9, 3.2, 1.08, 2.6); // forehead
  s.quadraticCurveTo(1.17, 2.1, 1.02, 1.78); // brow ridge
  s.quadraticCurveTo(1.1, 1.55, 1.24, 1.25); // bridge
  s.lineTo(1.62, 0.5); // nose ridge
  s.quadraticCurveTo(1.75, 0.3, 1.58, 0.18); // nose tip
  s.lineTo(1.36, 0.12); // base of the nose
  s.quadraticCurveTo(1.48, -0.02, 1.46, -0.14); // upper lip
  s.quadraticCurveTo(1.36, -0.26, 1.44, -0.4); // mouth
  s.quadraticCurveTo(1.5, -0.56, 1.36, -0.7); // lower lip
  s.quadraticCurveTo(1.24, -0.88, 1.18, -1.1); // chin
  s.quadraticCurveTo(1.02, -1.44, 0.52, -1.66); // jaw
  s.quadraticCurveTo(0.16, -1.8, 0.12, -2.3); // under the jaw
  s.lineTo(0.06, -3.05); // front of the neck
  s.quadraticCurveTo(-0.1, -3.42, -0.52, -3.44); // the bust runs out of the frame
  s.quadraticCurveTo(-0.92, -3.4, -1.02, -3.05); // base
  // the hair: nape, the low bun, the mass up the back of the skull, the crown
  s.quadraticCurveTo(-1.1, -2.72, -1.2, -2.5);
  s.quadraticCurveTo(-1.52, -2.42, -1.74, -2.06);
  s.quadraticCurveTo(-1.96, -1.66, -1.78, -1.24);
  s.quadraticCurveTo(-1.62, -0.94, -1.76, -0.6);
  s.quadraticCurveTo(-1.9, 0.2, -1.8, 0.85);
  s.quadraticCurveTo(-1.7, 2.2, -0.92, 3.12);
  s.quadraticCurveTo(-0.1, 3.74, 0.62, 3.3);
  s.closePath();
  return s;
}

function extrude(shape) {
  const g = new ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.1,
    bevelSegments: 2,
    curveSegments: 14,
  });
  g.translate(0, 0, -DEPTH / 2);
  return g;
}

// ---- line work -------------------------------------------------------------

// The outer edge of the hair mass, from the crown round the back of the skull to
// the nape. The strands below are drawn as insets of this run, so hair follows the
// head instead of floating over it.
const HAIR_EDGE = [
  [0.62, 3.3],
  [-0.1, 3.74],
  [-0.92, 3.12],
  [-1.7, 2.2],
  [-1.8, 0.85],
  [-1.9, 0.2],
  [-1.76, -0.6],
  [-1.62, -0.94],
  [-1.78, -1.24],
  [-1.96, -1.66],
  [-1.74, -2.06],
  [-1.52, -2.42],
  [-1.2, -2.5],
];
const HAIR_C = [-0.5, 1.0];

// Combed back: the strands are insets of the hair's outer run, each pushed inward
// along its own normal, staggered in start and length, and clipped to the mass so
// no stroke leaves the silhouette.
function resample(poly, t) {
  const n = poly.length - 1;
  const f = Math.min(0.9999, Math.max(0, t)) * n;
  const i = Math.floor(f);
  const k = f - i;
  const a = poly[i];
  const b = poly[i + 1] || poly[i];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
}

function insidePoly(poly, p) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i, i += 1) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function hairStrands(count = 34) {
  // densify the outer hair run, then a normal at every point
  const dense = [];
  for (let i = 0; i < HAIR_EDGE.length - 1; i += 1) {
    const a = HAIR_EDGE[i];
    const b = HAIR_EDGE[i + 1];
    for (let k = 0; k < 6; k += 1) {
      const t = k / 6;
      dense.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  dense.push(HAIR_EDGE[HAIR_EDGE.length - 1]);
  const n = dense.length;
  const normals = dense.map((pt, i) => {
    const a = dense[Math.max(0, i - 1)];
    const b = dense[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0];
    let ty = b[1] - a[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    let nx = -ty;
    let ny = tx;
    const toC = [HAIR_C[0] - pt[0], HAIR_C[1] - pt[1]];
    if (nx * toC[0] + ny * toC[1] < 0) {
      nx = -nx;
      ny = -ny;
    }
    return [nx, ny];
  });

  const boundary = headShape().getPoints(160);
  const out = [];

  // one direction for the whole head: strands offset back from the hairline, so the
  // hair sweeps from the front of the skull to the nape instead of crossing itself
  const HAIRLINE = [
    [0.58, 3.3],
    [0.66, 2.5],
    [0.5, 1.75],
    [0.28, 1.1],
    [0.06, 0.45],
    [-0.08, -0.35],
    [-0.24, -1.1],
    [-0.46, -1.8],
    [-0.82, -2.16],
    [-1.14, -2.34],
  ];
  const hd = [];
  for (let i = 0; i < HAIRLINE.length - 1; i += 1) {
    const p0 = HAIRLINE[i];
    const p1 = HAIRLINE[i + 1];
    for (let k = 0; k < 8; k += 1) {
      const t = k / 8;
      hd.push([p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t]);
    }
  }
  hd.push(HAIRLINE[HAIRLINE.length - 1]);
  const hn = hd.length;
  const hNormals = hd.map((pt, i) => {
    const a2 = hd[Math.max(0, i - 1)];
    const b2 = hd[Math.min(hn - 1, i + 1)];
    let tx = b2[0] - a2[0];
    let ty = b2[1] - a2[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    let nx = -ty;
    let ny = tx;
    const toC = [HAIR_C[0] - pt[0], HAIR_C[1] - pt[1]];
    if (nx * toC[0] + ny * toC[1] < 0) {
      nx = -nx;
      ny = -ny;
    }
    return [nx, ny];
  });
  // From the hairline back over the crown and down to the nape: every strand is a
  // blend between the hair's outer edge and the front hairline, so the whole mass is
  // combed in one direction and no two families cross into a mesh.
  const EDGE_N = 26;
  const edgePts = [];
  const hairPts = [];
  for (let i = 0; i <= EDGE_N; i += 1) {
    const t = i / EDGE_N;
    edgePts.push(resample(HAIR_EDGE, t));
    hairPts.push(resample(HAIRLINE, t));
  }
  for (let k = 0; k < 22; k += 1) {
    const u = 0.05 + (k / 21) * 0.9;
    const wob = 0.02 * Math.sin(k * 2.3);
    const i0 = k % 3 === 0 ? 1 : 0;
    const pts = [];
    for (let i = i0; i <= EDGE_N; i += 1) {
      const t = i / EDGE_N;
      const w = wob * Math.sin(t * 5.0 + k);
      const q = [
        edgePts[i][0] + (hairPts[i][0] - edgePts[i][0]) * u + w * 0.4,
        edgePts[i][1] + (hairPts[i][1] - edgePts[i][1]) * u + w,
      ];
      if (!insidePoly(boundary, q)) break;
      pts.push(q);
    }
    if (pts.length > 2) out.push(pts);
  }

  // the bun: short strokes so the knot is drawn, not a blank blob
  for (let k = 0; k < 6; k += 1) {
    const a = (k / 6) * Math.PI * 1.7;
    const run = [
      [-1.6 + Math.cos(a) * 0.2, -2.3 + Math.sin(a) * 0.18],
      [-1.6 + Math.cos(a + 0.5) * 0.29, -2.3 + Math.sin(a + 0.5) * 0.26],
      [-1.6 + Math.cos(a + 0.95) * 0.33, -2.3 + Math.sin(a + 0.95) * 0.29],
    ].filter((q) => insidePoly(boundary, q));
    if (run.length > 1) out.push(run);
  }
  return out;
}

// Hair falling forward over the temple, in front of the ear: short, looser strands.
const TEMPLE_STRANDS = [
  [[0.5, 2.9], [0.58, 2.4], [0.5, 1.9], [0.34, 1.45]],
  [[0.3, 3.1], [0.4, 2.5], [0.34, 1.95], [0.2, 1.5]],
  [[0.08, 3.2], [0.2, 2.6], [0.16, 2.05], [0.02, 1.6]],
  [[-0.2, 3.2], [0.0, 2.6], [-0.02, 2.0], [-0.14, 1.55]],
  [[0.62, 2.5], [0.66, 2.05], [0.56, 1.65]],
  [[0.44, 1.5], [0.4, 1.1], [0.34, 0.75]],
];

// The face, at full weight: the construction a drawn head needs.
const FACE_STRONG = [
  // hairline: hair crossing the temple and falling in front of the ear
  [[0.58, 3.3], [0.66, 2.5], [0.5, 1.75], [0.28, 1.1], [0.06, 0.45], [-0.08, -0.35]],
  // the brow, and the ridge above it
  [[1.14, 1.86], [0.98, 1.99], [0.8, 1.97]],
  [[1.08, 2.06], [0.96, 2.14], [0.84, 2.12]],
  // the eye: crease, upper lid, lower lid
  [[1.1, 1.66], [0.95, 1.75], [0.8, 1.7]],
  [[1.06, 1.5], [0.93, 1.6], [0.79, 1.52]],
  [[0.81, 1.46], [0.93, 1.4], [1.04, 1.47]],
  // the wing of the nose and the nostril
  [[1.44, 0.36], [1.34, 0.26], [1.3, 0.12]],
  [[1.4, 0.18], [1.32, 0.13], [1.28, 0.19]],
  // the mouth: upper lip, the line between, the lower lip, the shadow under it
  [[1.45, -0.15], [1.38, -0.24], [1.32, -0.2]],
  [[1.46, -0.3], [1.38, -0.35], [1.3, -0.31]],
  [[1.44, -0.44], [1.36, -0.5], [1.28, -0.45]],
  [[1.3, -0.62], [1.22, -0.66], [1.14, -0.6]],
  // the crease above the chin
  [[1.2, -0.88], [1.1, -0.94], [1.0, -0.9]],
  // the ear: helix, antihelix, lobe
  [[0.32, 1.44], [0.1, 1.52], [0.01, 1.16], [0.02, 0.72], [0.14, 0.42], [0.3, 0.34]],
  [[0.24, 1.26], [0.12, 1.14], [0.12, 0.85], [0.2, 0.62]],
  [[0.3, 0.4], [0.34, 0.28], [0.24, 0.24]],
];

const FACE_SOFT = [
  // the cheek plane, from under the cheekbone to the jaw hinge
  [[1.04, 0.98], [0.98, 0.78], [0.94, 0.58]],
  // the jaw line, inside the silhouette
  [[1.14, -1.02], [0.9, -1.34], [0.6, -1.56], [0.3, -1.66]],
  // the neck: the tendon down the front and the shadow under the jaw
  [[-0.06, -1.95], [-0.1, -2.4], [-0.14, -2.9]],
  [[0.0, -1.9], [-0.45, -2.05], [-0.85, -2.3]],
  // the temple
  [[0.86, 2.5], [0.74, 2.24], [0.68, 2.0]],
  // the mass of the bun
  [[-1.86, -2.2], [-1.6, -2.46], [-1.3, -2.44]],
];

export function createLightFace() {
  const outer = new Group();
  const body = new Group();
  outer.add(body);

  const shape = headShape();
  const geo = extrude(shape);
  const mesh = new Mesh(geo, inkFill({ opacity: 1 }));
  mesh.renderOrder = 1;
  body.add(mesh);

  const Z = DEPTH / 2 + 0.14; // clear of the bevel, or the mass hides its own edge
  const lineMats = [];

  // one geometry builder for every run of polylines
  const poly = (runs, { spread = 0.4, z = Z, reveal = 0.06 } = {}) => {
    const P = [];
    const T = [];
    const O = [];
    const F = [];
    const n = Math.max(1, runs.length - 1);
    runs.forEach((pts, li) => {
      const off = reveal + (li / n) * spread;
      const count = pts.length - 1;
      for (let i = 0; i < count; i += 1) {
        const a = pts[i];
        const b = pts[i + 1];
        P.push(a[0], a[1], z, b[0], b[1], z);
        T.push(i / count, (i + 1) / count);
        O.push(off, off);
        F.push(1, 1);
      }
    });
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P, 3));
    g.setAttribute("aT", new Float32BufferAttribute(T, 1));
    g.setAttribute("aOff", new Float32BufferAttribute(O, 1));
    g.setAttribute("aFade", new Float32BufferAttribute(F, 1));
    return g;
  };

  const addLines = (runs, { color = "#ffffff", opacity = 1, spread = 0.4, z = Z, reveal = 0.06 }) => {
    const mat = inkLine({ color, opacity, head: 0 });
    const mesh2 = new LineSegments(poly(runs, { spread, z, reveal }), mat);
    mesh2.frustumCulled = false;
    mesh2.renderOrder = 3;
    body.add(mesh2);
    lineMats.push(mat);
    return mesh2;
  };

  // The silhouette itself, walked once: one white edge, no doubled bevel loops.
  const outline = (() => {
    const pts = shape.getPoints(200);
    const n = pts.length - 1;
    const P = [];
    const T = [];
    const O = [];
    const F = [];
    for (let i = 0; i < n; i += 1) {
      const a = pts[i];
      const b = pts[i + 1];
      P.push(a.x, a.y, Z, b.x, b.y, Z);
      T.push(i / n, (i + 1) / n);
      O.push(0, 0);
      F.push(1, 1);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P, 3));
    g.setAttribute("aT", new Float32BufferAttribute(T, 1));
    g.setAttribute("aOff", new Float32BufferAttribute(O, 1));
    g.setAttribute("aFade", new Float32BufferAttribute(F, 1));
    return g;
  })();
  const edgeMat = inkLine({ color: "#ffffff", opacity: 1 });
  const edge = new LineSegments(outline, edgeMat);
  edge.frustumCulled = false;
  edge.renderOrder = 2;
  body.add(edge);
  lineMats.push(edgeMat);

  // the drawing: face at full weight, hair in two weights so the mass has depth
  addLines(FACE_STRONG, { color: "#ffffff", opacity: 0.92, spread: 0.34, reveal: 0.12 });
  addLines(FACE_SOFT, { color: "#ffffff", opacity: 0.5, spread: 0.3, reveal: 0.3 });
  const strands = hairStrands(26);
  addLines(
    strands.filter((_, i) => i % 2 === 0),
    { color: "#ffffff", opacity: 0.46, spread: 0.42, reveal: 0.02 }
  );
  addLines(
    strands.filter((_, i) => i % 2 === 1),
    { color: INK.lineDim, opacity: 0.3, spread: 0.42, reveal: 0.02 }
  );
  addLines(TEMPLE_STRANDS, { color: "#ffffff", opacity: 0.34, spread: 0.34, reveal: 0.16 });

  // A tighter contact shadow than the shared one, which is tuned to the villa's
  // scale and vanishes under something this small.
  const shadowMat = new ShaderMaterial({
    uniforms: { uA: { value: 0.3 }, uC: { value: new Color(INK.dark) } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec2 vUv; uniform float uA; uniform vec3 uC;
      void main(){
        vec2 p = (vUv - 0.5) * 2.0;
        float d = length(p * vec2(1.05, 1.3));
        gl_FragColor = vec4(uC, smoothstep(1.0, 0.02, d) * uA);
      }`,
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
  });
  const shadow = new Mesh(new PlaneGeometry(6.4, 4.8), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.012;
  shadow.renderOrder = -3;
  outer.add(shadow);

  body.scale.setScalar(1.35);
  body.position.y = 3.1 * 1.35;

  function setBuild(v) {
    const t = Math.min(1, Math.max(0, v));
    lineMats.forEach((m) => {
      m.uniforms.uReveal.value = t * 1.04;
    });
    shadowMat.uniforms.uA.value = 0.3 * Math.min(1, Math.max(0, (t - 0.1) / 0.5));
  }

  function setPower() {}

  function setIdle(time) {
    body.rotation.y = Math.sin(time * 0.11) * 0.05;
  }

  setBuild(0);
  return { root: outer, setBuild, setPower, setIdle };
}
