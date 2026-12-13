import { el } from './vendor/ink.js';

const CX = 210;
const CY = 250;
const RX = 163.8;
const RY = 195.0;

const fmt = n => n.toFixed(2);

/** Point on the oval frame; theta = 0 at bottom center, PI at top center; side = -1 (left) | 1 (right). */
function ovalPt(theta, rOff, side) {
  const rx = RX + rOff;
  const ry = RY + rOff;
  return [
    CX + side * rx * Math.sin(theta),
    CY + ry * Math.cos(theta),
  ];
}

/** Unit tangent (bottom -> top) and outward normal at (theta, side). */
function ovalFrame(theta, rOff, side) {
  const rx = RX + rOff;
  const ry = RY + rOff;
  const txRaw = side * rx * Math.cos(theta);
  const tyRaw = -ry * Math.sin(theta);
  const tLen = Math.hypot(txRaw, tyRaw) || 1;
  const tx = txRaw / tLen;
  const ty = tyRaw / tLen;
  // Outward normal points away from center (CX, CY)
  let nx = -ty * side;
  let ny = tx * side;
  const [px, py] = ovalPt(theta, rOff, side);
  if (nx * (px - CX) + ny * (py - CY) < 0) {
    nx = -nx;
    ny = -ny;
  }
  return { p: [px, py], t: [tx, ty], n: [nx, ny] };
}

/** Smooth Catmull-Rom to cubic Bezier SVG path string from point list. */
function smoothPath(pts) {
  if (pts.length < 2) return '';
  let d = `M${fmt(pts[0][0])} ${fmt(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${fmt(c1x)} ${fmt(c1y)} ${fmt(c2x)} ${fmt(c2y)} ${fmt(p2[0])} ${fmt(p2[1])}`;
  }
  return d;
}

function addStroke(parent, d, {
  width = 1.25,
  delay = 0,
  duration = 900,
  cls = 'vine-stroke',
  opacity = 1,
  fill = 'none',
  fillOpacity,
} = {}) {
  const attrs = {
    d,
    fill,
    stroke: 'currentColor',
    'stroke-width': width,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    pathLength: 1,
    class: cls,
  };
  if (opacity < 1) attrs['stroke-opacity'] = opacity;
  if (fillOpacity !== undefined) attrs['fill-opacity'] = fillOpacity;
  const path = el('path', attrs, parent);
  path.style.setProperty('--vine-delay', `${Math.round(delay)}ms`);
  path.style.setProperty('--vine-dur', `${Math.round(duration)}ms`);
  return path;
}

/** Build an organic spiral tendril branching from anchor p along (t, n). */
function buildCurlPath(p, t, n, { len = 24, lift = 12, curlDir = 1, turns = 1.05, steps = 22 }) {
  const pts = [];
  // Smooth arch out, then spiral inward
  const baseAngle = Math.atan2(t[1] * 0.72 + n[1] * 0.69 * curlDir, t[0] * 0.72 + n[0] * 0.69 * curlDir);
  // First 35% flows out gracefully; remaining 65% curls into a delicate spiral
  const pivot = [
    p[0] + t[0] * len * 0.58 + n[0] * lift * curlDir,
    p[1] + t[1] * len * 0.58 + n[1] * lift * curlDir,
  ];
  const r0 = Math.max(4.5, len * 0.34);
  const spiralSign = curlDir * (t[0] * n[1] - t[1] * n[0] >= 0 ? 1 : -1);
  pts.push(p);
  pts.push([
    p[0] + t[0] * len * 0.28 + n[0] * lift * 0.42 * curlDir,
    p[1] + t[1] * len * 0.28 + n[1] * lift * 0.42 * curlDir,
  ]);
  const startAng = Math.atan2(pts[1][1] - pivot[1], pts[1][0] - pivot[0]);
  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    const ang = startAng + spiralSign * u * turns * Math.PI * 1.85;
    const rad = r0 * Math.pow(1 - u * 0.78, 1.15);
    pts.push([
      pivot[0] + Math.cos(ang) * rad,
      pivot[1] + Math.sin(ang) * rad,
    ]);
  }
  return smoothPath(pts);
}

/** Draw a slender hand-drawn botanical leaf (two curved strokes + delicate midrib). */
function addLeaf(parent, p, dir, { len = 16, width = 5.4, delay = 0, duration = 520 }) {
  const dLen = Math.hypot(dir[0], dir[1]) || 1;
  const ux = dir[0] / dLen;
  const uy = dir[1] / dLen;
  const px = -uy;
  const py = ux;

  const tip = [p[0] + ux * len, p[1] + uy * len];
  const c1a = [p[0] + ux * len * 0.32 + px * width, p[1] + uy * len * 0.32 + py * width];
  const c2a = [p[0] + ux * len * 0.76 + px * width * 0.55, p[1] + uy * len * 0.76 + py * width * 0.55];
  const c1b = [p[0] + ux * len * 0.34 - px * width * 0.92, p[1] + uy * len * 0.34 - py * width * 0.92];
  const c2b = [p[0] + ux * len * 0.74 - px * width * 0.48, p[1] + uy * len * 0.74 - py * width * 0.48];
  const mid = [p[0] + ux * len * 0.78, p[1] + uy * len * 0.78];
  const midCtrl = [p[0] + ux * len * 0.42 + px * width * 0.12, p[1] + uy * len * 0.42 + py * width * 0.12];

  const leafG = el('g', { class: 'vine-leaf' }, parent);

  // Subtle gilded leaf wash fading in right after outline
  const washD = `M${fmt(p[0])} ${fmt(p[1])} C${fmt(c1a[0])} ${fmt(c1a[1])} ${fmt(c2a[0])} ${fmt(c2a[1])} ${fmt(tip[0])} ${fmt(tip[1])} C${fmt(c2b[0])} ${fmt(c2b[1])} ${fmt(c1b[0])} ${fmt(c1b[1])} ${fmt(p[0])} ${fmt(p[1])}Z`;
  const wash = el('path', { d: washD, class: 'vine-wash' }, leafG);
  wash.style.setProperty('--vine-delay', `${Math.round(delay + duration * 0.45)}ms`);

  // Upper & lower curved edges
  addStroke(leafG, `M${fmt(p[0])} ${fmt(p[1])} C${fmt(c1a[0])} ${fmt(c1a[1])} ${fmt(c2a[0])} ${fmt(c2a[1])} ${fmt(tip[0])} ${fmt(tip[1])}`, {
    width: 1.0,
    delay,
    duration,
    opacity: 0.9,
  });
  addStroke(leafG, `M${fmt(p[0])} ${fmt(p[1])} C${fmt(c1b[0])} ${fmt(c1b[1])} ${fmt(c2b[0])} ${fmt(c2b[1])} ${fmt(tip[0])} ${fmt(tip[1])}`, {
    width: 0.95,
    delay: delay + 70,
    duration,
    opacity: 0.85,
  });
  // Delicate central vein
  addStroke(leafG, `M${fmt(p[0])} ${fmt(p[1])} Q${fmt(midCtrl[0])} ${fmt(midCtrl[1])} ${fmt(mid[0])} ${fmt(mid[1])}`, {
    width: 0.55,
    delay: delay + 140,
    duration: duration * 0.75,
    opacity: 0.55,
  });
}

/** Draw an airy 5-petal sakura/jasmine blossom echoing Mom's portrait background. */
function addBlossom(parent, center, { radius = 9.5, rot = 0, delay = 0 }) {
  const g = el('g', { class: 'vine-blossom' }, parent);
  g.style.setProperty('--vine-delay', `${Math.round(delay)}ms`);

  for (let i = 0; i < 5; i++) {
    const a = rot + (i * Math.PI * 2) / 5;
    const ux = Math.cos(a);
    const uy = Math.sin(a);
    const px = -uy;
    const py = ux;
    const p0 = [center[0] + ux * 1.4, center[1] + uy * 1.4];
    const tip = [center[0] + ux * radius, center[1] + uy * radius];
    const w = radius * 0.48;
    const c1 = [center[0] + ux * radius * 0.42 + px * w, center[1] + uy * radius * 0.42 + py * w];
    const c2 = [center[0] + ux * radius * 0.88 + px * w * 0.62, center[1] + uy * radius * 0.88 + py * w * 0.62];
    const c3 = [center[0] + ux * radius * 0.88 - px * w * 0.62, center[1] + uy * radius * 0.88 - py * w * 0.62];
    const c4 = [center[0] + ux * radius * 0.42 - px * w, center[1] + uy * radius * 0.42 - py * w];
    const d = `M${fmt(p0[0])} ${fmt(p0[1])} C${fmt(c1[0])} ${fmt(c1[1])} ${fmt(c2[0])} ${fmt(c2[1])} ${fmt(tip[0])} ${fmt(tip[1])} C${fmt(c3[0])} ${fmt(c3[1])} ${fmt(c4[0])} ${fmt(c4[1])} ${fmt(p0[0])} ${fmt(p0[1])}`;
    addStroke(g, d, {
      width: 0.9,
      delay: delay + i * 65,
      duration: 520,
      opacity: 0.92,
      fill: 'var(--vine-petal-fill)',
    });
  }
  const core = el('circle', {
    cx: fmt(center[0]),
    cy: fmt(center[1]),
    r: fmt(Math.max(1.3, radius * 0.16)),
    class: 'vine-dot',
  }, g);
  core.style.setProperty('--vine-delay', `${Math.round(delay + 260)}ms`);
}

function addDot(parent, p, r, delay) {
  const dot = el('circle', {
    cx: fmt(p[0]),
    cy: fmt(p[1]),
    r: fmt(r),
    class: 'vine-dot',
  }, parent);
  dot.style.setProperty('--vine-delay', `${Math.round(delay)}ms`);
}

function buildVineSvg() {
  const svg = el('svg', {
    class: 'memorial-vine-svg',
    viewBox: '0 0 420 500',
    'aria-hidden': 'true',
    focusable: 'false',
  });

  const rimLayer = el('g', { class: 'vine-layer-rim' }, svg);
  const stemLayer = el('g', { class: 'vine-layer-stems' }, svg);
  const detailLayer = el('g', { class: 'vine-layer-details' }, svg);
  const blossomLayer = el('g', { class: 'vine-layer-blossoms' }, svg);

  for (const side of [-1, 1]) {
    // 1. Whisper-thin inner gold hairline hugging the portrait oval
    const rimPts = [];
    for (let i = 0; i <= 48; i++) {
      const th = (i / 48) * Math.PI;
      rimPts.push(ovalPt(th, 2.6, side));
    }
    addStroke(rimLayer, smoothPath(rimPts), {
      width: 0.85,
      delay: 40,
      duration: 1450,
      opacity: 0.62,
    });

    // 2. Main botanical vine stem undulating organically from bottom knot to top crown
    const mainPts = [];
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      const th = -0.04 + u * (Math.PI + 0.08);
      const wave = 3.2 * Math.sin(u * Math.PI * 5);
      const rOff = 8.4 + wave;
      mainPts.push(ovalPt(th, rOff, side));
    }
    addStroke(stemLayer, smoothPath(mainPts), {
      width: 1.5,
      delay: 140,
      duration: 1850,
      opacity: 0.94,
    });

    // 3. Companion delicate interlaced vine weaving counter-phase
    const subPts = [];
    for (let i = 0; i <= 56; i++) {
      const u = i / 56;
      const th = 0.04 + u * (Math.PI - 0.08);
      const wave = -3.4 * Math.sin(u * Math.PI * 5 + 0.35);
      const rOff = 11.4 + wave;
      subPts.push(ovalPt(th, rOff, side));
    }
    addStroke(stemLayer, smoothPath(subPts), {
      width: 0.92,
      delay: 420,
      duration: 1850,
      opacity: 0.76,
    });

    // 4. Delicate Art Nouveau scroll tendrils at bottom, shoulders, mid-side, and top crown
    const curls = [
      { u: 0.07, len: 24, lift: 15, curlDir: 1, turns: 1.0, delay: 460 },
      { u: 0.25, len: 21, lift: 13, curlDir: 1, turns: 0.92, delay: 820 },
      { u: 0.50, len: 19, lift: 11.5, curlDir: 1, turns: 0.88, delay: 1280 },
      { u: 0.75, len: 21, lift: 13, curlDir: 1, turns: 0.92, delay: 1700 },
      { u: 0.93, len: 23, lift: 14.5, curlDir: 1, turns: 1.0, delay: 2020 },
    ];
    for (const c of curls) {
      const th = c.u * Math.PI;
      const rOff = 8.8 + 3.0 * Math.sin(c.u * Math.PI * 5);
      const { p, t, n } = ovalFrame(th, rOff, side);
      const d = buildCurlPath(p, t, n, c);
      addStroke(detailLayer, d, {
        width: 0.95,
        delay: c.delay,
        duration: 780,
        opacity: 0.84,
      });
    }

    // 5. Staggered pairs of slender leaves unfolding as the vine climbs
    const leafNodes = [
      { u: 0.10, out: 1, len: 17, w: 5.2, tilt: 0.52 },
      { u: 0.16, out: -1, len: 13, w: 4.1, tilt: 0.34 },
      { u: 0.21, out: 1, len: 16, w: 4.8, tilt: 0.50 },
      { u: 0.31, out: 1, len: 15.5, w: 4.7, tilt: 0.48 },
      { u: 0.37, out: -1, len: 12.5, w: 3.9, tilt: 0.30 },
      { u: 0.43, out: 1, len: 15, w: 4.5, tilt: 0.46 },
      { u: 0.56, out: 1, len: 15, w: 4.5, tilt: 0.46 },
      { u: 0.62, out: -1, len: 12, w: 3.8, tilt: 0.30 },
      { u: 0.68, out: 1, len: 15.5, w: 4.6, tilt: 0.48 },
      { u: 0.80, out: 1, len: 15, w: 4.5, tilt: 0.50 },
      { u: 0.86, out: -1, len: 12.5, w: 3.9, tilt: 0.34 },
      { u: 0.90, out: 1, len: 14.5, w: 4.4, tilt: 0.46 },
    ];
    for (const lf of leafNodes) {
      const th = lf.u * Math.PI;
      const rOff = 9.0 + 2.8 * Math.sin(lf.u * Math.PI * 5);
      const { p, t, n } = ovalFrame(th, rOff, side);
      const dir = [
        t[0] * (1 - lf.tilt * 0.42) + n[0] * lf.out * lf.tilt,
        t[1] * (1 - lf.tilt * 0.42) + n[1] * lf.out * lf.tilt,
      ];
      addLeaf(detailLayer, p, dir, {
        len: lf.len,
        width: lf.w,
        delay: 260 + lf.u * 1720,
        duration: 540,
      });
    }

    // 6. Shoulder blossoms (lower & upper) and dewdrop gold accents
    const lowerFl = ovalFrame(0.27 * Math.PI, 17, side);
    addBlossom(blossomLayer, lowerFl.p, { radius: 8.6, rot: side * 0.3, delay: 1120 });

    const upperFl = ovalFrame(0.77 * Math.PI, 17, side);
    addBlossom(blossomLayer, upperFl.p, { radius: 8.4, rot: side * -0.25, delay: 1860 });

    // Subtle tiny gold accent dots around curls and mid-side
    const dotAngles = [0.14, 0.35, 0.51, 0.66, 0.85];
    for (const u of dotAngles) {
      const fr = ovalFrame(u * Math.PI, 21.5, side);
      addDot(blossomLayer, fr.p, u === 0.51 ? 1.55 : 1.2, 650 + u * 1650);
    }
  }

  // Top & bottom crown blossoms uniting both symmetrical vine halves
  addBlossom(blossomLayer, [CX, CY + RY + 13.5], { radius: 9.8, rot: -Math.PI / 10, delay: 620 });
  addBlossom(blossomLayer, [CX, CY - RY - 14.0], { radius: 10.6, rot: Math.PI / 10, delay: 2220 });
  // Delicate crown dots flanking the top blossom
  addDot(blossomLayer, [CX - 22, CY - RY - 17], 1.45, 2500);
  addDot(blossomLayer, [CX + 22, CY - RY - 17], 1.45, 2500);
  addDot(blossomLayer, [CX, CY - RY - 29], 1.6, 2640);
  addDot(blossomLayer, [CX - 20, CY + RY + 18], 1.35, 920);
  addDot(blossomLayer, [CX + 20, CY + RY + 18], 1.35, 920);

  return svg;
}

const dialog = document.getElementById('memorial-locations');
const mount = document.getElementById('memorial-vine-mount');

if (dialog && mount) {
  const svg = buildVineSvg();
  mount.replaceChildren(svg);

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let startTimer;

  function triggerDraw() {
    clearTimeout(startTimer);
    svg.classList.remove('is-drawing', 'is-drawn');
    if (reducedMotion.matches) {
      svg.classList.add('is-drawn');
      return;
    }
    // Brief breath after the dialog opens so visitors see the golden vines begin to grow
    startTimer = setTimeout(() => {
      if (!dialog.open) return;
      void svg.getBoundingClientRect();
      svg.classList.add('is-drawing');
    }, 140);
  }

  function resetDraw() {
    clearTimeout(startTimer);
    svg.classList.remove('is-drawing', 'is-drawn');
  }

  const observer = new MutationObserver(() => {
    if (dialog.open) triggerDraw();
    else resetDraw();
  });
  observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  dialog.addEventListener('close', resetDraw);

  if (dialog.open) triggerDraw();

  // Lightweight hook for deterministic verification
  window.__memorialVine = {
    replay: triggerDraw,
    finish: () => {
      clearTimeout(startTimer);
      svg.classList.remove('is-drawing');
      svg.classList.add('is-drawn');
    },
  };
}
