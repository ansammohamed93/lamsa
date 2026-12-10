// lamsa is one consumer of the shared hero: a warm blush palette, a deep plum mass,
// and the face profile.
import { definePalette } from "../hero/palette.js";
import { createLightFace } from "../three/lightFace.js";

export const lamsaPalette = definePalette({
  line: "#fff6f7",
  lineDim: "#f7dbe2",
  face: "#2b0f1e",
  faceRim: "#2b0f1e",
  warm: "#ffc2cf",
  warmHot: "#ffe3e8",
  water: "#e9b8c6",

  // bright air: rose at the horizon, a cooler mauve at the crown
  skyBase: "#f2e2e7",
  skyBand: "#fffafb",
  glow: "#fbe3e8",
  glowDir: [-1.0, 0.06, -0.3],
  glowPower: 0.13,
  skySideFloor: 1.0,
  hazeNear: 22,
  hazeFar: 44,
  hazeFloor: 0.78,

  groundNear: "#ffffff",
  groundFar: "#ffffff",
  groundLightSide: 0.0,
  shadowColor: [0.22, 0.1, 0.15],
  shadowAlpha: 0.34,
  gridColor: "#ffffff",
  gridOpacity: 0,

  clear: "#eedbe2",
  exposure: 1.0,
  bloom: { strength: 0.1, radius: 0.12, threshold: 1.0 },
  grade: { vignette: 0.025, grain: 0.005 },
});

export const lamsaShots = [
  { p: 0.0, r: 23.5, elev: 0.1, az: 0.18, tx: 4.2, ty: 5.1 },
  { p: 0.45, r: 22, elev: 0.05, az: 0.12, tx: 4.0, ty: 5.1 },
  { p: 1.0, r: 23, elev: 0.32, az: 0.7, tx: 4.6, ty: 5.7 },
];

export const lamsaSite = {
  id: "lamsa",
  palette: lamsaPalette,
  shots: lamsaShots,
  createObject: createLightFace,
  introTo: 0.94,
  introSeconds: 2.6,
  narrowRadius: 1.0,
  narrowTargetY: 4.4,
  narrowRadiusLtr: 1.05,
  narrowTargetYLtr: 5.2,
};

// The dark theme is its own entry, not an inversion: the same drawing at night.
export const lamsaPaletteDark = definePalette({
  line: "#fdeef1",
  lineDim: "#d9b3bd",
  face: "#080306",
  faceRim: "#080306",
  warm: "#e88ea3",
  warmHot: "#ffd0da",
  water: "#c98b9c",

  skyBase: "#2a1520",
  skyBand: "#3a1c2a",
  glow: "#4d2230",
  glowDir: [-1.0, 0.06, -0.3],
  glowPower: 0.34,
  skySideFloor: 0.9,
  hazeNear: 22,
  hazeFar: 44,
  hazeFloor: 0.78,

  groundNear: "#1c0e15",
  groundFar: "#2c1522",
  groundLightSide: 0.3,
  shadowColor: [0.02, 0.01, 0.02],
  shadowAlpha: 0.5,
  gridColor: "#ffffff",
  gridOpacity: 0,

  clear: "#2a1520",
  exposure: 1.0,
  bloom: { strength: 0.1, radius: 0.12, threshold: 1.0 },
  grade: { vignette: 0.08, grain: 0.006 },
});

export const lamsaSiteDark = { ...lamsaSite, palette: lamsaPaletteDark };
