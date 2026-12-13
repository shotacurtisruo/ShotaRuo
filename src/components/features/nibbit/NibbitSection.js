import React, { useRef, useState } from 'react';
import './NibbitSection.css';
import { NIBBIT } from '../../../constants/content';
import { Reveal } from '../../shared/Reveal';

const pad = (n) => String(n).padStart(2, '0');

/* Featured app with a coverflow of real screens. Click a side screen,
   use the arrows, arrow keys, or swipe to bring one to the front. */
export const NibbitSection = () => {
  const { screens } = NIBBIT;
  const n = screens.length;
  const [active, setActive] = useState(1);
  const touchX = useRef(null);

  const go = (i) => setActive(((i % n) + n) % n);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
  };
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section id="nibbit" className="nibbit fn-wrap">
      <Reveal className="nibbit-head">
        <div className="nibbit-intro">
          <div className="fn-mono nibbit-kicker">Featured — iOS app</div>
          <h2 className="nibbit-title">
            Nibbit
            <img src={NIBBIT.mascot} alt="" aria-hidden="true" />
          </h2>
          <p>
            Three tiny coding puzzles a day. Write real Python to guide a bunny across the board,
            keep your streak, and race your friends to the fewest runs.
          </p>
        </div>
        <div className="nibbit-ctas">
          <a className="fn-btn fn-btn--solid fn-btn--light" href={NIBBIT.appStore} target="_blank" rel="noreferrer">
            Get it on the App Store ↗
          </a>
          <a className="fn-btn fn-btn--ghost" href={NIBBIT.link} target="_blank" rel="noreferrer">
            Website ↗
          </a>
        </div>
      </Reveal>

      <Reveal
        className="cover"
        delay={120}
        role="group"
        aria-roledescription="carousel"
        aria-label="Nibbit screens"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {screens.map((s, i) => {
          const o = i - active;
          const d = Math.abs(o);
          return (
            <button
              key={s.src}
              type="button"
              className={`cover-card${d === 0 ? ' is-active' : ''}`}
              style={{ '--o': o, '--d': d, zIndex: 10 - d, opacity: d > 2 ? 0 : 1 - d * 0.22 }}
              onClick={() => go(i)}
              aria-label={`Show screen ${i + 1}: ${s.caption}`}
              aria-current={d === 0 ? 'true' : undefined}
              tabIndex={d > 2 ? -1 : 0}
            >
              <img src={s.src} alt={s.alt} loading="lazy" draggable="false" />
            </button>
          );
        })}
      </Reveal>

      <div className="cover-controls">
        <button type="button" className="cover-arrow" onClick={() => go(active - 1)} aria-label="Previous screen">←</button>
        <div className="cover-caption" aria-live="polite">
          <div className="fn-mono">{pad(active + 1)} / {pad(n)}</div>
          <div key={active} className="cover-caption-text">{screens[active].caption}</div>
        </div>
        <button type="button" className="cover-arrow" onClick={() => go(active + 1)} aria-label="Next screen">→</button>
      </div>
    </section>
  );
};
