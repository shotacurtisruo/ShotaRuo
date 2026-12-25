import React from 'react';
import './HeroSection.css';
import { REAZON, TICKER } from '../../../constants/content';

/* Splits a word into letters that rise in one after another */
const Rise = ({ text, start = 0, italic }) => (
  <span className={`hero-line${italic ? ' is-italic' : ''}`} aria-hidden="true">
    {[...text].map((ch, i) => (
      <span key={i} className="hero-letter" style={{ animationDelay: `${start + i * 50}ms` }}>
        {ch}
      </span>
    ))}
  </span>
);

export const HeroSection = ({ onResume }) => (
  <>
    <section id="top" className="hero">
      <div className="hero-media" aria-hidden="true">
        <img src="/images/photos/IMG_1812.webp" alt="" />
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-content fn-wrap">
        <h1 className="hero-name" aria-label="Shota Ruo">
          <Rise text="Shota" start={50} />
          <Rise text="Ruo" start={350} italic />
        </h1>

        <div className="hero-side">
          <div className="fn-mono hero-coords">38.54° N, 121.74° W — Davis, CA</div>
          <p>
            Incoming software engineer at Reazon Holdings, Inc. and founding engineer at Buzzit. UC
            Davis alum with a bachelor's in Statistical Data Science. I build apps, games and the
            occasional chatbot.
          </p>
          <a className="hero-next" href={REAZON.link} target="_blank" rel="noopener noreferrer">
            <span className="fn-mono">Next up</span>
            <img src={REAZON.logo} alt={REAZON.name} />
          </a>
          <div className="hero-actions">
            <a className="fn-btn fn-btn--solid" href="#nibbit">
              See my work ↓
            </a>
            <button type="button" className="fn-btn fn-btn--ghost" onClick={onResume}>
              Resume ↗
            </button>
          </div>
        </div>
      </div>

      <a className="hero-cue" href="#nibbit" aria-label="Scroll to work">
        <span />
      </a>
    </section>

    <div className="ticker" aria-label={TICKER.join(', ')}>
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((copy) =>
          TICKER.map((item) => (
            <React.Fragment key={`${copy}-${item}`}>
              <span>{item}</span>
              <span className="ticker-star" />
            </React.Fragment>
          ))
        )}
      </div>
    </div>
  </>
);
