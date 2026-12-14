import React, { useCallback, useRef, useState } from 'react';
import './PhotoSection.css';
import { PHOTOS } from '../../../constants/content';
import { Reveal } from '../../shared/Reveal';
import { Lightbox } from './Lightbox';

/* A sideways strip of photos. Scroll it with a trackpad or touch, or
   drag it with the mouse; click a photo to open the full-screen gallery. */
export const PhotoSection = () => {
  const strip = useRef(null);
  const drag = useRef(null);
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, left: strip.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (!drag.current.moved && Math.abs(dx) > 4) {
      drag.current.moved = true;
      strip.current.classList.add('is-dragging');
    }
    if (drag.current.moved) strip.current.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    // Let the click that ends a drag see that it was a drag, then reset
    setTimeout(() => { drag.current = null; }, 0);
    strip.current?.classList.remove('is-dragging');
  };
  const openPhoto = (i) => {
    if (drag.current?.moved) return;
    setOpen(i);
  };

  return (
    <section id="life" className="life">
      <Reveal className="life-head fn-wrap">
        <h2 className="fn-h2">
          Off the <em>clock</em>
        </h2>
        <span className="fn-mono life-hint">{PHOTOS.length} photos · drag →</span>
      </Reveal>
      <div
        ref={strip}
        className="life-strip"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        {PHOTOS.map((p, i) => (
          <Reveal as="figure" key={p.src} delay={Math.min(i, 5) * 80} className="life-card">
            <button type="button" className="life-frame" onClick={() => openPhoto(i)} aria-label={`Open photo: ${p.label}`}>
              <img src={p.src} alt={p.alt} loading="lazy" draggable="false" />
              <span className="life-zoom" aria-hidden="true">↗</span>
            </button>
            <figcaption className="fn-mono">{p.label}</figcaption>
          </Reveal>
        ))}
      </div>

      {open !== null && <Lightbox photos={PHOTOS} index={open} onIndex={setOpen} onClose={close} />}
    </section>
  );
};
