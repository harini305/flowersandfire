'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { openSchedule } from '../lib/site';

const STUDIOS = {
  garden: {
    name: 'Yoga Garden',
    imgs: [
      ['/img/garden-class.webp', 'A class resting on their mats in the bamboo treehouse studio'],
      ['/img/garden-flow.webp', 'A yogi in a twist in the treehouse studio with bamboo all around'],
    ],
    facts: [
      'Our bamboo Treehouse Studio is an open-air shala on the second floor with 360° village and treetop views.',
      'Morning classes move through the chakras, one energy centre each day.',
      'Afternoon Restorative, Yin and Slow Flow, suitable for all levels.',
      'A café downstairs and a children’s play area for the family.',
    ],
    filter: 'Yoga Garden',
    cta: 'Garden classes',
  },
  seaside: {
    name: 'Seaside Yoga',
    imgs: [
      ['/img/seaside-dancer.webp', 'Two yogis in dancer pose in the Seaside Yoga studio facing the sea'],
      ['/img/seaside-sit.webp', 'A teacher seated on a mat in the Seaside Yoga studio with ocean views'],
    ],
    facts: [
      'Beachfront yoga in the North East of Gili Air, with the gentle sound of the waves and a sea breeze.',
      'Morning classes draw energy in and up with the rising sun.',
      'Sunset classes ground and release, preparing you for deep rest.',
      'Inspired by the Vayus, the energetic flows within the body.',
    ],
    filter: 'Seaside Yoga',
    cta: 'Seaside classes',
  },
};

export default function Studios() {
  const [open, setOpen] = useState('garden');
  const stageRef = useRef(null);
  const gRef = useRef(null);
  const sRef = useRef(null);
  const split = useRef({ v: 64 });

  useEffect(() => {
    const apply = () => {
      const w = stageRef.current?.offsetWidth || 1;
      const seam = 5;
      const x = (split.current.v / 100) * w;
      if (window.innerWidth < 900) { gRef.current.style.clipPath = ''; sRef.current.style.clipPath = ''; return; }
      gRef.current.style.clipPath = `inset(0px ${Math.max(0, w - x + seam)}px 0px 0px)`;
      sRef.current.style.clipPath = `inset(0px 0px 0px ${x + seam}px)`;
    };
    split.current.apply = apply;
    apply();
    window.addEventListener('resize', apply);
    return () => window.removeEventListener('resize', apply);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const to = open === 'garden' ? 64 : 36;
    const tw = gsap.to(split.current, { v: to, duration: reduce ? 0 : 0.8, ease: 'power3.inOut', onUpdate: () => split.current.apply?.() });
    return () => tw.kill();
  }, [open]);

  const panel = (key, ref) => {
    const s = STUDIOS[key];
    return (
      <div
        ref={ref}
        className={`studio studio-${key}`}
        data-open={open === key}
        role="group"
        aria-label={s.name}
        onMouseEnter={() => setOpen(key)}
        onFocus={() => setOpen(key)}
        onClick={() => setOpen(key)}
      >
        <div className="bgs">
          {s.imgs.map(([src, alt], i) => <img key={src} src={src} alt={i === 0 ? alt : ''} loading="lazy" />)}
        </div>
        <div className="shade" />
        <div className="studio-copy">
          <span className="tag"><span className={`dot ${key === 'garden' ? 'dot-garden' : 'dot-seaside light'}`} />{key === 'garden' ? 'Jalan Mojo, centre of the island' : 'North East coast'}</span>
          <h3>{s.name}</h3>
          <ul>{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          <button className="btn btn-fill btn-sm" style={{ alignSelf: key === 'garden' ? 'flex-start' : 'flex-end' }}
            onClick={(e) => { e.stopPropagation(); openSchedule({ filter: s.filter }); }}>
            {s.cta}
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="studios" className="sec bg-petal" aria-labelledby="studios-h">
      <div className="head-split">
        <h2 id="studios-h" data-reveal>Two studios, one class pass</h2>
        <p data-reveal>
          Class passes can be used at both studios. We supply all props, bolsters, blocks and straps and use natural
          jute yoga mats.
        </p>
      </div>
      <div className="sec-body studios-stage" ref={stageRef} data-reveal="art">
        {panel('garden', gRef)}
        {panel('seaside', sRef)}
        <figure className="studio-review" style={{ margin: 0 }}>
          <blockquote style={{ margin: 0 }}>
            Beautiful setting, quality teachers, heartfelt classes. Still thinking of the words of wisdom passed on and
            cannot wait to return.
          </blockquote>
          <cite>Annemarie, Tripadvisor review</cite>
        </figure>
      </div>
    </section>
  );
}
