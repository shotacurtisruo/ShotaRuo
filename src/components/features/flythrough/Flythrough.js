/* ============================================
   FLYTHROUGH
   ============================================
   The whole page sits on one plane inside a fixed 3D stage.
   Scrolling doesn't move the page; it drives three things:

     1. tilt-in   the flat page tips back into the world
     2. fly       the camera travels along the tilted page
     3. tilt-out  the page lays flat again on the footer

   A canvas behind the stage draws the "blueprint world"
   (ground grid, distance ticks, section call-outs, wireframe
   objects) using the same projection as the CSS transform,
   so everything stays locked to the page.

   With prefers-reduced-motion the tilt stays at 0 and this
   behaves like a normal scrolling page.
   ============================================ */

import React, { useEffect, useRef, useState } from 'react';
import './Flythrough.css';
import { registerFlythrough, scrollToSection, notifyActiveSection } from '../../../utils/flyNav';
import { SHAPES } from './shapes';
import { createElsie } from './elsie';
import { createKoi } from './koi';
import { createLandmarks } from './landmarks';

/* ---- Tuning ---------------------------------------------- */
const TILT_DEG = 56;          // how far the page leans back
const TILT_DEG_MOBILE = 48;
const PERSPECTIVE = 1000;     // px, CSS perspective
const ORIGIN_Y = 0.28;        // perspective origin, fraction of viewport height
const PUSH_BACK = 260;        // px the page sinks away from the camera when tilted
const TILT_IN = 1.0;          // scroll distance of tilt-in, in viewport heights
const TILT_OUT = 0.8;         // scroll distance of tilt-out
const SLOW = 0.35;            // page travel per scroll px while tilting
const MAX_WIDTH = 1180;       // plane width cap on wide screens

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (u) => u * u * (3 - 2 * u);
const lerp = (a, b, t) => a + (b - a) * t;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Offset of `el` from the top of `plane`, ignoring transforms */
const offsetWithin = (el, plane) => {
  let y = 0;
  let node = el;
  while (node && node !== plane) {
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return y;
};

/* Parse "#RRGGBB" / "rgb(a)" into [r,g,b] */
const toRGB = (str, fallback) => {
  const s = (str || '').trim();
  if (s.startsWith('#') && s.length === 7) {
    return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  }
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (m) return m[1].split(',').slice(0, 3).map((n) => parseFloat(n));
  return fallback;
};
const rgba = ([r, g, b], a) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;

export const Flythrough = ({ sections, children }) => {
  const planeRef = useRef(null);
  const canvasRef = useRef(null);
  const spacerRef = useRef(null);
  const geo = useRef(null);           // layout numbers, recomputed on resize
  const view = useRef({ s: 0, t: 0 }); // current camera state
  const [active, setActive] = useState(sections[0].id);
  const [hud, setHud] = useState({ t: 0, y: 0, deg: 0 });

  useEffect(() => {
    const plane = planeRef.current;
    const canvas = canvasRef.current;
    const spacer = spacerRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    let raf = 0;
    let colors = null;
    let lastTime = 0;
    const elsie = createElsie();
    const koi = createKoi();
    const landmarks = createLandmarks();
    const unlistenKoi = koi.listen(window);
    const unlistenLandmarks = landmarks.listen(window);

    /* ---- Layout ---------------------------------------- */
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;
      const W = Math.min(vw, MAX_WIDTH);
      const planeH = Math.max(plane.offsetHeight, vh * 2);
      const A = reduced ? 0 : vh * TILT_IN;
      const B = reduced ? 0 : vh * TILT_OUT;
      const travel = planeH - vh;                       // plane px to cover
      const L = Math.max(vh, travel - SLOW * (A + B));  // scroll px in fly phase
      const flyRate = (travel - SLOW * (A + B)) / L;
      const marks = sections
        .map((sec) => {
          const el = document.getElementById(sec.id);
          return el ? { ...sec, top: offsetWithin(el, plane), h: el.offsetHeight } : null;
        })
        .filter(Boolean);

      geo.current = {
        vw, vh, W, planeH, A, B, L, flyRate,
        total: A + L + B,
        tilt: (mobile ? TILT_DEG_MOBILE : TILT_DEG) * (Math.PI / 180),
        marks,
      };
      spacer.style.height = `${A + L + B + vh}px`;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = vw * dpr;
      canvas.height = vh * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    /* scroll position -> camera (s = plane y at the bottom edge, t = tilt 0..1) */
    const cameraAt = (y) => {
      const { vh, A, B, L, total, planeH, flyRate } = geo.current;
      y = clamp(y, 0, total);
      if (y < A) return { s: vh + SLOW * y, t: smooth(y / A) };
      if (y < A + L) return { s: vh + SLOW * A + (y - A) * flyRate, t: 1 };
      return { s: planeH - SLOW * (total - y), t: B ? smooth((total - y) / B) : 0 };
    };

    /* inverse: plane y we want at the bottom edge -> scroll position */
    const scrollFor = (s) => {
      const { vh, A, B, total, planeH, flyRate } = geo.current;
      s = clamp(s, vh, planeH);
      if (s <= vh + SLOW * A) return (s - vh) / SLOW;
      if (s <= planeH - SLOW * B) return A + (s - vh - SLOW * A) / (flyRate || 1);
      return total - (planeH - s) / SLOW;
    };

    /* Where a section should land: its top a little above the
       bottom edge, so it's big and close when you arrive. */
    const scrollToSection = (id, behavior = 'smooth') => {
      const mark = geo.current.marks.find((m) => m.id === id);
      if (!mark) return;
      const top = id === sections[0].id ? 0 : scrollFor(mark.top + geo.current.vh * 0.8);
      window.scrollTo({ top, behavior: reduced ? 'auto' : behavior });
    };

    const readLine = () => {
      const { s, t } = view.current;
      return s - geo.current.vh * lerp(0.85, 0.45, t);
    };

    const activeSection = () => {
      const y = readLine();
      let id = sections[0].id;
      geo.current.marks.forEach((m) => {
        if (m.top <= y) id = m.id;
      });
      return id;
    };

    /* Plane y that counts as "scrolled into view": just inside the
       bottom edge, where new content enters. Measured on the plane
       because once tilted, screen position no longer follows page
       order (the far end of a section sits higher than its top). */
    const revealLine = () => {
      const { s, t } = view.current;
      return s - geo.current.vh * lerp(0.22, 0.1, t);
    };

    const unregister = registerFlythrough({
      scrollToSection,
      activeSection,
      revealLine,
      offsetOf: (el) => offsetWithin(el, plane),
      tilt: () => view.current.t,
    });

    /* ---- Projection (mirrors the CSS transform) ----------
       Plane-local point: x from the centre line, y from the
       plane top, z out of the page toward the viewer. */
    const project = (x, y, z) => {
      const { vw, vh, tilt } = geo.current;
      const { s, t } = view.current;
      const a = tilt * t;
      const y1 = y - s;
      const Y = vh + y1 * Math.cos(a) - z * Math.sin(a);
      const Z = -PUSH_BACK * t + y1 * Math.sin(a) + z * Math.cos(a);
      if (Z >= PERSPECTIVE - 1) return null;
      const f = PERSPECTIVE / (PERSPECTIVE - Z);
      const ox = vw / 2;
      const oy = vh * ORIGIN_Y;
      return { x: ox + x * f, y: oy + (Y - oy) * f, f };
    };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const dark = document.documentElement.getAttribute('data-theme') === 'dark' ||
        (!document.documentElement.getAttribute('data-theme') &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);
      colors = {
        page: toRGB(cs.getPropertyValue('--bg-page'), [250, 246, 239]),
        ink: toRGB(cs.getPropertyValue('--text-primary'), [26, 23, 19]),
        accent: toRGB(cs.getPropertyValue('--accent'), [180, 84, 43]),
        world: dark ? [9, 8, 6] : [233, 225, 211],
      };
    };

    /* ---- Canvas world ---------------------------------- */
    const line = (p, q) => {
      if (!p || !q) return;
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
    };

    const draw = (time) => {
      const { vw, vh, W, planeH, marks } = geo.current;
      const { s, t } = view.current;
      const { page, ink, accent, world } = colors;
      const half = W / 2;

      // background: page colour when flat, darker "world" when tilted
      const bg = page.map((c, i) => lerp(c, world[i], t));
      ctx.fillStyle = rgba(bg, 1);
      ctx.fillRect(0, 0, vw, vh);
      if (t < 0.01) return;

      const near = s + 600;
      const far = s - 7000;
      const fade = (p) => (p ? clamp((p.f - 0.12) * 1.6, 0, 1) * t : 0);

      // ground grid either side of the page
      ctx.lineWidth = 1;
      const step = 160;
      for (let k = 1; k <= 14; k++) {
        [-1, 1].forEach((side) => {
          const x = side * (half + k * step);
          ctx.beginPath();
          line(project(x, near, 0), project(x, far, 0));
          ctx.strokeStyle = rgba(ink, 0.07 * t);
          ctx.stroke();
        });
      }
      const g0 = Math.floor(far / 200) * 200;
      for (let y = g0; y < near; y += 200) {
        const p = project(0, y, 0);
        const a = fade(p) * (y % 1000 === 0 ? 0.16 : 0.07);
        if (a <= 0) continue;
        ctx.strokeStyle = rgba(ink, a);
        ctx.beginPath();
        line(project(-half - 14 * step, y, 0), project(-half, y, 0));
        line(project(half, y, 0), project(half + 14 * step, y, 0));
        ctx.stroke();
      }

      // page edge rails
      ctx.strokeStyle = rgba(accent, 0.55 * t);
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      line(project(-half, near, 0), project(-half, Math.max(far, 0), 0));
      line(project(half, near, 0), project(half, Math.max(far, 0), 0));
      ctx.stroke();

      // distance ticks along both edges
      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
      for (let y = Math.max(0, Math.floor(far / 500) * 500); y < Math.min(near, planeH); y += 500) {
        [-1, 1].forEach((side) => {
          const p = project(side * (half + 26), y, 0);
          const a = fade(p) * 0.6;
          if (a <= 0.02 || p.f < 0.3) return;
          ctx.fillStyle = rgba(ink, a);
          ctx.textAlign = side < 0 ? 'right' : 'left';
          ctx.fillText(String(y), p.x, p.y);
          const q0 = project(side * half, y, 0);
          const q1 = project(side * (half + 14), y, 0);
          ctx.strokeStyle = rgba(ink, a);
          ctx.beginPath();
          line(q0, q1);
          ctx.stroke();
        });
      }

      // section call-outs: label off the right edge (the legend owns the
      // left), leader line back to the page; kept on screen when narrow
      marks.forEach((m, i) => {
        const y = m.top + 80;
        const anchor = project(half, y, 0);
        const label = project(half + 200, y - 120, 0);
        const a = fade(anchor);
        if (!anchor || !label || a <= 0.02) return;
        const size = clamp(15 * label.f * 1.4, 9, 22);
        ctx.font = `600 ${size}px Inter, -apple-system, sans-serif`;
        const width = ctx.measureText(m.label).width;
        const lx = clamp(label.x, anchor.x + 24, vw - width - 16);
        ctx.strokeStyle = rgba(ink, a * 0.5);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(lx + width, label.y + 6);
        ctx.lineTo(Math.min(lx, anchor.x + 30 * anchor.f), label.y + 6);
        ctx.lineTo(anchor.x, anchor.y);
        ctx.stroke();
        ctx.fillStyle = rgba(accent, a);
        ctx.beginPath();
        ctx.arc(anchor.x, anchor.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.textAlign = 'left';
        ctx.fillStyle = rgba(ink, a);
        ctx.fillText(m.label, lx, label.y);
        label.x = lx;
        ctx.font = `${clamp(size * 0.6, 8, 12)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = rgba(ink, a * 0.55);
        ctx.fillText(`${String(i + 1).padStart(2, '0')} · y ${m.top}`, label.x, label.y + 16 * label.f + 4);
      });

      // wireframe objects standing on the ground, slowly turning
      const spin = time / 9000;
      ctx.lineWidth = 1;
      SHAPES.forEach((shape, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const cy = 900 + i * 1100;
        if (cy < far || cy > near + 400 || cy > planeH + 800) return;
        const cx = side * (half + shape.offset);
        const ang = spin * (side) + i;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pts = shape.verts.map(([vx, vy, vz]) =>
          project(cx + (vx * ca - vy * sa) * shape.size, cy + (vx * sa + vy * ca) * shape.size, vz * shape.size + shape.lift)
        );
        const a = fade(pts[0]);
        if (a <= 0.02) return;
        ctx.strokeStyle = rgba(ink, a * 0.45);
        ctx.beginPath();
        shape.edges.forEach(([p, q]) => line(pts[p], pts[q]));
        ctx.stroke();
        // shadow footprint
        const foot = project(cx, cy, 0);
        if (foot) {
          ctx.strokeStyle = rgba(accent, a * 0.5);
          ctx.beginPath();
          ctx.ellipse(foot.x, foot.y, shape.size * 1.1 * foot.f, shape.size * 0.45 * foot.f, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // koi in the left margin, then a landmark beside each section
      const scene = { project, half, vw, vh, s, t, marks, ink, accent, fade };
      koi.draw(ctx, scene, time);
      landmarks.draw(ctx, scene, time);

      // Elsie, wandering about beside the page
      const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 0;
      const env = { project, half, vw, vh, s, t };
      elsie.update(dt, env);
      elsie.draw(ctx, env);
    };

    /* ---- Frame ------------------------------------------ */
    let lastActive = null;
    let lastHud = '';
    const frame = (time) => {
      raf = requestAnimationFrame(frame);
      if (!geo.current) return;
      const cam = cameraAt(window.scrollY);
      view.current = cam;
      const { vh, W, tilt } = geo.current;
      plane.style.width = `${W}px`;
      plane.style.marginLeft = `${-W / 2}px`;
      plane.style.transform =
        `translate3d(0, ${vh}px, ${-PUSH_BACK * cam.t}px) ` +
        `rotateX(${(tilt * cam.t * 180) / Math.PI}deg) ` +
        `translate3d(0, ${-cam.s}px, 0)`;
      plane.style.setProperty('--fly-t', cam.t.toFixed(3));
      draw(time);
      lastTime = time;

      const id = activeSection();
      if (id !== lastActive) {
        lastActive = id;
        setActive(id);
        notifyActiveSection(id);
      }
      const h = `${cam.t.toFixed(2)}|${Math.round(readLine() / 10) * 10}`;
      if (h !== lastHud) {
        lastHud = h;
        setHud({
          t: cam.t,
          y: Math.max(0, Math.round(readLine() / 10) * 10),
          deg: Math.round((cam.t * tilt * 180) / Math.PI),
        });
      }
    };

    /* Keep keyboard users oriented: tabbing to something on
       the plane flies the camera to it. */
    const onFocus = (e) => {
      if (!plane.contains(e.target) || !geo.current) return;
      const y = offsetWithin(e.target, plane);
      const { s, vh } = { ...view.current, vh: geo.current.vh };
      if (y < s - vh * 0.9 || y > s - 40) {
        window.scrollTo({ top: scrollFor(y + vh * 0.6), behavior: 'auto' });
      }
    };

    readColors();
    measure();
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => measure());
    ro.observe(plane);
    window.addEventListener('resize', measure);
    document.addEventListener('focusin', onFocus);
    const mo = new MutationObserver(readColors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener?.('change', readColors);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      mq.removeEventListener?.('change', readColors);
      window.removeEventListener('resize', measure);
      unlistenKoi();
      unlistenLandmarks();
      document.removeEventListener('focusin', onFocus);
      unregister();
    };
  }, [sections]);

  const jump = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <div className="fly">
      <canvas ref={canvasRef} className="fly-world" aria-hidden="true" />

      <div className="fly-stage" style={{ perspective: `${PERSPECTIVE}px`, perspectiveOrigin: `50% ${ORIGIN_Y * 100}%` }}>
        <div ref={planeRef} className="fly-plane">
          {children}
        </div>
      </div>

      {/* Screen-fixed index, like a drawing's legend */}
      <nav className="fly-index" style={{ opacity: hud.t, pointerEvents: hud.t > 0.5 ? 'auto' : 'none' }} aria-label="Sections">
        {sections.map((sec, i) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={`fly-index-item${active === sec.id ? ' is-active' : ''}`}
            onClick={(e) => jump(e, sec.id)}
            tabIndex={hud.t > 0.5 ? 0 : -1}
          >
            <span className="fly-index-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="fly-index-label">{sec.label}</span>
            <span className="fly-index-dot" />
          </a>
        ))}
      </nav>

      <div className="fly-readout" style={{ opacity: hud.t }} aria-hidden="true">
        <span>y {hud.y.toLocaleString()}</span>
        <span>θ {hud.deg}°</span>
      </div>

      {/* Gives the document its scroll height */}
      <div ref={spacerRef} className="fly-spacer" />
    </div>
  );
};
