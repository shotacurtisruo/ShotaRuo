import { useEffect } from 'react';

/* Keeps two CSS variables on <html> in step with scrolling:
   --scroll-progress  0 → 1 over the whole page (progress bar)
   --scroll-y         pixels scrolled (hero parallax)
   One rAF per frame at most, so it stays cheap. */
export const useScrollProgress = () => {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      root.style.setProperty('--scroll-progress', max > 0 ? (y / max).toFixed(4) : '0');
      root.style.setProperty('--scroll-y', `${Math.round(y)}`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
};
