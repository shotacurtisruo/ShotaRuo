import React from 'react';
import './Footer.css';
import { SOCIAL_LINKS } from '../../constants/content';
import { Reveal } from '../shared/Reveal';

const LINKS = [
  ['GitHub', SOCIAL_LINKS.github],
  ['LinkedIn', SOCIAL_LINKS.linkedin],
  ['Instagram', SOCIAL_LINKS.instagram],
];

export const Footer = ({ onResume }) => (
  <footer id="contact" className="fn-footer">
    <img className="fn-footer-bg" src="/images/photos/IMG_3731.webp" alt="" aria-hidden="true" loading="lazy" />
    <div className="fn-footer-shade" aria-hidden="true" />
    <Reveal className="fn-footer-inner fn-wrap">
      <p className="fn-footer-line">
        Let's build
        <br />
        <em>something.</em>
      </p>
      <div className="fn-footer-links">
        {LINKS.map(([label, href]) => (
          <a key={label} className="fn-btn fn-btn--ghost" href={href} target="_blank" rel="noreferrer">
            {label} ↗
          </a>
        ))}
        <button type="button" className="fn-btn fn-btn--solid" onClick={onResume}>
          Resume
        </button>
      </div>
    </Reveal>
    <div className="fn-footer-copy fn-wrap fn-mono">© {new Date().getFullYear()} Shota Ruo</div>
  </footer>
);
