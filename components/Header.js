'use client';
import { useEffect, useState } from 'react';
import { NAV } from '../lib/nav';


export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (!location.hash) window.scrollTo(0, 0);

    const onScroll = () => {
      const hero = document.getElementById('home');
      const limit = hero ? hero.offsetHeight - 120 : 40;
      setSolid(window.scrollY > limit);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const footer = document.querySelector('footer');
    const fo = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0 });
    if (footer) fo.observe(footer);

    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    const hero = document.getElementById('home');
    if (hero) spy.observe(hero);

    return () => { window.removeEventListener('scroll', onScroll); fo.disconnect(); spy.disconnect(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="hdr" data-solid={solid} data-hidden={hidden && !open} data-open={open}>
        <a href="#home" className="hdr-logo" aria-label="Flowers & Fire, back to top" onClick={() => setOpen(false)}>
          <img className="motif for-top" src="/brand/motif-white.webp" alt="" width="48" height="48" />
          <img className="motif for-solid" src="/brand/motif-grey.webp" alt="" width="48" height="48" />
          <img className="strap for-top" src="/brand/strap-white.webp" alt="" width="150" height="32" />
          <img className="strap for-solid" src="/brand/strap-grey.webp" alt="" width="150" height="32" />
        </a>
        <nav className="hdr-nav" aria-label="Main">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
          ))}
        </nav>
        <a href="#visit" className="btn btn-fill hdr-cta">Enquire</a>
        <button className="hdr-menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </header>
      <div id="mnav" className="mnav" data-open={open} aria-hidden={!open}>
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a href="#visit" className="btn btn-fill" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Enquire</a>
      </div>
    </>
  );
}
