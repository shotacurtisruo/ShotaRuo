/* ============================================
   FLY NAV
   ============================================
   Sections on the 3D flythrough plane are moved with
   transforms, not by the page scrolling to them, so
   scrollIntoView and offsetTop no longer tell the truth.
   The Flythrough registers itself here; the header and the
   hero's terminal go through these helpers instead.
   Without a Flythrough mounted they fall back to normal
   in-page scrolling.
   ============================================ */

let api = null;

export const registerFlythrough = (next) => {
  api = next;
  return () => {
    if (api === next) api = null;
  };
};

export const scrollToSection = (id, behavior = 'smooth') => {
  if (api) {
    api.scrollToSection(id, behavior);
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior, block: 'start' });
};

/* Returns the id of the section being read, or null when
   no Flythrough is mounted (caller uses its own logic). */
export const getActiveSection = () => (api ? api.activeSection() : null);

/* For scroll-driven reveals: is `el`'s top above the line where
   things count as in view? Uses page order on the plane, because
   under the 3D tilt farther content sits higher on screen.
   Returns null when no Flythrough is mounted. */
export const isRevealed = (el) =>
  api ? api.offsetOf(el) < api.revealLine() : null;

/* How far the page is tilted back, 0 (flat) … 1, or null when
   no Flythrough is mounted. */
export const getTilt = () => (api ? api.tilt() : null);

/* The Flythrough knows the active section a frame after the
   scroll event, so the header listens here instead of guessing. */
const listeners = new Set();
export const onActiveSection = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export const notifyActiveSection = (id) => listeners.forEach((fn) => fn(id));

/* Linked hover: something on the page (e.g. the Nibbit row in
   Projects) can say "I'm hovered", and the matching thing in the
   3D world reacts. `el` is the hovered element, so the world can
   draw a leader line to it. Read each frame; no subscription. */
let linked = { id: null, el: null };
export const setLinkedHover = (id, el = null) => {
  linked = { id, el: id ? el : null };
};
export const getLinkedHover = () => linked;
