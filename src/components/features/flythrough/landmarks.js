/* ============================================
   LANDMARKS
   ============================================
   One sketch standing on the ground beside each section, like
   a signpost in the margin:

     Hero         a torii gate
     Experience   a Davis bike (the bike town)
     Projects     Nibbit, the rabbit from the Nibbit app
     Photos       a mountain on the horizon

   They stand on the left of the page (the right side belongs
   to the section call-outs and Elsie), except Nibbit, who is
   on the right so he doesn't cover the section index when he
   lights up. All stand upright like
   billboards: scaled by depth and faded like the rest.

   They're still drawings until the mouse is over one; then it
   does one small thing where it stands (a leaf falls from the
   torii, the bike's wheels turn, Nibbit hops, a cloud drifts
   past the mountain) and settles back when the mouse leaves.

   Nibbit is also linked to its row in Projects: while that row
   is hovered or focused, the rabbit turns from pencil to full
   colour with a glow in the accent colour, does a happy double
   jump, then bobs until the row is left, with a dotted leader
   line back to the row.

   The drawn ones are pencilled once into an offscreen canvas
   with seeded jitter (so the lines don't shimmer), in the
   theme's ink colour with a faint coloured-pencil wash, and
   redrawn when the theme changes. Nibbit is a sketch made
   from the app's mascot art.
   ============================================ */

import { legendRect, legendOverlap } from './legend';
import { watchPointer, approach } from './pointer';
import { getLinkedHover } from '../../../utils/flyNav';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rgba = ([r, g, b], a) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;

const RES = 2; // offscreen px per world unit

/* Small seeded RNG so each sketch jitters the same way every time */
const rng = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/* Pencil helpers on an offscreen context whose units are world
   units, x from the centre, y up from the ground. */
const pencil = (ctx, ink, seed) => {
  const r = rng(seed);
  const j = (amt) => (r() - 0.5) * 2 * amt;

  const stroke = (pts, { w = 1.3, a = 0.8, jit = 1.1, passes = 2, closed = false } = {}) => {
    for (let k = 0; k < passes; k++) {
      ctx.beginPath();
      pts.forEach(([x, y], i) => {
        // ends overshoot a touch on the first pass, like a quick pencil line
        const over = k === 0 && !closed && (i === 0 || i === pts.length - 1) ? 1.5 : 0;
        const ox = i === 0 ? -over : i === pts.length - 1 ? over : 0;
        if (i === 0) ctx.moveTo(x + j(jit) + ox, y + j(jit));
        else ctx.lineTo(x + j(jit) + ox, y + j(jit));
      });
      if (closed) ctx.closePath();
      ctx.lineWidth = (k === 0 ? w : w * 0.6);
      ctx.strokeStyle = rgba(ink, k === 0 ? a : a * 0.45);
      ctx.stroke();
    }
  };

  const line = (x0, y0, x1, y1, o) => stroke([[x0, y0], [x1, y1]], o);

  const curve = (fn, n, o) => {
    const pts = [];
    for (let i = 0; i <= n; i++) pts.push(fn(i / n));
    stroke(pts, o);
  };

  /* parallel hatching clipped to a polygon */
  const hatch = (poly, { gap = 5, angle = -0.9, a = 0.28, w = 0.8 } = {}) => {
    ctx.save();
    ctx.beginPath();
    poly.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.clip();
    const xs = poly.map((p) => p[0]);
    const ys = poly.map((p) => p[1]);
    const x0 = Math.min(...xs) - 200;
    const x1 = Math.max(...xs) + 200;
    const y0 = Math.min(...ys);
    const y1 = Math.max(...ys);
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    ctx.lineWidth = w;
    ctx.strokeStyle = rgba(ink, a);
    for (let x = x0; x < x1; x += gap) {
      const len = (y1 - y0 + 400);
      ctx.beginPath();
      ctx.moveTo(x + j(1), y0 - 200);
      ctx.lineTo(x + dx * len + j(1), y0 - 200 + Math.abs(dy) * len);
      ctx.stroke();
    }
    ctx.restore();
  };

  const wash = (poly, col, a) => {
    ctx.beginPath();
    poly.forEach(([x, y], i) => (i ? ctx.lineTo(x + j(0.8), y + j(0.8)) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = rgba(col, a);
    ctx.fill();
  };

  return { stroke, line, curve, hatch, wash, j };
};

/* ---- The drawings ------------------------------------- */

const VERMILION = [205, 74, 48];
const AGGIE_GOLD = [218, 170, 0];
const SNOW = [250, 247, 240];
const STONE = [140, 132, 120];

const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

/* Torii: two pillars, a curved top beam with upswept ends, a
   tie beam, the central strut, and stone feet. */
const torii = {
  w: 330,
  h: 270,
  draw(ctx, ink) {
    const P = pencil(ctx, ink, 11);
    const pill = (cx) => [[cx - 10, 0], [cx + 10, 0], [cx + 8, 222], [cx - 8, 222]];
    // colour wash first, pencil on top
    [pill(-96), pill(96)].forEach((p) => P.wash(p, VERMILION, 0.42));
    const kasagi = [];
    for (let i = 0; i <= 20; i++) {
      const u = i / 20 - 0.5;
      kasagi.push([u * 330, 246 + 14 * (2 * u) ** 4]);
    }
    const kasagiLow = kasagi.map(([x, y]) => [x * 0.96, y - 14]).reverse();
    P.wash([...kasagi, ...kasagiLow], VERMILION, 0.5);
    P.wash(rect(-128, 168, 128, 182), VERMILION, 0.42);
    P.wash(rect(-140, 222, 140, 232), VERMILION, 0.35);

    // pillars
    [-96, 96].forEach((cx) => {
      P.stroke([[cx - 10, 0], [cx - 8, 222]]);
      P.stroke([[cx + 10, 0], [cx + 8, 222]]);
      P.hatch(pill(cx).map(([x, y]) => [x + (cx < 0 ? 0 : 6), y]), { gap: 4.5, a: 0.22 });
      // stone foot
      P.stroke(rect(cx - 15, 0, cx + 15, 16), { closed: true, w: 1.1, a: 0.6 });
      P.hatch(rect(cx - 15, 0, cx + 15, 16), { gap: 3.5, angle: -0.5, a: 0.18 });
    });
    // kasagi (top beam) with upswept ends, and the shimaki beneath
    P.stroke(kasagi, { w: 1.5, a: 0.85 });
    P.stroke(kasagiLow.slice().reverse(), { w: 1.2 });
    P.line(-165, 260, -158, 233, { w: 1.1 });
    P.line(165, 260, 158, 233, { w: 1.1 });
    P.stroke(rect(-140, 222, 140, 232), { closed: true, w: 1, a: 0.6 });
    // nuki (tie beam) running through the pillars
    P.stroke(rect(-128, 168, 128, 182), { closed: true, w: 1.2 });
    P.hatch(rect(-128, 168, 128, 176), { gap: 4, a: 0.2 });
    // gakuzuka (central strut) and its little tablet
    P.stroke(rect(-7, 182, 7, 222), { closed: true, w: 1, a: 0.65 });
    P.stroke(rect(-11, 192, 11, 214), { closed: true, w: 0.9, a: 0.55 });
    // a few ground strokes
    P.line(-150, 0, -40, 0, { w: 0.8, a: 0.35, jit: 2 });
    P.line(40, 0, 160, 0, { w: 0.8, a: 0.35, jit: 2 });
  },
};

/* An upright city bike with a front basket, Davis style */
const bike = {
  w: 260,
  h: 170,
  draw(ctx, ink) {
    const P = pencil(ctx, ink, 23);
    const R = 46;
    const rear = [-80, R];
    const front = [86, R];
    const wheel = ([cx, cy], seed) => {
      P.curve((u) => [cx + Math.cos(u * Math.PI * 2 + seed) * R, cy + Math.sin(u * Math.PI * 2 + seed) * R], 40, { w: 1.4, a: 0.8 });
      P.curve((u) => [cx + Math.cos(u * Math.PI * 2) * (R - 4), cy + Math.sin(u * Math.PI * 2) * (R - 4)], 40, { w: 0.8, a: 0.35, passes: 1 });
      // spokes and hub are a separate sprite so the wheels can turn
    };
    const crank = [-4, R - 2];
    const seat = [-36, 128];
    const head = [62, 120];
    // frame tinted in a faint Aggie gold
    const tube = (a, b, w = 2.2) => {
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.lineWidth = w * 2.2;
      ctx.strokeStyle = rgba(AGGIE_GOLD, 0.32);
      ctx.stroke();
      P.line(a[0], a[1], b[0], b[1], { w: 1.3, a: 0.8 });
    };
    wheel(rear, 0.2);
    wheel(front, 1.3);
    tube(rear, crank);
    tube(rear, [-40, 118]);
    tube(crank, [-40, 118]);
    tube(crank, [58, 104]);           // step-through down tube
    tube([58, 104], head);
    tube(head, front);                // fork
    // seat post and saddle
    P.line(-40, 118, seat[0], seat[1] + 4, { w: 1.2 });
    P.stroke([[-56, 134], [-22, 134], [-16, 131], [-30, 128], [-54, 129], [-56, 134]], { w: 1.2 });
    // swept-back handlebar
    P.stroke([[head[0], head[1]], [64, 140], [48, 146], [34, 144]], { w: 1.3 });
    // chainring, pedal and chain
    P.curve((u) => [crank[0] + Math.cos(u * Math.PI * 2) * 11, crank[1] + Math.sin(u * Math.PI * 2) * 11], 18, { w: 1, a: 0.7 });
    P.line(crank[0], crank[1], crank[0] + 10, crank[1] - 16, { w: 1.1 });
    P.line(crank[0] + 4, crank[1] - 16, crank[0] + 18, crank[1] - 16, { w: 1.4 });
    P.line(rear[0], rear[1] + 4, crank[0], crank[1] + 10, { w: 0.6, a: 0.45, passes: 1 });
    P.line(rear[0], rear[1] - 4, crank[0], crank[1] - 10, { w: 0.6, a: 0.45, passes: 1 });
    // fenders
    P.curve((u) => [rear[0] + Math.cos(Math.PI * (0.15 + u * 0.75)) * (R + 5), rear[1] + Math.sin(Math.PI * (0.15 + u * 0.75)) * (R + 5)], 16, { w: 1, a: 0.6 });
    P.curve((u) => [front[0] + Math.cos(Math.PI * (0.1 + u * 0.75)) * (R + 5), front[1] + Math.sin(Math.PI * (0.1 + u * 0.75)) * (R + 5)], 16, { w: 1, a: 0.6 });
    // wicker basket on the front
    const bk = [[70, 124], [112, 124], [108, 150], [74, 150]];
    P.wash(bk, [196, 160, 110], 0.3);
    P.stroke(bk, { closed: true, w: 1.2 });
    P.hatch(bk, { gap: 4, angle: -0.8, a: 0.25 });
    P.hatch(bk, { gap: 4, angle: 0.8, a: 0.18 });
    // kickstand and the ground
    P.line(crank[0] - 10, crank[1] - 4, crank[0] - 22, 0, { w: 1 });
    P.line(-140, 0, 150, 0, { w: 0.8, a: 0.3, jit: 2 });
  },
};

const WHEEL_R = 46;
const WHEELS = [[-80, WHEEL_R], [86, WHEEL_R]];

/* Spokes and hub of one bike wheel, centred on (0, WHEEL_R) */
const spokes = {
  w: WHEEL_R * 2,
  h: WHEEL_R * 2,
  draw(ctx, ink) {
    const P = pencil(ctx, ink, 29);
    const R = WHEEL_R;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      P.line(0, R, Math.cos(a) * (R - 4), R + Math.sin(a) * (R - 4), { w: 0.5, a: 0.3, passes: 1, jit: 0.4 });
    }
    P.curve((u) => [Math.cos(u * Math.PI * 2) * 5, R + Math.sin(u * Math.PI * 2) * 5], 12, { w: 1, a: 0.7, passes: 1 });
  },
};

/* A small pencilled cloud for the mountain */
const cloud = {
  w: 170,
  h: 60,
  draw(ctx, ink) {
    const P = pencil(ctx, ink, 53);
    const puffs = [[-50, 18, 24], [-18, 30, 30], [22, 28, 26], [54, 16, 20]];
    ctx.beginPath();
    puffs.forEach(([x, y, r]) => {
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    });
    ctx.fillStyle = rgba(SNOW, 0.75);
    ctx.fill();
    puffs.forEach(([x, y, r], i) =>
      P.curve((u) => [x + Math.cos(Math.PI * (0.05 + u * 0.95)) * r, y + Math.sin(Math.PI * (0.05 + u * 0.95)) * r], 14, { w: 1, a: 0.55, jit: 0.8, passes: i % 2 ? 1 : 2 })
    );
    P.line(-74, 4, 74, 4, { w: 0.9, a: 0.45, jit: 1 });
  },
};

/* A mountain on the horizon: ridge, snowcap, hatched shadow side */
const mountain = {
  w: 760,
  h: 380,
  draw(ctx, ink) {
    const P = pencil(ctx, ink, 37);
    const r = rng(91);
    const ridge = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const x = (u - 0.5) * 760;
      // a gentle volcano-ish profile with a rougher right shoulder
      const base = Math.max(0, 1 - Math.abs(x) / 380);
      let y = 360 * base ** 1.55;
      if (Math.abs(x) < 30) y = 352 + (r() - 0.5) * 6;
      y += (r() - 0.5) * 10 * base;
      ridge.push([x, Math.max(0, y)]);
    }
    const peakI = 20;
    const snow = [];
    for (let i = 13; i <= 27; i++) snow.push(ridge[i]);
    const snowLine = [];
    for (let i = 27; i >= 13; i--) {
      const [x, y] = ridge[i];
      snowLine.push([x, y - 26 - (i % 2 ? 14 : 0) - (r() * 10)]);
    }
    P.wash([...snow, ...snowLine], SNOW, 0.55);
    // shadow side (right), hatched; light side left plain
    const shadow = [ridge[peakI], ...ridge.slice(peakI + 1), [380, 0], [40, 0]];
    P.wash(shadow, STONE, 0.18);
    P.hatch(shadow, { gap: 6, angle: -1.05, a: 0.24 });
    P.stroke(ridge, { w: 1.5, a: 0.85, jit: 1.6 });
    P.stroke(snowLine, { w: 0.9, a: 0.5, jit: 1.2 });
    // a couple of gullies down the face
    [[6, 300, 60, 120], [-20, 290, -90, 110], [40, 250, 140, 60]].forEach(([x0, y0, x1, y1]) =>
      P.curve((u) => [x0 + (x1 - x0) * u + Math.sin(u * 5) * 6, y0 + (y1 - y0) * u], 10, { w: 0.7, a: 0.35, passes: 1 })
    );
    // foothills in front
    P.curve((u) => [(u - 0.5) * 820, 30 + 34 * Math.sin(u * Math.PI) * (0.6 + 0.4 * Math.sin(u * 9))], 30, { w: 1, a: 0.5, jit: 1.5 });
    P.line(-400, 0, 400, 0, { w: 0.8, a: 0.3, jit: 2 });
  },
};

/* Nibbit: a sketch made from the app's mascot */
const NIBBIT_SRC = '/images/landmarks/nibbit.webp';
const NIBBIT_COLOR_SRC = '/images/landmarks/nibbit-color.webp'; // same frame, full colour
const NIBBIT_ASPECT = 402 / 580;

/* Which landmark goes with which section, and where it stands
   (dx: distance out from the page edge; dy: from the section top;
   side: -1 left of the page (default), 1 right of it) */
const PLAN = [
  { id: 'animation', art: torii, dx: 300, dy: 340, scale: 1, play: 'leaf' },
  { id: 'experience', art: bike, dx: 260, dy: 1100, scale: 1.2, play: 'wheels' },
  // on the right, clear of the section index and below the "Projects" call-out
  { id: 'myprojects', image: true, side: 1, dx: 300, dy: 300, h: 190, play: 'hop', link: 'nibbit' },
  { id: 'photos', art: mountain, dx: 900, dy: 200, scale: 1.1, play: 'cloud' },
];

const render = (art, ink) => {
  const c = document.createElement('canvas');
  const pad = 20;
  c.width = (art.w + pad * 2) * RES;
  c.height = (art.h + pad * 2) * RES;
  const g = c.getContext('2d');
  // world units, x from centre, y up from the ground
  g.setTransform(RES, 0, 0, -RES, (art.w / 2 + pad) * RES, (art.h + pad) * RES);
  g.lineJoin = 'round';
  g.lineCap = 'round';
  art.draw(g, ink);
  return { canvas: c, pad };
};

export const createLandmarks = () => {
  // e: how awake (0..1); clock: animation time, which only runs while awake
  // v: how lit up by its linked page row (0..1); jt: time since the row was entered
  const plan = PLAN.map((pl) => ({ ...pl, e: 0, clock: 0, v: 0, jt: 0, linked: false, linkEl: null }));
  const nibbit = new Image();
  nibbit.src = NIBBIT_SRC;
  const nibbitColor = new Image();
  nibbitColor.src = NIBBIT_COLOR_SRC;
  let cacheKey = '';
  const sprites = new Map();
  let pointer = { x: -1e5, y: -1e5, on: false };
  let last = 0;

  const listen = (target = window) => {
    const w = watchPointer(target);
    pointer = w.p;
    return w.stop;
  };

  const spriteFor = (art, ink) => {
    const key = ink.join(',');
    if (key !== cacheKey) {
      sprites.clear();
      cacheKey = key;
    }
    if (!sprites.has(art)) sprites.set(art, render(art, ink));
    return sprites.get(art);
  };

  /* Draw a pencilled sprite so its local point (px, py) (x from
     centre, y up) lands on screen (sx, sy), turned by `rot`. */
  const blit = (ctx, art, ink, sx, sy, scale, px = 0, py = 0, rot = 0) => {
    const sp = spriteFor(art, ink);
    const { pad } = sp;
    ctx.save();
    ctx.translate(sx, sy);
    if (rot) ctx.rotate(rot);
    ctx.drawImage(
      sp.canvas,
      (-(art.w / 2 + pad) - px) * scale,
      (-(art.h + pad) + py) * scale,
      (art.w + pad * 2) * scale,
      (art.h + pad * 2) * scale
    );
    ctx.restore();
  };

  /* A leaf drifting down from the torii's top beam */
  const drawLeaf = (ctx, pl, foot, S, a) => {
    for (let n = 0; n < 2; n++) {
      const u = (pl.clock * 0.28 + n * 0.5) % 1;   // 0 at the beam, 1 on the ground
      const lx = (n ? -60 : 70) + Math.sin(u * 9 + n) * 22 + u * 30;
      const ly = 236 * (1 - u);
      const fadeIn = Math.min(1, u * 8, (1 - u) * 6);
      const x = foot.x + lx * S;
      const y = foot.y - ly * S;
      ctx.save();
      ctx.globalAlpha = a * fadeIn * pl.e;
      ctx.translate(x, y);
      ctx.rotate(Math.sin(u * 12 + n) * 1.2);
      ctx.beginPath();
      ctx.ellipse(0, 0, 6 * S, 2.6 * S, 0, 0, Math.PI * 2);
      ctx.fillStyle = rgba(VERMILION, 0.55);
      ctx.fill();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = rgba(pl.ink, 0.6);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-6 * S, 0);
      ctx.lineTo(6 * S, 0);
      ctx.stroke();
      ctx.restore();
    }
  };

  const draw = (ctx, env, time) => {
    const { project, half, marks, ink, t, fade, vh } = env;
    const dt = last && time ? Math.min(0.05, (time - last) / 1000) : 0;
    last = time;
    if (t < 0.3) return;
    const appear = clamp((t - 0.3) / 0.4, 0, 1);

    const items = plan.map((pl) => {
      const m = marks.find((k) => k.id === pl.id);
      if (!m) return null;
      const x = (pl.side || -1) * (half + pl.dx);
      const y = m.top + pl.dy;
      const foot = project(x, y, 0);
      // near or behind the camera the billboard would blow up to screen size
      if (!foot || foot.f > 1.25 || foot.y > vh + 40) return null;
      return { pl, foot };
    })
      .filter(Boolean)
      .sort((a, b) => a.foot.f - b.foot.f); // far ones first

    // anything not drawn this frame goes back to rest
    plan.forEach((pl) => {
      if (!items.some((it) => it.pl === pl)) pl.e = 0;
    });

    const legend = legendRect();
    items.forEach(({ pl, foot }) => {
      const k = foot.f;
      // gone once its foot drops off the bottom of the screen (it'd be huge)
      let a = fade(foot) * appear * clamp((k - 0.14) * 3, 0, 1) * clamp((vh + 20 - foot.y) / 140, 0, 1);
      if (a <= 0.02) {
        pl.e = 0;
        return;
      }

      // on-screen size of the drawing itself (without the sprite's padding)
      const S = k * (pl.scale || 1);
      const w = pl.image ? pl.h * NIBBIT_ASPECT * k : pl.art.w * S;
      const h = pl.image ? pl.h * k : pl.art.h * S;
      const x0 = foot.x - w / 2;
      const y0 = foot.y - h;

      // hover: the cursor over its bounds wakes it; the animation
      // clock only runs while it's awake, so at rest nothing moves
      const over = pointer.on && pointer.x > x0 && pointer.x < x0 + w && pointer.y > y0 && pointer.y < foot.y;
      pl.e = approach(pl.e, over && a > 0.2 ? 1 : 0, over ? 4 : 1.2, dt);
      pl.clock = pl.e > 0 ? pl.clock + dt * pl.e : 0;
      pl.ink = ink;

      // linked to a row on the page being hovered?
      if (pl.link) {
        const lh = getLinkedHover();
        const on = lh.id === pl.link;
        if (on && !pl.linked) pl.jt = 0;
        if (on) pl.linkEl = lh.el;
        pl.linked = on;
        pl.jt += dt;
        pl.v = approach(pl.v, on ? 1 : 0, on ? 5 : 1.6, dt);
      }

      // dim while it passes under the section index (unless lit up)
      a *= 1 - 0.8 * (1 - pl.v) * Math.min(1, 3 * legendOverlap(legend, x0, y0, x0 + w, foot.y));

      // Nibbit's hop: up and down, with a little squash on landing
      const hop = pl.play === 'hop' ? Math.abs(Math.sin(pl.clock * Math.PI * 1.7)) * pl.e : 0;

      // soft shadow at its foot (shrinks while Nibbit is in the air)
      ctx.save();
      ctx.globalAlpha = a * 0.14 * (1 - hop * 0.5);
      ctx.fillStyle = rgba(ink, 1);
      ctx.beginPath();
      ctx.ellipse(foot.x, foot.y, w * 0.42 * (1 - hop * 0.25), 7 * k, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = a;
      if (pl.image) {
        if (nibbit.complete && nibbit.naturalWidth) {
          // linked: a happy double jump, then a gentle bob
          let jump = 0;
          if (pl.v > 0) {
            const u = pl.jt;
            if (pl.linked && u < 0.55) jump = Math.sin((u / 0.55) * Math.PI) * 48;
            else if (pl.linked && u < 0.95) jump = Math.sin(((u - 0.55) / 0.4) * Math.PI) * 22;
            else jump = ((1 - Math.cos((u - 0.95) * 3.4)) / 2) * 7 * pl.v;
          }
          const lift = Math.max(hop * 26, jump) * k;
          const squash = pl.e > 0 ? 1 - 0.07 * pl.e * (1 - hop) ** 6 : 1;
          const hh = h * squash;
          const ww = w * (2 - squash);
          const nx = foot.x - ww / 2;
          const ny = foot.y - lift - hh;
          if (pl.v < 0.99) {
            ctx.globalAlpha = a * (1 - pl.v);
            ctx.drawImage(nibbit, nx, ny, ww, hh);
          }
          if (pl.v > 0.01 && nibbitColor.complete && nibbitColor.naturalWidth) {
            // full colour with a glow in the accent colour round its outline
            ctx.globalAlpha = a * pl.v;
            ctx.shadowColor = rgba(env.accent, 0.95);
            ctx.shadowBlur = 18 * pl.v;
            ctx.drawImage(nibbitColor, nx, ny, ww, hh);
            ctx.shadowBlur = 8 * pl.v;
            ctx.drawImage(nibbitColor, nx, ny, ww, hh);
            ctx.shadowBlur = 0;
          }
          pl.head = { x: foot.x + ww * 0.18, y: ny + hh * 0.45 };
        }
      } else {
        blit(ctx, pl.art, ink, foot.x, foot.y, S);
        if (pl.play === 'wheels') {
          // the wheels' spokes, turning only while hovered
          WHEELS.forEach(([wx, wy]) =>
            blit(ctx, spokes, ink, foot.x + wx * S, foot.y - wy * S, S, 0, WHEEL_R, pl.clock * 5)
          );
        }
      }
      ctx.restore();

      // dotted leader line from the linked row's edge to the rabbit
      if (pl.v > 0.02 && pl.linkEl && pl.head && pl.linkEl.isConnected) {
        const r = pl.linkEl.getBoundingClientRect();
        const sx = (pl.side || -1) > 0 ? r.right : r.left;
        const sy = r.top + r.height / 2;
        ctx.save();
        ctx.globalAlpha = Math.min(1, a * 1.4) * pl.v;
        ctx.strokeStyle = rgba(env.accent, 0.8);
        ctx.fillStyle = rgba(env.accent, 0.9);
        ctx.lineWidth = 1.2;
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(pl.head.x, pl.head.y);
        ctx.stroke();
        ctx.setLineDash([]);
        [[sx, sy], [pl.head.x, pl.head.y]].forEach(([x, y]) => {
          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      if (pl.e > 0.01) {
        if (pl.play === 'leaf') drawLeaf(ctx, pl, foot, S, a);
        if (pl.play === 'cloud') {
          // a cloud drifting past the peak, left to right
          const u = (pl.clock * 0.09) % 1;
          const cx = -460 + u * 920;
          const edge = Math.min(1, u * 5, (1 - u) * 5);
          ctx.save();
          ctx.globalAlpha = a * pl.e * edge;
          blit(ctx, cloud, ink, foot.x + cx * S, foot.y - 290 * S, S);
          ctx.restore();
        }
      }
    });
  };

  return { draw, listen };
};
