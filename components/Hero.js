'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import data from '../data/site-content.json';
import { DAYS, giliNow, sortedDay, nowNextIndex, parseRange, openSchedule } from '../lib/site';

// Hero slides: original photos, focal points chosen so text never sits on a face.
const SLIDES = [
  { src: '/img/hero-treehouse.webp', m: '/img/hero-treehouse-m.webp', w: 1920, h: 1281, fx: 0.5, fy: 0.62, alt: 'A full savasana class resting on bolsters in the bamboo treehouse studio' },
  { src: '/img/hero-seaside.webp', m: '/img/hero-seaside-m.webp', w: 1920, h: 1536, mw: 1000, mh: 1332, fx: 0.5, fy: 0.5, alt: 'A yogi in warrior pose in the Seaside Yoga studio with the sea behind' },
  { src: '/img/hero-lounge.webp', m: '/img/hero-lounge-m.webp', w: 1920, h: 1280, fx: 0.5, fy: 0.55, alt: 'The Mango Studio garden lounge with floor cushions under a teak roof' },
  { src: '/img/hero-pool.webp', m: '/img/hero-pool-m.webp', w: 1920, h: 1536, mw: 1000, mh: 1250, fx: 0.5, fy: 0.5, alt: 'Aerial view of the plunge pool and garden lounge at the Yoga Garden' },
];

// Bloom points for each incoming slide (fractions of the frame), kept over bamboo, sky, water or floor.
const PATTERNS = [
  { pts: [[0.1, 0.12], [0.3, 0.2], [0.52, 0.1], [0.74, 0.2], [0.92, 0.12]], turn: 1 }, // treehouse: a line of flowers across the roof
  { pts: [[0.08, 0.14], [0.22, 0.42], [0.84, 0.12], [0.93, 0.46], [0.66, 0.08], [0.32, 0.08], [0.15, 0.74]], turn: -1 }, // seaside: sky and sea either side of the yogi
  { pts: [[0.08, 0.78], [0.26, 0.5], [0.48, 0.38], [0.7, 0.5], [0.9, 0.76], [0.52, 0.8]], turn: 1 }, // lounge: a wide arc over the floor
  { pts: [[0.95, 0.16], [0.82, 0.48], [0.68, 0.12], [0.92, 0.84], [0.58, 0.62]], turn: -1 }, // pool: a scatter from the right
];

const MAX_FLOWERS = 7;
const HOLD = 6500;

// One frangipani: five asymmetric petals turning like a pinwheel, radius 1 around 0,0.
function flowerPath() {
  const pts = [[0, 0], [0.52, -0.12], [0.62, -0.78], [0.14, -1.0], [-0.22, -1.02], [-0.34, -0.48], [0, 0]];
  let d = '';
  for (let k = 0; k < 5; k++) {
    const a = (k * 72 * Math.PI) / 180;
    const c = Math.cos(a), s = Math.sin(a);
    const P = pts.map(([x, y]) => `${(x * c - y * s).toFixed(3)} ${(x * s + y * c).toFixed(3)}`);
    d += `M${P[0]}C${P[1]} ${P[2]} ${P[3]}C${P[4]} ${P[5]} ${P[6]}Z`;
  }
  return d + 'M0.2 0A0.2 0.2 0 1 1 -0.2 0A0.2 0.2 0 1 1 0.2 0Z';
}
const FLOWER = flowerPath();

// The small file can have its own shape (the pool photo stays portrait on phones).
const dims = (state, sl) => (state.small && sl.mw ? { ...sl, w: sl.mw, h: sl.mh } : sl);

function cover(W, H, s) {
  const k = Math.max(W / s.w, H / s.h);
  const w = s.w * k, h = s.h * k;
  return { x: (W - w) * s.fx, y: (H - h) * s.fy, width: w, height: h };
}

function setRect(el, r) {
  el.setAttribute('x', r.x); el.setAttribute('y', r.y);
  el.setAttribute('width', r.width); el.setAttribute('height', r.height);
}


export default function Hero() {
  const stageRef = useRef(null);
  const kbRef = useRef(null);
  const svgRef = useRef(null);
  const baseRef = useRef(null);
  const topRef = useRef(null);
  const flowerRefs = useRef([]);
  const st = useRef({ cur: 0, busy: false, W: 1600, H: 900, small: false, visible: true, pending: false, timer: 0, tl: null });

  useLayoutEffect(() => {
    const s = st.current;
    const srcOf = (i) => (s.small ? SLIDES[i].m : SLIDES[i].src);
    const measure = () => {
      const r = stageRef.current.getBoundingClientRect();
      s.W = Math.max(1, Math.round(r.width)); s.H = Math.max(1, Math.round(r.height));
      svgRef.current.setAttribute('viewBox', `0 0 ${s.W} ${s.H}`);
      const rect = svgRef.current.querySelector('mask rect');
      rect.setAttribute('width', s.W); rect.setAttribute('height', s.H);
      setRect(baseRef.current, cover(s.W, s.H, dims(s, SLIDES[s.cur])));
      if (s.busy) setRect(topRef.current, cover(s.W, s.H, dims(s, SLIDES[(s.cur + 1) % SLIDES.length])));
    };
    s.small = window.innerWidth < 900;
    baseRef.current.setAttribute('href', srcOf(0));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stageRef.current);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const kb = reduce ? null : gsap.to(kbRef.current, { scale: 1.035, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1, force3D: true });

    const hideFlowers = () => flowerRefs.current.forEach((f) => f && f.setAttribute('transform', 'translate(-9999 -9999) scale(0)'));
    hideFlowers();

    const decode = (src) => { const im = new Image(); im.src = src; return im.decode().catch(() => {}); };

    const schedule = () => {
      clearTimeout(s.timer);
      s.timer = setTimeout(() => {
        if (!s.visible || document.hidden) { s.pending = true; return; }
        change();
      }, HOLD);
    };

    const finish = async (n) => {
      const src = srcOf(n);
      await decode(src);
      baseRef.current.setAttribute('href', src);
      setRect(baseRef.current, cover(s.W, s.H, dims(s, SLIDES[n])));
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (reduce) topRef.current.style.opacity = '0';
        else hideFlowers();
        s.cur = n; s.busy = false;
        schedule();
      }));
    };

    const change = async () => {
      if (s.busy) return;
      s.busy = true;
      const n = (s.cur + 1) % SLIDES.length;
      const src = srcOf(n);
      await decode(src);
      const top = topRef.current;
      top.setAttribute('href', src);
      setRect(top, cover(s.W, s.H, dims(s, SLIDES[n])));

      if (reduce) {
        top.removeAttribute('mask');
        gsap.fromTo(top, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'sine.inOut', onComplete: () => finish(n) });
        return;
      }
      top.setAttribute('mask', 'url(#ff-bloom)');
      const pat = PATTERNS[n];
      const diag = Math.hypot(s.W, s.H);
      const minSide = Math.min(s.W, s.H);
      const proxies = pat.pts.map(([fx, fy], i) => ({
        x: fx * s.W, y: fy * s.H, dy: 0, s: 0,
        r: (i * 47 + n * 23) % 72, // each flower starts at its own angle
        el: flowerRefs.current[i],
      }));
      const draw = () => proxies.forEach((p) => p.el.setAttribute('transform', `translate(${p.x.toFixed(1)} ${(p.y + p.dy).toFixed(1)}) rotate(${p.r.toFixed(2)}) scale(${p.s.toFixed(2)})`));
      const tl = gsap.timeline({ onUpdate: draw, onComplete: () => finish(n) });
      proxies.forEach((p, i) => {
        const at = i * 0.1;
        tl.to(p, { s: diag * 2.3, duration: 1.9, ease: 'power3.in' }, at)
          .to(p, { r: p.r + pat.turn * 55, duration: 1.9, ease: 'sine.out' }, at)
          .to(p, { dy: minSide * 0.08, duration: 1.9, ease: 'sine.out' }, at);
      });
      s.tl = tl;
    };

    const io = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;
      if (s.visible && s.pending) { s.pending = false; change(); }
    });
    io.observe(stageRef.current);
    const onVis = () => { if (!document.hidden && s.pending && s.visible) { s.pending = false; change(); } };
    document.addEventListener('visibilitychange', onVis);

    // Warm the next slide, then start the loop.
    decode(srcOf(1));
    schedule();

    return () => {
      clearTimeout(s.timer); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      kb && kb.kill(); s.tl && s.tl.kill();
    };
  }, []);

  return (
    <section id="home" className="hero" aria-label="Flowers & Fire">
      {/* First slide only, one file per screen: the same 900px split the slideshow uses (React hoists these to <head>). */}
      <link rel="preload" as="image" href={SLIDES[0].m} media="(max-width: 899.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href={SLIDES[0].src} media="(min-width: 900px)" fetchPriority="high" />
      <div className="hero-stage" ref={stageRef} style={{ position: 'absolute', inset: 0 }}>
        <div className="hero-kb" ref={kbRef}>
          <svg ref={svgRef} className="hero-svg" viewBox="0 0 1600 900" preserveAspectRatio="none" role="img" aria-label="Photos of Flowers & Fire: the treehouse studio, Seaside Yoga, the garden lounge and the plunge pool">
            <defs>
              <mask id="ff-bloom" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <rect x="0" y="0" width="1600" height="900" fill="black" />
                <g fill="white">
                  {Array.from({ length: MAX_FLOWERS }).map((_, i) => (
                    <path key={i} ref={(el) => (flowerRefs.current[i] = el)} d={FLOWER} transform="translate(-9999 -9999) scale(0)" />
                  ))}
                </g>
              </mask>
            </defs>
            <image ref={baseRef} preserveAspectRatio="none" x="0" y="0" width="1600" height="1067" />
            <image ref={topRef} preserveAspectRatio="none" mask="url(#ff-bloom)" x="0" y="0" width="0" height="0" />
          </svg>
        </div>
      </div>
      <div className="hero-shade" />
      <div className="hero-copy">
        <h1>Flowers &amp; Fire</h1>
        <p className="lead">Yoga Garden and Seaside Yoga on Gili Air</p>
        <p>
          Our yoga classes cater to a variety of styles and levels of experience – from first-timers to experienced
          yogis and yoginis. Daily drop-in classes in our treehouse studio and beachfront yoga by the sea.
        </p>
        <div className="hero-ctas">
          <a href="#schedule" className="btn btn-fill">See this week&apos;s classes</a>
          <a href="#stay" className="btn btn-line">Stay with us</a>
        </div>
      </div>
      <TodayBar />
    </section>
  );
}

function TodayBar() {
  const [state, setState] = useState(null);

  useEffect(() => {
    const compute = () => {
      const { day, minutes } = giliNow();
      let d = day;
      let list = sortedDay(data.timetable[d] || []);
      let idx = nowNextIndex(list, minutes);
      let label = 'Today';
      if (idx === -1) {
        d = DAYS[(DAYS.indexOf(day) + 1) % 7];
        list = sortedDay(data.timetable[d]);
        idx = 0;
        label = 'Tomorrow';
      }
      const items = list.slice(idx, idx + 3).map((c, k) => {
        const { start, end } = parseRange(c.time);
        const tag = label === 'Today' && k === 0 ? (minutes >= start && minutes < end ? 'Now' : 'Next') : null;
        return { ...c, tag };
      });
      setState({ day: d, label, items });
    };
    compute();
    const t = setInterval(compute, 60000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="today" aria-live="polite">
      {state && (
        <>
          <span className="today-label">{state.label} on the mat, {state.day}</span>
          {state.items.map((c) => (
            <button key={c.title + c.time} className="today-pill" onClick={() => openSchedule({ day: state.day, title: c.title })}>
              {c.tag && <span className="now">{c.tag}</span>}
              <b>{c.time.replace(' - ', '–')}</b>
              <span>{c.title}</span>
              <span className={`dot ${c.loc === 'Seaside Yoga' ? 'dot-seaside' : 'dot-garden'}`} aria-label={c.loc} role="img" />
            </button>
          ))}
        </>
      )}
    </div>
  );
}
