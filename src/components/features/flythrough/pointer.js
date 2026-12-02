/* Mouse/pen position for the canvas world. The canvas has
   pointer-events: none, so hover is worked out by hand from
   screen positions; this just tracks where the pointer is.
   Touch is ignored (there's no hover on a touch screen). */

export const watchPointer = (target = window) => {
  const p = { x: -1e5, y: -1e5, on: false };
  const move = (e) => {
    if (e.pointerType === 'touch') return;
    p.x = e.clientX;
    p.y = e.clientY;
    p.on = true;
  };
  // pointer left the window
  const out = (e) => {
    if (!e.relatedTarget) p.on = false;
  };
  const blur = () => {
    p.on = false;
  };
  target.addEventListener('pointermove', move, { passive: true });
  target.addEventListener('pointerout', out);
  window.addEventListener('blur', blur);
  const stop = () => {
    target.removeEventListener('pointermove', move);
    target.removeEventListener('pointerout', out);
    window.removeEventListener('blur', blur);
  };
  return { p, stop };
};

/* Ease a 0..1 value toward a target at `rate` per second */
export const approach = (v, to, rate, dt) =>
  v < to ? Math.min(to, v + rate * dt) : Math.max(to, v - rate * dt);
