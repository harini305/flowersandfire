'use client';
import { useEffect, useState } from 'react';

export default function WhatsApp() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const seen = { hero: true, footer: false };
    const update = () => setHidden(seen.hero || seen.footer);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { seen[e.target.id === 'home' ? 'hero' : 'footer'] = e.isIntersecting; });
      update();
    }, { threshold: 0.35 });
    const hero = document.getElementById('home');
    const footer = document.querySelector('footer');
    hero && io.observe(hero);
    footer && io.observe(footer);
    return () => io.disconnect();
  }, []);
  return (
    <a className="wa" href="https://wa.me/6282266414021" target="_blank" rel="noopener" aria-label="Chat with Flowers & Fire on WhatsApp" data-hidden={hidden} tabIndex={hidden ? -1 : 0}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.3-.3-.3-.6-.5z" /></svg>
    </a>
  );
}
