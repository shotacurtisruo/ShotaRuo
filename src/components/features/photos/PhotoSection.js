import React, { useRef } from 'react';
import './PhotoSection.css';
import { PHOTOS } from '../../../constants/content';
import { Reveal } from '../../shared/Reveal';

/* A sideways strip of photos. Scroll it with a trackpad or touch,
   or drag it with the mouse. */
export const PhotoSection = () => {
  const strip = useRef(null);
  const drag = useRef(null);

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, left: strip.current.scrollLeft, moved: false };
    strip.current.classList.add('is-dragging');
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    strip.current.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    drag.current = null;
    strip.current?.classList.remove('is-dragging');
  };

  return (
    <section id="life" className="life">
      <Reveal className="life-head fn-wrap">
        <h2 className="fn-h2">
          Off the <em>clock</em>
        </h2>
        <span className="fn-mono life-hint">Drag →</span>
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
          <Reveal as="figure" key={p.src} delay={i * 80} className="life-card">
            <div className="life-frame">
              <img src={p.src} alt={p.alt} loading="lazy" draggable="false" />
            </div>
            <figcaption className="fn-mono">{p.label}</figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
