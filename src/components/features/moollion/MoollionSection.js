import React, { useEffect, useRef, useState } from 'react';
import './MoollionSection.css';
import { MOOLLION } from '../../../constants/content';
import { LANDMARKS, stopIndex } from './landmarks';

/* The game's own pixel ride, driven by scroll: the stage pins while you
   scroll, and the cow bikes from Davis in the morning to the Pacific at dusk.
   The art is loaded only when the section is close. With reduced motion
   nothing pins and she waits in Davis. */
export const MoollionSection = () => {
  const section = useRef(null);
  const canvas = useRef(null);
  const title = useRef(null);
  const miles = useRef(null);
  const [stop, setStop] = useState(0);

  useEffect(() => {
    const el = section.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let scene = null;
    let gone = false;

    const onScroll = () => {
      const { top, height } = el.getBoundingClientRect();
      const travel = height - window.innerHeight;
      // Leave a little road at both ends so she's seen setting off and arriving.
      const t = travel > 0 ? (-top / travel - 0.04) / 0.82 : 0;
      scene.rideTo(t * 70);
    };

    const load = async () => {
      const [{ Scene }, { wordmark }] = await Promise.all([import('./scene'), import('./art')]);
      if (gone) return;
      title.current.getContext('2d').drawImage(wordmark(), 0, 0);
      scene = new Scene(canvas.current, {
        still,
        onMile: (mile) => {
          if (miles.current) miles.current.textContent = Math.round(mile);
          setStop(stopIndex(mile));
        },
      });
      if (still) return;
      onScroll();
      scene.place(scene.target);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        load().catch(() => {}); // the text and the link work without the picture
      },
      { rootMargin: '100% 0px' }
    );
    near.observe(el);

    return () => {
      gone = true;
      near.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (scene) scene.destroy();
    };
  }, []);

  const here = LANDMARKS[stop];

  return (
    <section id="moollion" className="moo" ref={section}>
      <div className="moo-pin">
        <div className="moo-stage">
          <canvas ref={canvas} className="moo-scene" aria-hidden="true" />
          <h2 className="moo-title" aria-label="Moollion">
            <canvas ref={title} width="153" height="34" aria-hidden="true" />
          </h2>
        </div>

        <div className="moo-bar fn-wrap">
          <div className="moo-pitch">
            <div className="fn-mono">Daily web game</div>
            <p>
              Seven questions about Davis, every day. The rarer your answers, the farther
              the cow rides. A perfect score reaches the Pacific.
            </p>
          </div>
          <div className="moo-stop" aria-hidden="true">
            <div className="fn-mono">
              Mile <span ref={miles}>0</span> / 70
            </div>
            <div key={stop} className="moo-stop-text">
              <div className="moo-stop-name">{here.name}</div>
              <div className="moo-stop-fact">{here.fact}</div>
            </div>
          </div>
          <a className="fn-btn fn-btn--solid fn-btn--light moo-play" href={MOOLLION.link}>
            Play today's ride →
          </a>
        </div>
      </div>
    </section>
  );
};
