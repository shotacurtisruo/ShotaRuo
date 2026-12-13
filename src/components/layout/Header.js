import React, { useEffect, useState } from 'react';
import './Header.css';
import { NAV_LINKS } from '../../constants/content';

/* Frosted pill nav. It tucks away while you scroll down, comes back
   when you scroll up, and highlights the section you're in. */
export const Header = ({ onResume }) => {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 80);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['top', ...NAV_LINKS.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className={`fn-nav${hidden ? ' is-hidden' : ''}${solid ? ' is-solid' : ''}`}>
      <a href="#top" className={`fn-nav-home${active === 'top' || !active ? ' is-active' : ''}`}>
        Shota
      </a>
      {NAV_LINKS.map((l) => (
        <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-active' : ''}>
          {l.label}
        </a>
      ))}
      <button type="button" onClick={onResume}>
        Resume
      </button>
    </header>
  );
};
