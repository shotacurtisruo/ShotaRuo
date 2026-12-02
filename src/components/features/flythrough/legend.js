/* The fixed section index (the "legend") sits over the left
   margin of the world. Koi and landmarks live in that margin,
   so they fade out where they pass under it rather than
   cluttering its text. */

const PAD = 28;

/* Screen rect of the legend's items, or null when it's hidden */
export const legendRect = () => {
  const el = document.querySelector('.fly-index');
  if (!el || parseFloat(getComputedStyle(el).opacity) < 0.05) return null;
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  return { x0: r.left - PAD, y0: r.top - PAD, x1: r.right + PAD, y1: r.bottom + PAD };
};

/* 1 well clear of the legend, easing to `floor` inside it */
export const legendFade = (rect, x, y, floor = 0) => {
  if (!rect) return 1;
  const dx = Math.max(rect.x0 - x, 0, x - rect.x1);
  const dy = Math.max(rect.y0 - y, 0, y - rect.y1);
  const d = Math.hypot(dx, dy);
  const u = Math.min(1, d / PAD);
  return floor + (1 - floor) * u;
};

/* For a box (a landmark's screen bounds): how much to dim it */
export const legendOverlap = (rect, x0, y0, x1, y1) => {
  if (!rect) return 0;
  const w = Math.max(0, Math.min(x1, rect.x1) - Math.max(x0, rect.x0));
  const h = Math.max(0, Math.min(y1, rect.y1) - Math.max(y0, rect.y0));
  const area = Math.max(1, (x1 - x0) * (y1 - y0));
  return Math.min(1, (w * h) / area);
};
