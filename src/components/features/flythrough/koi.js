/* ============================================
   KOI
   ============================================
   Little pixel koi in the style of the fish in uotani (the
   fishing game in Projects), swimming flat on the ground grid
   to the left of the page, as if the world were a pond floor
   seen from above.

   - Beside the Projects section they rest in a pencilled pond;
     elsewhere a few small schools rest in the margin, turning
     up again ahead of the camera once it has flown past them.
   - They float still (just a slow breath of the tail) until
     the mouse comes over them. Then they wake: swim, circle
     and dart away from the cursor, and a few seconds after it
     leaves they slow down and go still again.
     (Mouse/pen only: touch is ignored.)

   Each fish is a small grid of square "pixels" laid out in its
   own frame (u along the body, v across it). To draw, the
   fish's frame is projected onto the screen as an affine
   transform at its position, so the pixels lie flat on the
   tilted ground.
   ============================================ */

import { legendRect, legendFade } from './legend';
import { watchPointer, approach } from './pointer';
import { getLinkedHover } from '../../../utils/flyNav';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => lerp(a, b, Math.random());
const TAU = Math.PI * 2;
const rgba = ([r, g, b], a) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/* Colours straight from uotani's fish sprites */
const VARIETIES = [
  { body: hex('#e8772f'), belly: hex('#f4ece2'), fin: hex('#b9531f') }, // nishikigoi
  { body: hex('#d8452f'), belly: hex('#f4e0d2'), fin: hex('#a3331f') }, // Inari's vermilion carp
  { body: hex('#e7b53c'), belly: hex('#f6e6a6'), fin: hex('#b78a1f') }, // golden carp
  { body: hex('#f4ece2'), belly: hex('#f4ece2'), fin: hex('#b9531f'), spots: hex('#e8772f') }, // kohaku
];
const EYE = hex('#1b2530');

/* Top-down body: half-width (in cells) of each column, head first */
const PROFILE = [1, 1.5, 2, 2, 2, 2, 1.5, 1.5, 1, 1, 0.5, 0.5];
const LEN = PROFILE.length;

const shade = (col, k) => col.map((v) => v * k);

/* Build the static cell pattern for one fish: a base colour with
   two or three blotches (like uotani's spotted koi), and a
   slightly darker rim so the body reads as one shape. */
const buildPattern = (variety) => {
  const base = variety.spots ? variety.belly : variety.body;
  const blot = variety.spots || variety.belly;
  const blots = Array.from({ length: variety.spots ? 3 : 2 }, () => ({
    c: rand(1.5, LEN - 3),
    v: rand(-1.2, 0.6),
    r: rand(1, 1.8),
  }));
  const cells = [];
  PROFILE.forEach((hw, c) => {
    const n = Math.round(hw * 2);
    for (let r = 0; r < n; r++) {
      const v = r - n / 2;            // cells across, centred
      const inBlot = c > 0 && blots.some((b) => Math.hypot(c - b.c, v - b.v) < b.r);
      let col = inBlot ? blot : base;
      if ((r === 0 || r === n - 1) && n > 2) col = shade(col, 0.9);
      cells.push({ c, v, col });
    }
  });
  return cells;
};

const makeFish = (x, y, opts = {}) => {
  const variety = VARIETIES[opts.variety ?? Math.floor(Math.random() * VARIETIES.length)];
  return {
    x,
    y,
    ang: rand(0, TAU),
    speed: opts.speed ?? rand(24, 38),
    cell: opts.cell ?? rand(4.6, 5.6),
    phase: rand(0, TAU),
    fear: 0,
    e: 0,             // how awake: 0 still, 1 swimming
    fleeX: 0,
    fleeY: 0,
    variety,
    cells: buildPattern(variety),
    // pond orbit
    orbit: rand(0.35, 0.92),
    orbitAt: rand(0, TAU),
    orbitRate: rand(0.16, 0.26) * (Math.random() < 0.8 ? 1 : -1),
    // school offset
    ox: rand(-50, 50),
    oy: rand(-50, 50),
  };
};

/* Screen -> plane-local direction at a ground point, using the
   projection's local Jacobian (so this needs no camera maths). */
const groundJacobian = (project, x, y) => {
  const p = project(x, y, 0);
  const px = project(x + 1, y, 0);
  const py = project(x, y + 1, 0);
  if (!p || !px || !py) return null;
  return { p, ax: px.x - p.x, ay: px.y - p.y, bx: py.x - p.x, by: py.y - p.y };
};

/* Roaming schools outside the pond. 0 = only the pond beside
   Projects (uotani) has fish. */
const ROAMING_SCHOOLS = 0;

export const createKoi = () => {
  let pointer = { x: -1e5, y: -1e5, on: false };
  let pond = [];          // fish living in the Projects pond
  let schools = [];       // [{ lx, ly, heading, fish: [] }]
  let last = 0;

  const listen = (target = window) => {
    const w = watchPointer(target);
    pointer = w.p;
    return w.stop;
  };
  const pondWake = { e: 0, linger: 0 };
  // hovering the uotani row on the page lights the pond up
  const pondLink = { lit: 0, el: null };
  let pondAt0 = null;   // where the pond was last frame

  /* Hovered: wake up. After the cursor leaves, keep swimming a
     few seconds, then ease to a stop. */
  const wake = (g, hovered, dt) => {
    if (hovered) g.linger = 3;
    else g.linger = Math.max(0, g.linger - dt);
    g.e = approach(g.e, g.linger > 0 ? 1 : 0, g.linger > 0 ? 3 : 0.5, dt);
  };

  /* Is the cursor over this projected ground polygon? */
  const inside = (pts, x, y) => {
    let hit = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const a = pts[i];
      const b = pts[j];
      if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) hit = !hit;
    }
    return hit;
  };

  const overPond = (p, env) => {
    if (!pointer.on) return false;
    const pts = [];
    for (let i = 0; i < 20; i++) {
      const th = (i / 20) * TAU;
      const q = env.project(p.x + Math.cos(th) * p.rx * 1.25, p.y + Math.sin(th) * p.ry * 1.25, 0);
      if (!q) return false;
      pts.push(q);
    }
    return inside(pts, pointer.x, pointer.y);
  };

  const overSchool = (sc, env) => {
    if (!pointer.on) return false;
    return sc.fish.some((f) => {
      const q = env.project(f.x, f.y, 0);
      return q && Math.hypot(q.x - pointer.x, q.y - pointer.y) < 40 + 70 * q.f;
    });
  };

  /* Where the pond sits: left of the page beside Projects */
  const pondAt = (env) => {
    const m = env.marks.find((k) => k.id === 'myprojects');
    if (!m) return null;
    // low and out on the left, clear of the section index when it lights up
    return { x: -(env.half + 210), y: m.top + 540, rx: 200, ry: 150 };
  };

  const spawnSchool = (env, y, p) => {
    // keep schools away from the pond, which has its own fish
    if (p && Math.abs(y - p.y) < 900) y = p.y + (y < p.y ? -900 : 900);
    const lx = -(env.half + rand(160, 620));
    const fish = [];
    const n = Math.random() < 0.5 ? 2 : 3;
    const variety = Math.floor(Math.random() * VARIETIES.length);
    for (let i = 0; i < n; i++) {
      fish.push(makeFish(lx + rand(-40, 40), y + rand(-40, 40), {
        variety: i === 0 ? variety : undefined,
        cell: rand(5.4, 6.4),
      }));
    }
    return { lx, ly: y, heading: rand(0, TAU), turn: rand(-0.25, 0.25), fish, e: 0, linger: 0 };
  };

  /* Steer one fish toward (tx, ty), or away from the mouse */
  const swim = (f, tx, ty, dt, env, e) => {
    f.e = e;
    // the mouse: flee in plane space when it's close on screen
    if (pointer.on && e > 0.05) {
      const J = groundJacobian(env.project, f.x, f.y);
      if (J) {
        const dx = J.p.x - pointer.x;
        const dy = J.p.y - pointer.y;
        const d = Math.hypot(dx, dy);
        const R = 70 + 70 * J.p.f;
        if (d < R) {
          // invert the 2x2 Jacobian to turn the screen push into a plane push
          const det = J.ax * J.by - J.bx * J.ay;
          if (Math.abs(det) > 1e-6) {
            let wx = (J.by * dx - J.bx * dy) / det;
            let wy = (-J.ay * dx + J.ax * dy) / det;
            const wl = Math.hypot(wx, wy) || 1;
            wx /= wl;
            wy /= wl;
            f.fleeX = wx;
            f.fleeY = wy;
            f.fear = Math.max(f.fear, 1 - d / R + 0.5);
          }
        }
      }
    }
    f.fear = Math.max(0, f.fear - dt * 0.7);

    let want;
    if (f.fear > 0.05) {
      want = Math.atan2(f.fleeY, f.fleeX);
    } else {
      want = Math.atan2(ty - f.y, tx - f.x);
    }
    let da = want - f.ang;
    da = Math.atan2(Math.sin(da), Math.cos(da));
    const turn = (f.fear > 0.05 ? 7 : 1.8) * dt * e;
    f.ang += clamp(da, -turn, turn);

    const dist = Math.hypot(tx - f.x, ty - f.y);
    const cruise = f.speed * clamp(dist / 60, 0.35, 1.6);
    const v = (cruise + f.fear * 260) * e;
    f.x += Math.cos(f.ang) * v * dt;
    f.y += Math.sin(f.ang) * v * dt;
    // still: only a slow breath of the tail
    f.phase += dt * (0.7 + (3.3 + v * 0.06) * e);
  };

  /* Keep fish in a group from piling on top of each other */
  const separate = (fish, dt, e) => {
    if (e <= 0) return;
    for (let i = 0; i < fish.length; i++) {
      for (let j = i + 1; j < fish.length; j++) {
        const a = fish[i];
        const b = fish[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        if (d > 0 && d < 46) {
          const k = ((46 - d) / 46) * 40 * dt * e;
          a.x -= (dx / d) * k;
          a.y -= (dy / d) * k;
          b.x += (dx / d) * k;
          b.y += (dy / d) * k;
        }
      }
    }
  };

  const update = (dt, env) => {
    const { s, half } = env;
    const p = pondAt(env);

    if (p && !pond.length) {
      // resting spread round the pond, not on top of each other
      pond = Array.from({ length: 7 }, (_, i) => {
        const th = (i / 7) * TAU + rand(-0.3, 0.3);
        const r = i % 2 ? rand(0.6, 0.85) : rand(0.25, 0.5);
        const f = makeFish(p.x + Math.cos(th) * p.rx * r, p.y + Math.sin(th) * p.ry * r, {
          variety: i % VARIETIES.length,
          cell: rand(5.6, 6.6),
          speed: rand(30, 42),
        });
        f.orbitAt = th;
        f.orbit = r + 0.15;
        return f;
      });
    }
    if (p) {
      // the pond moves when the layout settles or the window resizes:
      // carry its fish along with it
      if (pondAt0 && (pondAt0.x !== p.x || pondAt0.y !== p.y)) {
        pond.forEach((f) => {
          f.x += p.x - pondAt0.x;
          f.y += p.y - pondAt0.y;
        });
      }
      pondAt0 = p;
      const lh = getLinkedHover();
      const linked = lh.id === 'uotani';
      if (linked) pondLink.el = lh.el;
      pondLink.lit = approach(pondLink.lit, linked ? 1 : 0, linked ? 5 : 1.6, dt);
      wake(pondWake, overPond(p, env) || linked, dt);
      const e = pondWake.e;
      pond.forEach((f) => {
        f.orbitAt += f.orbitRate * dt * e;
        const wob = 1 + 0.12 * Math.sin(f.orbitAt * 2.3 + f.phase * 0.05);
        const tx = p.x + Math.cos(f.orbitAt) * p.rx * f.orbit * wob;
        const ty = p.y + Math.sin(f.orbitAt) * p.ry * f.orbit * wob;
        swim(f, tx, ty, dt, env, e);
        // never leave the pond for long
        const ex = (f.x - p.x) / p.rx;
        const ey = (f.y - p.y) / p.ry;
        const r = Math.hypot(ex, ey);
        const lim = 1.15 + f.fear * 0.4;
        if (r > lim) {
          f.x = p.x + (ex / r) * lim * p.rx;
          f.y = p.y + (ey / r) * lim * p.ry;
        }
      });
      separate(pond, dt, e);
    }

    // small schools roaming the margin ahead of the camera (off for
    // now: only the uotani pond has fish)
    while (schools.length < ROAMING_SCHOOLS) schools.push(spawnSchool(env, s - rand(900, 2400), p));
    schools = schools.map((sc) =>
      sc.ly > s + 200 || sc.ly < s - 4200 ? spawnSchool(env, s - rand(1200, 2600), p) : sc
    );
    schools.forEach((sc) => {
      wake(sc, overSchool(sc, env), dt);
      const e = sc.e;
      // once woken, the school's leader point drifts on a lazy curve,
      // kept in the left margin
      sc.heading += (sc.turn * dt + Math.sin(last / 4000 + sc.lx) * 0.15 * dt) * e;
      sc.lx += Math.cos(sc.heading) * 22 * dt * e;
      sc.ly += Math.sin(sc.heading) * 22 * dt * e;
      const minX = -(half + 700);
      const maxX = -(half + 140);
      if (sc.lx < minX || sc.lx > maxX) {
        sc.lx = clamp(sc.lx, minX, maxX);
        sc.heading = Math.PI - sc.heading;
      }
      sc.fish.forEach((f) => swim(f, sc.lx + f.ox, sc.ly + f.oy, dt, env, e));
      separate(sc.fish, dt, e);
    });
  };

  /* One fish: square pixels in its own frame, projected flat */
  const drawFish = (ctx, f, env, alpha, legend) => {
    const { project } = env;
    const ca = Math.cos(f.ang);
    const sa = Math.sin(f.ang);
    const p = project(f.x, f.y, 0);
    const pu = project(f.x + ca, f.y + sa, 0);
    const pv = project(f.x - sa, f.y + ca, 0);
    if (!p || !pu || !pv || p.f < 0.14 || p.f > 1.25 || p.y > env.vh + 60) return;
    const a = alpha * clamp((p.f - 0.14) * 3, 0, 1) * legendFade(legend, p.x, p.y);
    if (a <= 0.02) return;

    const k = f.cell;
    const L = LEN * k;
    // sideways wave travelling down the body, growing toward the tail
    const wave = (c) => Math.sin(f.phase - c * 0.5) * (c / LEN) ** 1.8 * (0.35 + 1.15 * f.e);

    ctx.save();
    ctx.transform(pu.x - p.x, pu.y - p.y, pv.x - p.x, pv.y - p.y, p.x, p.y);
    // body runs from head (+u) back to the tail (-u); centre it on the fish
    const u0 = L * 0.5;

    // soft shadow on the "pond floor"
    ctx.fillStyle = rgba(env.ink, a * 0.12);
    ctx.beginPath();
    ctx.ellipse(-k * 1.5, k * 1.4, L * 0.5, k * 1.8, 0, 0, TAU);
    ctx.fill();

    ctx.globalAlpha = a * 0.92;
    // fan tail: two cells wide, then four
    ctx.fillStyle = rgba(f.variety.fin, 1);
    [[LEN, [-1, 0]], [LEN + 1, [-2, -1, 0, 1]]].forEach(([c, rows]) => {
      const w = wave(c);
      rows.forEach((r) => ctx.fillRect(u0 - (c + 1) * k, (r + w) * k, k + 0.3, k + 0.3));
    });
    // pectoral fins, paddling alternately
    const flap = f.e > 0.2 && Math.sin(f.phase * 0.8) > 0;
    const fw = wave(2);
    ctx.fillRect(u0 - 3 * k, (fw + (flap ? -3 : -2.7)) * k, k + 0.3, k * 0.8);
    ctx.fillRect(u0 - 3 * k, (fw + (flap ? 1.9 : 2.2)) * k, k + 0.3, k * 0.8);
    // body cells
    f.cells.forEach(({ c, v, col }) => {
      ctx.fillStyle = rgba(col, 1);
      ctx.fillRect(u0 - (c + 1) * k, (v + wave(c)) * k, k + 0.3, k + 0.3);
    });
    // eyes
    ctx.fillStyle = rgba(EYE, 1);
    ctx.fillRect(u0 - 2 * k, -1.6 * k, k * 0.8, k * 0.8);
    ctx.fillRect(u0 - 2 * k, 0.8 * k, k * 0.8, k * 0.8);
    ctx.restore();
  };

  /* The pond: a pencilled outline (a few loose passes), a faint
     wash, and slow rings on the water. */
  const drawPond = (ctx, p, env, alpha, time) => {
    const { project, ink, accent } = env;
    const c = project(p.x, p.y, 0);
    if (!c) return;
    // skip it whole unless every edge point projects and it's not right
    // under the camera (a ring with missing points can wrap the screen)
    for (let i = 0; i < 16; i++) {
      const th = (i / 16) * TAU;
      const q = project(p.x + Math.cos(th) * p.rx * 1.3, p.y + Math.sin(th) * p.ry * 1.3, 0);
      if (!q || q.f > 1.25 || q.y > env.vh + 300) return;
    }
    const a = alpha * clamp((c.f - 0.14) * 3, 0, 1);
    if (a <= 0.02) return;

    const ring = (rx, ry, wob, seed) => {
      ctx.beginPath();
      let first = true;
      for (let i = 0; i <= 64; i++) {
        const th = (i / 64) * TAU + seed;
        const w = 1 + wob * Math.sin(th * 3 + seed * 5) + wob * 0.6 * Math.sin(th * 7 + seed);
        const q = project(p.x + Math.cos(th) * rx * w, p.y + Math.sin(th) * ry * w, 0);
        if (!q) continue;
        if (first) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
        first = false;
      }
    };

    const lit = pondLink.lit;

    // water wash (warmer while uotani is hovered)
    ring(p.rx * 1.18, p.ry * 1.18, 0.04, 0.3);
    ctx.fillStyle = rgba(accent, a * (0.05 + 0.12 * lit));
    ctx.fill();

    // lit: a glowing accent rim
    if (lit > 0.01) {
      ctx.save();
      ctx.shadowColor = rgba(accent, 0.9 * lit);
      ctx.shadowBlur = 16 * lit;
      ctx.lineWidth = 2;
      ctx.strokeStyle = rgba(accent, a * 0.85 * lit);
      ring(p.rx * 1.18, p.ry * 1.18, 0.04, 0.3);
      ctx.stroke();
      ctx.restore();
    }

    // pencil outline: a firm pass and two looser ones
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = rgba(ink, a * 0.42);
    ring(p.rx * 1.18, p.ry * 1.18, 0.04, 0.3);
    ctx.stroke();
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = rgba(ink, a * 0.22);
    ring(p.rx * 1.22, p.ry * 1.2, 0.05, 1.9);
    ctx.stroke();
    ring(p.rx * 1.14, p.ry * 1.16, 0.05, 4.1);
    ctx.stroke();

    // slow rings spreading on the surface, only while the fish are awake
    const stir = pondWake.e;
    for (let i = 0; stir > 0.02 && i < 3; i++) {
      const u = ((time / 5200 + i / 3) % 1);
      const cx = p.x + Math.cos(i * 2.1) * p.rx * 0.45;
      const cy = p.y + Math.sin(i * 2.1) * p.ry * 0.4;
      const r = 12 + u * 70;
      ctx.beginPath();
      for (let j = 0; j <= 28; j++) {
        const th = (j / 28) * TAU;
        const q = project(cx + Math.cos(th) * r, cy + Math.sin(th) * r * 0.85, 0);
        if (!q) continue;
        if (j === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      }
      ctx.strokeStyle = lit > 0.5
        ? rgba(accent, a * 0.45 * (1 - u) * stir)
        : rgba(ink, a * 0.2 * (1 - u) * stir);
      ctx.stroke();
    }
  };

  const draw = (ctx, env, time) => {
    const { t } = env;
    const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
    last = time;
    if (t < 0.3) return;
    update(dt, env);
    const alpha = clamp((t - 0.3) / 0.4, 0, 1);

    const p = pondAt(env);
    if (p) drawPond(ctx, p, env, alpha, time);

    const all = [...pond, ...schools.flatMap((sc) => sc.fish)];
    // lit up: don't dim the fish where they pass under the section index
    const legend = pondLink.lit > 0.3 ? null : legendRect();
    // far ones first
    all.sort((a, b) => a.y - b.y).forEach((f) => drawFish(ctx, f, env, alpha, legend));

    // dotted leader line from the uotani row's edge to the pond
    const el = pondLink.el;
    const c = p && env.project(p.x + p.rx * 0.6, p.y, 0);
    if (pondLink.lit > 0.02 && el && el.isConnected && c && c.f < 1.25) {
      const r = el.getBoundingClientRect();
      const sx = r.left;
      const sy = r.top + r.height / 2;
      ctx.save();
      ctx.globalAlpha = alpha * pondLink.lit;
      ctx.strokeStyle = rgba(env.accent, 0.8);
      ctx.fillStyle = rgba(env.accent, 0.9);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([2, 5]);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(c.x, c.y);
      ctx.stroke();
      ctx.setLineDash([]);
      [[sx, sy], [c.x, c.y]].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, TAU);
        ctx.fill();
      });
      ctx.restore();
    }
  };

  return { draw, listen };
};
