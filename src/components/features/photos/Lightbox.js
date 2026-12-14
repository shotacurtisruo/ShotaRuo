import React, { useEffect, useRef } from 'react';
import './Lightbox.css';

const pad = (n) => String(n).padStart(2, '0');

/* Full-screen photo viewer. Arrow keys / buttons / swipe to move,
   Escape or clicking the backdrop to close. */
export const Lightbox = ({ photos, index, onIndex, onClose }) => {
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const n = photos.length;
  const photo = photos[index];
  const go = (i) => onIndex(((i % n) + n) % n);

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % n);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + n) % n);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, n, onIndex, onClose]);

  // Warm the neighbours so moving feels instant
  useEffect(() => {
    [index + 1, index - 1].forEach((i) => {
      const img = new Image();
      img.src = photos[((i % n) + n) % n].src;
    });
  }, [index, n, photos]);

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo: ${photo.label}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <button ref={closeRef} type="button" className="lb-close" onClick={onClose} aria-label="Close gallery">
        ✕
      </button>

      <figure className="lb-figure" key={photo.src}>
        <img src={photo.src} alt={photo.alt} />
        <figcaption>
          <span className="fn-mono lb-count">{pad(index + 1)} / {pad(n)}</span>
          <span className="lb-label">{photo.label}</span>
        </figcaption>
      </figure>

      <button type="button" className="lb-arrow lb-prev" onClick={() => go(index - 1)} aria-label="Previous photo">
        ←
      </button>
      <button type="button" className="lb-arrow lb-next" onClick={() => go(index + 1)} aria-label="Next photo">
        →
      </button>
    </div>
  );
};
