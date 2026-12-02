import React, { useRef, useState } from 'react';
import './PhotoSection.css';
import { useHoverLens } from '../flythrough/useHoverLens';

const PHOTOS = [
  { src: '/images/photos/IMG_1073.webp',          label: 'brothers' },
  { src: '/images/photos/IMG_1590_Original.webp', label: 'japan' },
  { src: '/images/photos/IMG_1812.webp',          label: 'calm' },
  { src: '/images/photos/IMG_2842.webp',          label: 'lake' },
  { src: '/images/photos/IMG_3731.webp',          label: 'sunset' },
  { src: '/images/photos/IMG_3746.webp',          label: 'elsie ~7/8/26' },
  { src: '/images/photos/IMG_3812.webp',          label: 'hoops' },
  { src: '/images/photos/IMG_5962.webp',          label: 'hike' },
];

export const PhotoSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const frameRef = useRef(null);
  const lens = useHoverLens({ width: null, className: 'photo-lens' });

  // keyed by photo, so moving to another photo re-opens the lens
  const lensBind = lens.bind(activeIdx);

  /* Hovering the photo lifts it off the page and tilts it a few
     degrees toward the cursor, with a soft glare that follows. */
  const handleMove = (e) => {
    lensBind.onMouseMove(e);
    const el = frameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;  // -0.5 … 0.5
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    lensBind.onMouseLeave();
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="photos">
      <div className="photos-inner">
        {/* Left — numbered list */}
        <div className="photos-list">
          <h2 className="photos-heading">Photos</h2>
          {PHOTOS.map((photo, i) => (
            <div
              key={i}
              className={`photo-row${activeIdx === i ? ' is-active' : ''}`}
              onMouseEnter={() => setActiveIdx(i)}
            >
              <span className="row-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="row-label">{photo.label}</span>
            </div>
          ))}
        </div>

        {/* Right — sticky preview */}
        <div className="photos-preview">
          <div
            className="preview-frame"
            ref={frameRef}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
          >
            {PHOTOS.map((photo, i) => (
              <img
                key={i}
                src={photo.src}
                alt={photo.label}
                loading="lazy"
                decoding="async"
                className={`preview-img${activeIdx === i ? ' is-active' : ''}`}
              />
            ))}
            <span className="preview-glare" aria-hidden="true" />
          </div>
          <div className="preview-meta">
            <span className="meta-label">{PHOTOS[activeIdx].label}</span>
            <span className="meta-count">
              {String(activeIdx + 1).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {lens.render((i) => (
        <figure className="photo-lens-figure">
          <img src={PHOTOS[i].src} alt="" />
          <figcaption>
            <span>{PHOTOS[i].label}</span>
            <span className="photo-lens-count">
              {String(i + 1).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')}
            </span>
          </figcaption>
        </figure>
      ))}
    </section>
  );
};
