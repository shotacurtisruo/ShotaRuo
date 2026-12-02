/* ============================================
   ELSIE
   ============================================
   A pencil sketch of Elsie wanders around on the ground in
   the right-hand margin of the 3D world while you fly
   through. Her routine:

   - walk:  trots to a new spot (4-frame walk cycle, played like
            a flipbook in step with the distance covered, so her
            paws don't skate)
   - sit:   sits for a few seconds
   - nap:   now and then, instead of sitting: lies down, sleeps
            5-10 s (breathing slowly), stretches, then walks on
   - turn:  to change direction she turns through a three-quarter
            view, faces you, then the mirrored three-quarter view

   She lives in world space and never pops into view. When
   she's out of sight (flown past, scrolled away, or off the
   side), she's moved to just past the right edge of the
   screen, where you can't see it, and trots back in.

   Art: pencil sketches cut out of the paper. Each sprite has
   its height in world units (so poses drawn at different
   sizes stay the same dog) and where the paws touch the
   ground, as a fraction of the image height.
   ============================================ */

const IMG = (n) => `/images/elsie/elsie-${n}.webp`;
const SPRITES = {
  walk: { frames: [1, 2, 3, 4].map((n) => IMG(`walk-${n}`)), aspect: 521 / 400, height: 175, ground: 0.971 },
  sit: { frames: [IMG('sit')], aspect: 445 / 400, height: 175, ground: 0.988 },
  lie: { frames: [IMG('lie')], aspect: 1.6639, height: 138, ground: 0.9737 },
  sleep: { frames: [IMG('sleep')], aspect: 2.0, height: 101, ground: 0.9641 },
  stretch: { frames: [IMG('stretch')], aspect: 1.1694, height: 173, ground: 0.979 },
  quarter: { frames: [IMG('three-quarter')], aspect: 1.1944, height: 172, ground: 0.9816 },
  front: { frames: [IMG('front')], aspect: 0.5167, height: 164, ground: 0.9835 },
};
const SPEED = 58;          // world units per second, wandering
const TROT = 1.35;         // speed multiplier when coming back into view
const TROT_STRIDE = 1.3;   // ...covered with longer strides, not faster legs
const FRAME_STEP = 9;      // world units walked per walk-cycle frame
const NAP_CHANCE = 0.3;    // chance she naps instead of sitting when she stops
const TURN_STEP = 0.17;    // seconds per pose while turning round
const BLEND = 0.22;        // cross-fade between poses, seconds
const WALK_W = SPRITES.walk.height * SPRITES.walk.aspect;

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rand = (a, b) => lerp(a, b, Math.random());

export const createElsie = () => {
  const imgs = {};
  Object.entries(SPRITES).forEach(([k, sp]) => {
    imgs[k] = sp.frames.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
  });

  const st = {
    placed: false,
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    dir: 1,            // facing: 1 right, -1 left
    mode: 'sit',       // walk | sit | nap | turn
    timer: 1,
    stage: 0,          // step within nap / turn
    stages: [],
    walked: 0,         // distance walked, drives the walk cycle
    returning: false,
    returnT: 0,
    clock: 0,
    view: { pose: 'sit', dir: 1 },   // what's drawn now
    prev: null,                      // what was drawn before, fading out
    blend: 1,
  };

  /* The strip of ground she can use at plane depth y: from just
     right of the page to the right edge of the screen. */
  const laneAt = (y, env) => {
    const { project, half, vw } = env;
    const p = project(0, y, 0);
    const edge = project(half, y, 0);
    if (!p || !edge) return null;
    const pad = (WALK_W / 2) * p.f + 16;
    const min = (edge.x + pad - vw / 2) / p.f;
    const max = (vw - pad - vw / 2) / p.f;
    return max > min ? { min, max } : null;
  };

  const ready = () =>
    Object.values(imgs).every((list) => list.every((img) => img.complete && img.naturalWidth > 0));

  /* Is she where you could see her right now? */
  const inView = (env) => {
    const { project, vw, vh } = env;
    const p = project(st.x, st.y, 0);
    if (!p || p.f > 1.2 || p.f < 0.34) return false;
    const hw = (WALK_W / 2) * p.f;
    return p.x - hw < vw && p.x + hw > 0 && p.y - SPRITES.walk.height * p.f < vh && p.y > 0;
  };

  const show = (pose, dir = st.dir) => {
    const v = st.view;
    if (v.pose === pose && v.dir === dir) return;
    st.prev = { ...v };
    st.view = { pose, dir };
    st.blend = 0;
  };

  /* Head for (tx, ty), turning round first if it's behind her. */
  const goTo = (tx, ty) => {
    st.tx = tx;
    st.ty = ty;
    const want = tx < st.x ? -1 : 1;
    if (Math.abs(tx - st.x) > 2 && want !== st.dir) {
      st.mode = 'turn';
      st.stages = [
        ['quarter', st.dir],
        ['front', st.dir],
        ['quarter', want],
      ];
      st.stage = 0;
      st.timer = TURN_STEP;
      st.dir = want;
      show(...st.stages[0]);
    } else {
      st.mode = 'walk';
    }
  };

  /* Put her just past the right edge of the screen at a good
     depth, and send her trotting in. */
  const enter = (env) => {
    const { project, vw, s } = env;
    const y = s - rand(560, 760);
    const lane = laneAt(y, env);
    const p = project(0, y, 0);
    if (!lane || !p) return false;
    st.x = (vw + (WALK_W / 2) * p.f + 24 - vw / 2) / p.f;
    st.y = y;
    st.tx = lerp(lane.min, lane.max, rand(0.35, 0.8));
    st.ty = y + rand(-60, 60);
    st.dir = -1;
    st.mode = 'walk';
    st.view = { pose: 'walk', dir: -1 };
    st.prev = null;
    st.blend = 1;
    st.returning = true;
    st.returnT = 0;
    st.placed = true;
    return true;
  };

  const pickTarget = (env) => {
    const { s } = env;
    // somewhere ahead in the mid-distance, mostly sideways from here
    const ty = clamp(st.y + rand(-140, 140), s - 820, s - 320);
    const lane = laneAt(ty, env);
    if (!lane) return false;
    let tx = rand(lane.min, lane.max);
    if (Math.abs(tx - st.x) < (lane.max - lane.min) * 0.3) {
      tx = st.x < (lane.min + lane.max) / 2 ? lerp(lane.min, lane.max, 0.85) : lerp(lane.min, lane.max, 0.15);
    }
    goTo(tx, ty);
    return true;
  };

  const arrive = () => {
    st.returning = false;
    if (Math.random() < NAP_CHANCE) {
      // lie down, sleep 5-10 s, lie a moment, stretch, then go
      st.mode = 'nap';
      st.stages = [
        ['lie', rand(1.0, 1.6)],
        ['sleep', rand(5, 10)],
        ['lie', rand(0.6, 1.0)],
        ['stretch', rand(1.2, 1.6)],
      ];
      st.stage = 0;
      st.timer = st.stages[0][1];
      show('lie');
    } else {
      st.mode = 'sit';
      st.timer = rand(2.5, 6);
      show('sit');
    }
  };

  const update = (dt, env) => {
    const { t } = env;
    if (!ready() || t < 0.3) return;
    st.clock += dt;
    st.blend = Math.min(1, st.blend + dt / BLEND);

    // out of sight: come back in from the right, never pop in
    if (st.returning) st.returnT += dt;
    const lost = st.returning && st.returnT > 9 && !inView(env); // scrolled on while she was coming
    if (!st.placed || lost || (!st.returning && !inView(env))) {
      if (!enter(env)) return;
    }

    if (st.mode === 'walk') {
      show('walk');
      const dx = st.tx - st.x;
      const dy = st.ty - st.y;
      const dist = Math.hypot(dx, dy);
      const step = SPEED * (st.returning ? TROT : 1) * dt;
      if (dist <= step) {
        st.x = st.tx;
        st.y = st.ty;
        arrive();
      } else {
        st.x += (dx / dist) * step;
        st.y += (dy / dist) * step;
        // a faster trot is mostly longer strides, so her legs keep a natural pace
        st.walked += step / (st.returning ? TROT_STRIDE : 1);
      }
    } else if (st.mode === 'turn') {
      st.timer -= dt;
      if (st.timer <= 0) {
        st.stage += 1;
        if (st.stage >= st.stages.length) st.mode = 'walk';
        else {
          st.timer = TURN_STEP;
          show(...st.stages[st.stage]);
        }
      }
    } else if (st.mode === 'nap') {
      st.timer -= dt;
      if (st.timer <= 0) {
        st.stage += 1;
        if (st.stage >= st.stages.length) {
          if (!pickTarget(env)) {
            st.mode = 'sit';
            st.timer = 1;
            show('sit');
          }
        } else {
          st.timer = st.stages[st.stage][1];
          show(st.stages[st.stage][0]);
        }
      }
    } else {
      st.timer -= dt;
      if (st.timer <= 0 && !pickTarget(env)) st.timer = 1;
    }

    // if the strip beside the page moved (resize, scroll) and she's
    // sitting outside it, she walks back over rather than jumping
    const lane = laneAt(st.y, env);
    if (lane && st.mode === 'sit' && (st.x < lane.min || st.x > lane.max)) {
      goTo(clamp(st.x, lane.min, lane.max), st.y);
    }
  };

  const drawPose = (ctx, v, foot, k, alpha) => {
    if (alpha <= 0.01) return;
    const sp = SPRITES[v.pose];
    const frames = imgs[v.pose];
    const img = frames[Math.floor(st.walked / FRAME_STEP) % frames.length];
    const h = sp.height;
    const w = h * sp.aspect;
    // slow breathing while asleep, anchored at the ground
    const breathe = v.pose === 'sleep' ? 1 + 0.02 * Math.sin((st.clock * Math.PI * 2) / 3.2) : 1;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(foot.x, foot.y);
    ctx.scale(k * v.dir, k * breathe);
    ctx.drawImage(img, -w / 2, -h * sp.ground, w, h);
    ctx.restore();
  };

  const draw = (ctx, env) => {
    const { project, t } = env;
    if (!st.placed || !ready() || t < 0.3) return;
    const foot = project(st.x, st.y, 0);
    if (!foot) return;
    const a = clamp((t - 0.3) / 0.4, 0, 1) * clamp((foot.f - 0.28) * 4, 0, 1);
    if (a <= 0.01) return;
    const k = foot.f;

    // soft shadow on the ground, wider when she's lying down
    const lying = st.view.pose === 'sleep' || st.view.pose === 'lie';
    ctx.save();
    ctx.globalAlpha = a * 0.16;
    ctx.fillStyle = 'rgb(40, 30, 20)';
    ctx.beginPath();
    ctx.ellipse(foot.x, foot.y, WALK_W * (lying ? 0.42 : 0.34) * k, 6 * k, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (st.prev && st.blend < 1) drawPose(ctx, st.prev, foot, k, a * (1 - st.blend));
    drawPose(ctx, st.view, foot, k, a * (st.prev ? st.blend : 1));
  };

  return { update, draw };
};
