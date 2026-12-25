/**
 * The ride from the game's src/scene.ts, trimmed for the homepage: the page's scroll says how far
 * she should be (`target`), and she pedals to catch up. Everything is drawn from the current mile.
 */
import * as art from './art';
import { PAL, bitmap } from './art';
import { LANDMARKS } from './landmarks';

const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
const lerp = (a, b, t) => a + (b - a) * t;
const mod = (a, n) => ((a % n) + n) % n;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** Colours move in half-mile steps, so the light changes in small flat jumps instead of a smear. */
function ramp(stops, at) {
  const mile = Math.round(at * 2) / 2;
  let i = 0;
  while (i < stops.length - 2 && mile > stops[i + 1][0]) i++;
  const [m0, c0] = stops[i], [m1, c1] = stops[i + 1], t = clamp((mile - m0) / (m1 - m0)), a = rgb(c0), b = rgb(c1);
  return `rgb(${a.map((v, k) => Math.round(lerp(v, b[k], t))).join(',')})`;
}

/** Sky bands from the top down, at five times of day. */
const DAY = [0, 18, 42, 58, 70];
const SKY = [
  ['#4a86c6', '#2f7ccb', '#4d6bb4', '#33306f', '#15173f'],
  ['#68a0d3', '#4b97d9', '#7b80bd', '#573a7c', '#252a5e'],
  ['#8fbbdc', '#73b1e3', '#b48fb4', '#8f4380', '#443272'],
  ['#b9d3da', '#9dcbea', '#e39f92', '#cb5570', '#743f78'],
  ['#e6dfc0', '#c5e2ec', '#f8bd78', '#ee8159', '#b4546c'],
  ['#ffe0a0', '#e4f1e4', '#ffdb8c', '#ffb95e', '#ef8759'],
].map((band) => band.map((color, i) => [DAY[i], color]));

const RIDGE = [[0, '#93b0cc'], [12, '#7296b4'], [22, '#7f9a8a'], [42, '#8a739c'], [58, '#603b74'], [70, '#322c5c']];
const HILL = [[0, '#8bb06c'], [10, '#9fb25c'], [18, '#d3ac52'], [34, '#cc9c4b'], [48, '#94934e'], [58, '#6d5a5c'], [70, '#3a355c']];
const HILL_LIT = [[0, '#a5c37a'], [10, '#bcc46a'], [18, '#e8c469'], [34, '#e6b45c'], [48, '#b9a655'], [58, '#a06f5e'], [70, '#5b4a72']];
const FIELD = [[0, '#74ab4c'], [6, '#86ac48'], [14, '#a3a849'], [20, '#d6ac50'], [32, '#b39a47'], [46, '#7ba048'], [64, '#75984c'], [66, '#dcbc80'], [70, '#e6cb92']];
const FIELD_DARK = [[0, '#568e42'], [6, '#668f3c'], [14, '#828a3b'], [20, '#b88b3f'], [32, '#8f7c39'], [46, '#5a8340'], [64, '#577a40'], [66, '#bf9a64'], [70, '#c9a873']];
/** Multiplied over everything but the sky: white by day, violet by dusk. */
const LIGHT = [[0, '#fff6e6'], [18, '#ffffff'], [36, '#fff0d8'], [50, '#f2bfa6'], [60, '#b98aa6'], [70, '#8580b8']];

/** Skylines as heights every six pixels. They repeat, but slowly enough that nobody has noticed yet. */
const RIDGE_LINE = [14, 16, 17, 21, 24, 23, 25, 29, 33, 34, 32, 29, 30, 27, 23, 22, 19, 20, 24, 27, 31, 30, 34, 38, 37, 33, 31, 27, 26, 22, 19, 20, 17, 15, 18, 22, 21, 25, 28, 27, 24, 20, 17, 16, 13, 12];
const HILL_LINE = [8, 9, 12, 15, 17, 18, 18, 17, 14, 11, 9, 8, 8, 10, 13, 17, 20, 22, 23, 22, 20, 16, 12, 10, 9, 11, 14, 15, 15, 13, 10, 8, 7, 7, 9, 12, 14, 15, 14, 12, 9, 7];

/** Height of the land every two miles, for the strip along the bottom. Flat valley, two ranges, sea level. */
const PROFILE = [2, 2, 2, 2, 2, 3, 3, 4, 6, 10, 12, 8, 6, 5, 7, 11, 12, 7, 4, 5, 9, 10, 6, 4, 6, 7, 4, 3, 5, 7, 6, 7, 5, 4, 2, 0];

const STARS = [[7, 9], [23, 31], [41, 14], [58, 44], [66, 6], [83, 25], [97, 52], [112, 12], [131, 37], [146, 20], [163, 8], [171, 47], [190, 28], [208, 15], [221, 40], [239, 7], [252, 24], [268, 50], [281, 17], [299, 34], [314, 10], [330, 43], [347, 22], [361, 5], [378, 36], [395, 18]];
/** Which plant variant goes where. Written out so neighbours never match by accident. */
const MIX = [0, 2, 1, 0, 1, 2, 2, 0, 1, 1, 2, 0, 2, 1, 0, 0, 2, 1, 2, 0, 1, 0, 2];
const mix = (i) => MIX[mod(i, MIX.length)];

const PX_PER_MILE = 64;
const STRIP = 26, ROAD = 15;

const LIGHT_AT = 72.9;

const PROPS = [
  [-1.1, art.OAK], [2, art.BUS], [3.05, art.WATER_TOWER, 3], [12.9, art.MAIN_STREET], [20.4, art.DAM, 18], [33.9, art.WINERY], [53.2, art.BARN], [LIGHT_AT, art.LIGHTHOUSE],
];
const SIGNS = [[4.4, 'PLAINFIELD'], [11.7, 'WINTERS'], [19.1, 'MONTICELLO DAM'], [25.6, 'LAKE BERRYESSA'], [32.9, 'NAPA'], [43, 'SONOMA'], [52.2, 'PETALUMA'], [59, 'TWO ROCK'], [66.5, 'TOMALES'], [71, 'PACIFIC OCEAN']].map(([mile, name]) => [mile, art.roadSign(name)]);

/** Miles per second she can ride, and how eagerly she closes the gap to the scroll position. */
const TOP_SPEED = 13, EAGER = 5;

export class Scene {
  /** CSS pixels per art pixel. */
  unit = 3;

  constructor(canvas, { still = false, onMile } = {}) {
    this.canvas = canvas;
    this.screen = canvas.getContext('2d');
    this.still = still;
    this.onMile = onMile;
    this.mile = this.target = 0;
    this.frame = 0; this.beat = -1; this.last = 0; this.awake = false;
    this.sizes = new ResizeObserver(() => this.resize());
    this.sizes.observe(canvas.parentElement);
    this.seen = new IntersectionObserver(([e]) => { this.awake = e.isIntersecting; this.wake(); });
    this.seen.observe(canvas);
    this.resize();
  }

  destroy() { cancelAnimationFrame(this.frame); this.sizes.disconnect(); this.seen.disconnect(); this.awake = false; }

  /** Jumps without riding. */
  place(mile) { this.mile = this.target = mile; this.onMile?.(mile); this.draw(performance.now()); }

  /** Rides toward a mile at her own pace. */
  rideTo(mile) { this.target = clamp(mile, 0, 70); this.wake(); }

  wake() { if (!this.frame && this.awake && !this.still) { this.last = performance.now(); this.frame = requestAnimationFrame(this.tick); } }

  resize() {
    const { clientWidth: cw, clientHeight: ch } = this.canvas.parentElement;
    if (!cw || !ch) return;
    this.unit = clamp(Math.round(Math.min(cw / 250, ch / 170)), 2, 7);
    this.w = Math.ceil(cw / this.unit); this.h = Math.ceil(ch / this.unit);
    this.canvas.width = this.w; this.canvas.height = this.h;
    this.canvas.style.width = `${this.w * this.unit}px`; this.canvas.style.height = `${this.h * this.unit}px`;
    this.canvas.parentElement.style.setProperty('--px', `${this.unit}px`);
    [this.world, this.pen] = bitmap(this.w, this.h); [this.copy, this.copyPen] = bitmap(this.w, this.h);
    this.ground = this.h - STRIP - ROAD;
    this.draw(performance.now());
  }

  tick = (now) => {
    this.frame = 0;
    const dt = Math.min(0.1, (now - this.last) / 1000), gap = this.target - this.mile;
    this.last = now;
    const riding = Math.abs(gap) > 0.02;
    if (riding) {
      this.mile += clamp(gap * EAGER, -TOP_SPEED, TOP_SPEED) * dt;
      this.onMile?.(this.mile);
    }
    // Standing still, the picture only changes a few times a second.
    const beat = Math.floor(now / 90);
    if (riding || beat !== this.beat) { this.beat = beat; this.riding = riding; this.draw(now); }
    if (this.awake) this.frame = requestAnimationFrame(this.tick);
  };

  // ---- drawing -------------------------------------------------------------------------------

  box(color, x, y, w, h) { this.pen.fillStyle = color; this.pen.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  get cowX() { return Math.round(this.w * (this.w < 240 ? 0.3 : 0.165)); }
  x(mile) { return this.cowX + Math.round(mile * PX_PER_MILE) - Math.round(this.mile * PX_PER_MILE); }
  stand(sprite, x, y) { if (x > -sprite.width && x < this.w + sprite.width) this.pen.drawImage(sprite, Math.round(x - sprite.width / 2), Math.round(y - sprite.height)); }

  draw(now) {
    const { screen, w, h, ground, mile } = this, horizon = ground - 26, t = this.still ? 0 : now;
    this.pen.clearRect(0, 0, w, h);
    this.skyline(RIDGE_LINE, horizon, 0.09, lerp(0.2, 1, clamp((mile - 2) / 16)) * (mile > 56 ? lerp(1, 0.35, (mile - 56) / 14) : 1), RIDGE, null);
    this.skyline(HILL_LINE, horizon, 0.28, lerp(0.15, 1, clamp((mile - 7) / 9)) * (mile > 60 ? lerp(1, 0.3, (mile - 60) / 10) : 1), HILL, HILL_LIT);
    this.sea(horizon, t);
    this.box(ramp(FIELD, mile), 0, horizon, w, ground - horizon);
    this.box(ramp(FIELD_DARK, mile), 0, ground - 3, w, 3);
    this.roadside(horizon, t);
    this.road();
    this.shade();

    this.sky(horizon, t);
    screen.drawImage(this.world, 0, 0);
    this.lamps(t);
    this.rider(now);
    this.strip();
  }

  sky(horizon, now) {
    const { screen, w, mile } = this, band = Math.ceil(horizon / SKY.length);
    SKY.forEach((stops, i) => {
      const y = i * band;
      screen.fillStyle = ramp(stops, mile); screen.fillRect(0, y, w, band + 1);
      if (!i) return;
      // Three rows of hand dither where two bands meet.
      for (let x = 0; x < w; x += 2) screen.fillRect(x, y - 1, 1, 1);
      for (let x = 1; x < w; x += 4) screen.fillRect(x, y - 2, 1, 1);
      for (let x = 3; x < w; x += 8) screen.fillRect(x, y - 4, 1, 1);
    });
    if (mile > 54) {
      screen.fillStyle = PAL.w;
      const lit = Math.floor(clamp((mile - 54) / 12) * STARS.length);
      STARS.slice(0, lit).forEach(([x, y], i) => { if (Math.floor(now / 700 + i * 1.7) % 9) screen.fillRect(mod(x, w), y, 1, 1); });
    }
    // The sun is ahead of her all day and goes down where she's headed.
    const sx = Math.round(w * 0.79), sy = Math.round(horizon - lerp(66, 2, clamp((mile - 10) / 60)) + (mile < 10 ? 10 - mile : 0));
    const disc = (r, color) => { screen.fillStyle = color; for (let y = -r; y <= r; y++) { const half = Math.round(Math.sqrt((r + 0.4) ** 2 - y * y)); screen.fillRect(sx - half, sy + y, half * 2 + 1, 1); } };
    const r = mile > 40 ? 13 : 10;
    disc(r, mile > 50 ? '#ff9f4f' : '#ffd257'); disc(r - 2, mile > 50 ? '#ffc36a' : '#ffedae');
    [[30, 0.2, 0], [150, 0.33, 1], [260, 0.26, 1], [390, 0.12, 0]].forEach(([at, high, kind]) => {
      const cloud = art.CLOUDS[kind ], span = w + 220;
      const x = Math.round(mod(at - mile * 7 - now / 1400, span)) - 60;
      screen.globalAlpha = mile > 56 ? 0.35 : 1; screen.drawImage(cloud, x, Math.round(horizon * (0.52 + high))); screen.globalAlpha = 1;
    });
  }

  skyline(line, base, speed, rise, color, lit) {
    const { w, mile } = this, off = Math.round(mile * PX_PER_MILE * speed), body = ramp(color, mile), edge = lit && ramp(lit, mile);
    let before = 0;
    for (let x = -1; x < w; x++) {
      const u = mod(x + off, line.length * 6), i = Math.floor(u / 6);
      const y = Math.round(lerp(line[i], line[(i + 1) % line.length], (u % 6) / 6) * rise);
      if (x >= 0) { this.box(body, x, base - y, 1, y); if (edge) this.box(edge, x, base - y, 1, y >= before ? 3 : 1); }
      before = y;
    }
  }

  /** The ocean slides in from the right over the last few miles. */
  sea(horizon, now) {
    const x = Math.max(0, this.x(67.6)), { w } = this;
    if (x >= w) return;
    this.pen.clearRect(x + 14, 0, w, horizon); this.pen.clearRect(x + 6, 0, w, horizon - 14); this.pen.clearRect(x, 0, w, horizon - 22);
    this.box('#39548f', x, horizon - 9, w - x, 9); this.box('#5d7fb5', x, horizon - 9, w - x, 1);
    const drift = Math.floor(now / 500) % 3;
    for (const [dx, dy, len] of [[8, 2, 12], [34, 5, 18], [66, 3, 9], [90, 6, 15], [118, 2, 14], [150, 5, 20], [186, 3, 11], [214, 6, 16]]) if (x + dx + len < w) this.box('#ffd79a', x + dx + drift, horizon - 9 + dy, len, 1);
  }

  /** What grows by the road depends on how far west you are. */
  roadside(horizon, now) {
    const { w, mile, ground } = this;
    const gap = 11, first = Math.floor((mile * PX_PER_MILE - this.cowX) / gap) - 4, last = first + Math.ceil(w / gap) + 8;
    const back = horizon + 8, near = ground - 1;
    if (Math.abs(mile - 27.4) < 9) {
      const l = this.x(26.2), width = 170;
      for (const [inset, dy, n] of [[26, 1, 1], [14, 2, 1], [7, 3, 2], [2, 5, 3], [0, 8, 5], [4, 13, 2], [10, 15, 1], [22, 16, 1]]) this.box('#3f78b8', l + inset, horizon + dy, width - inset * 2 + (dy > 7 ? 5 : 0), n);
      this.box('#6aa3d6', l + 30, horizon + 2, 60, 1); this.box('#6aa3d6', l + 104, horizon + 2, 28, 1);
      for (const [dx, dy, n] of [[14, 6, 16], [30, 12, 10], [122, 5, 18], [140, 11, 14]]) this.box('#8dc0e6', l + dx, horizon + dy, n, 1);
      this.pen.drawImage(art.SPILLWAY, l + 66, horizon + 4);
    }
    const layers = [];
    const put = (sprite, x, y) => layers.push([y, () => this.stand(sprite, x, y)]);
    for (let i = first; i <= last; i++) {
      const at = (i * gap) / PX_PER_MILE, x = this.x(0) + i * gap, m = mix(i);
      if (at < 3.5) { if (mod(i, 5) === 0) put(m === 1 ? art.POPLAR : art.OAK, x, back + m); else if (m === 2) put(art.GREEN_TUFT, x, near - 6); }
      else if (at < 6.8) put(art.SUNFLOWERS[m === 1 ? 1 : 0], x, near - (mod(i, 2) ? 6 : 0));
      else if (at < 11) { put(art.TOMATO, x, near); put(art.TOMATO, x + 5, near - 9); }
      else if (at < 18) { if (mod(i, 2) === 0) { put(art.ORCHARD, x, back + 1); put(art.ORCHARD, x + 9, near - 1); } }
      else if (at > 26 && at < 29.1) { if (m === 1) put(art.TUFT, x, near); }
      else if (at < 31.6) { if (mod(i, 9) === 2) put(art.OAK, x, back + m); else if (m) put(art.TUFT, x, near - m * 5); }
      else if (at < 47) { if (mod(i, 2) === 0) { put(art.VINE, x, near); put(art.VINE, x + 7, near - 10); } }
      else if (at < 66) {
        if (at > 51.4 && at < 55 && mod(i, 2)) put(art.HENS[(m + Math.floor(now / 900)) % 2], x, near - m * 2);
        else if (mod(i, 7) === 3) put(art.GRAZERS[m ? 0 : 1], x, back + 4 + m); else if (m === 1) put(art.GREEN_TUFT, x, near - 3);
      } else if (m) put(art.TUFT, x, near - m * 4);
    }
    layers.sort((a, b) => a[0] - b[0]).forEach(([, paint]) => paint());
    for (const [at, sprite, behind = 0] of [...PROPS, ...SIGNS]) this.stand(sprite, this.x(at), ground + 1 - behind);
  }

  road() {
    const { w, ground, mile } = this, off = Math.round(mile * PX_PER_MILE);
    this.box('#4a4760', 0, ground, w, ROAD); this.box('#6b6880', 0, ground, w, 1); this.box('#393650', 0, ground + ROAD - 3, w, 3);
    // A Davis road: the near lane is for bikes.
    for (let x = -mod(off, 26); x < w; x += 26) this.box('#f1e6cf', x, ground + 3, 14, 1);
  }

  /** Lays the day's light over the land but not over the empty sky behind it. */
  shade() {
    const { pen, copyPen: c, w, h } = this;
    c.globalCompositeOperation = 'copy'; c.drawImage(this.world, 0, 0);
    pen.globalCompositeOperation = 'multiply'; pen.fillStyle = ramp(LIGHT, this.mile); pen.fillRect(0, 0, w, h);
    pen.globalCompositeOperation = 'destination-in'; pen.drawImage(this.copy, 0, 0);
    pen.globalCompositeOperation = 'source-over';
  }

  /** Lights that come on toward evening. */
  lamps(now) {
    if (this.mile < 48) return;
    const { screen: s, ground } = this, x = this.x(LIGHT_AT) - 15, y = ground + 1 - art.LIGHTHOUSE.height;
    s.fillStyle = PAL.a; s.fillRect(x + 9, y + 7, 5, 8); s.fillRect(x + 15, y + 7, 6, 8);
    if (Math.floor(now / 1600) % 2) { s.globalAlpha = 0.35; s.fillRect(x - 60, y + 8, 69, 2); s.fillRect(x - 60, y + 10, 50, 3); s.fillRect(x - 60, y + 13, 26, 1); s.globalAlpha = 1; }
    s.fillStyle = PAL.a; s.fillRect(this.x(53.2) - 33 + 22, ground + 1 - art.BARN.height + 9, 6, 5);
  }

  rider(now) {
    const { screen: s, ground, still, riding } = this;
    // Her legs turn with the road, so scrolling back up pedals backwards.
    const step = riding ? mod(Math.floor(this.mile * 1.1), 4) : 0;
    const bob = still ? 0 : riding ? step % 2 : Math.floor(now / 560) % 2;
    const x = this.cowX - art.COW.x, y = ground + 10 - art.COW.h;
    s.globalAlpha = 0.28; s.fillStyle = PAL.k; s.fillRect(x + 8, ground + 9, 46, 2); s.fillRect(x + 12, ground + 11, 38, 1); s.globalAlpha = 1;
    s.drawImage(art.cow({ step, bob, flat: false, blink: !still && now % 4100 < 140, tail: still ? 0 : Math.floor(now / 420) % 2 }), x, y);
  }

  /** The whole route along the bottom of the screen: hills, towns, and how far she's got. */
  strip() {
    const { screen: s, w, h, mile } = this, top = h - STRIP, pad = w < 240 ? 10 : 16, span = w - pad * 2, base = h - 11;
    s.fillStyle = PAL.k; s.fillRect(0, top, w, STRIP); s.fillStyle = '#4a3f58'; s.fillRect(0, top, w, 1);
    const here = pad + Math.round((mile / 70) * span);
    for (let x = 0; x <= span; x++) {
      const u = (x / span) * (PROFILE.length - 1), i = Math.min(PROFILE.length - 2, Math.floor(u));
      const y = Math.round(lerp(PROFILE[i], PROFILE[i + 1], u - i) * 0.72) + 1;
      s.fillStyle = pad + x <= here ? PAL.y : '#5b5070'; s.fillRect(pad + x, base - y, 1, y);
    }
    for (const { mile: m } of LANDMARKS) { const x = pad + Math.round((m / 70) * span); s.fillStyle = x <= here ? PAL.h : '#8a7f9c'; s.fillRect(x, base + 1, 1, 2); }
    const from = art.lettering('DAVIS', '#c8bccf'), to = art.lettering('PACIFIC', '#c8bccf');
    s.drawImage(from, pad, h - 6); s.drawImage(to, w - pad - to.width, h - 6);
    const u = (mile / 70) * (PROFILE.length - 1), i = Math.min(PROFILE.length - 2, Math.floor(u));
    s.drawImage(art.COWLET, clamp(here - 4, 1, w - 10), base - 9 - Math.round(lerp(PROFILE[i], PROFILE[i + 1], u - i) * 0.72));
  }
}
