/* ============================================
   HOVER LENS
   ============================================
   While the flythrough has the page tilted back, small text
   on the plane is hard to read. Hovering something wired up
   with this hook pops a flat, full-size copy of it in front
   of the screen, facing the viewer, centred over where the
   original sits.

   - Only while tilted: a flat page is already readable.
   - Opens on real mouse movement, not when content slides
     under a resting cursor during a scroll, and closes as
     soon as the page scrolls.
   - The lens ignores the pointer, so hover stays on the
     original underneath and moving off it closes the lens.
   ============================================ */

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getTilt } from '../../../utils/flyNav';
import './HoverLens.css';

const MIN_TILT = 0.15;
const MARGIN = 16;
const HEADER_CLEAR = 84; // keep clear of the floating nav

const Lens = ({ cx, cy, width, className, children }) => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const place = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
      const left = clamp(cx - w / 2, MARGIN, vw - w - MARGIN);
      const top = clamp(cy - h / 2, HEADER_CLEAR, Math.max(HEADER_CLEAR, vh - h - MARGIN));
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      // grow out of the spot the original sits on
      el.style.transformOrigin = `${cx - left}px ${cy - top}px`;
      el.classList.add('is-placed');
    };
    place();
    // content can change size after it's placed (an image finishing
    // loading), so keep it on screen as it does
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => ro.disconnect();
  }, [cx, cy]);

  return (
    <div
      ref={ref}
      className={`hover-lens${className ? ` ${className}` : ''}`}
      style={width ? { width: `min(${width}px, calc(100vw - ${MARGIN * 2}px))` } : undefined}
      aria-hidden="true"
    >
      {children}
    </div>
  );
};

/* width: lens width in px, or null to size to its content */
export const useHoverLens = ({ width = 480, className = '' } = {}) => {
  const [lens, setLens] = useState(null); // { key, cx, cy }
  const lastPointer = useRef({ x: -1, y: -1 });
  const close = useCallback(() => setLens(null), []);

  useEffect(() => {
    if (!lens) return undefined;
    window.addEventListener('scroll', close, { passive: true });
    window.addEventListener('blur', close);
    return () => {
      window.removeEventListener('scroll', close);
      window.removeEventListener('blur', close);
    };
  }, [lens, close]);

  const bind = (key) => ({
    onMouseMove: (e) => {
      const { x, y } = lastPointer.current;
      lastPointer.current = { x: e.clientX, y: e.clientY };
      if (e.clientX === x && e.clientY === y) return; // content moved, not the mouse

      const tilt = getTilt();
      if (!(tilt >= MIN_TILT)) {
        setLens(null);
        return;
      }
      const r = e.currentTarget.getBoundingClientRect();
      setLens((prev) =>
        prev && prev.key === key
          ? prev
          : { key, cx: r.left + r.width / 2, cy: r.top + r.height / 2 },
      );
    },
    onMouseLeave: close,
  });

  const render = (content) =>
    lens
      ? createPortal(
          <Lens key={lens.key} cx={lens.cx} cy={lens.cy} width={width} className={className}>
            {content(lens.key)}
          </Lens>,
          document.body,
        )
      : null;

  return { bind, render };
};
