'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Image and text reveals for every section.
// Headings rise word by word through a mask, paragraphs rise line by line,
// photos open with a clip-path wipe (a different direction per section)
// while the picture settles from a slight zoom. Each section plays once when
// it scrolls in. Only transform, opacity and clip-path are animated; every
// split is reverted and every inline style cleared when a section finishes.

const SHUT = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  center: 'inset(0% 50% 0% 50%)',
  iris: 'inset(18% 18% 18% 18%)',
};
const OPEN = 'inset(0% 0% 0% 0%)';
const CLEAR = 'opacity,visibility,transform,clipPath';

// Builds one paused timeline from a list of steps. Each helper returns the
// targets it touched so they can be cleaned up afterwards.
function builder(root) {
  const tl = gsap.timeline({ paused: true });
  const splits = [];
  const touched = new Set();
  const imgs = new Set();
  const q = (sel) => (typeof sel === 'string' ? [...root.querySelectorAll(sel)] : [].concat(sel)).filter((el) => el && !el.closest('[hidden]'));
  const mark = (els) => els.forEach((el) => touched.add(el));

  const api = {
    tl,
    words(sel, at = 0) {
      q(sel).forEach((el, i) => {
        const s = SplitText.create(el, { type: 'words', mask: 'words', wordsClass: 'rv-w' });
        splits.push(s);
        tl.from(s.words, { yPercent: 112, duration: 0.95, ease: 'power4.out', stagger: 0.06 }, typeof at === 'number' ? at + i * 0.1 : at);
      });
      return api;
    },
    lines(sel, at = 0.15) {
      q(sel).forEach((el, i) => {
        const s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'rv-l' });
        splits.push(s);
        tl.from(s.lines, { yPercent: 105, duration: 0.85, ease: 'power3.out', stagger: 0.07 }, typeof at === 'number' ? at + i * 0.12 : at);
      });
      return api;
    },
    rise(sel, at = 0.3, { y = 24, x = 0, stagger = 0.07, duration = 0.7 } = {}) {
      const els = q(sel);
      if (!els.length) return api;
      mark(els);
      tl.from(els, { opacity: 0, y, x, duration, ease: 'power3.out', stagger }, at);
      return api;
    },
    // Clip-path wipe on the frame, zoom settle on the picture inside it.
    wipe(sel, dir = 'up', at = 0, { stagger = 0.12, zoom = 1.22, duration = 1.15, inner = 'img' } = {}) {
      const els = q(sel);
      if (!els.length) return api;
      mark(els);
      tl.fromTo(els, { clipPath: SHUT[dir] }, { clipPath: OPEN, duration, ease: 'expo.inOut', stagger }, at);
      if (inner) {
        const pics = els.flatMap((el) => [...el.querySelectorAll(inner)]);
        if (pics.length) {
          pics.forEach((p) => { imgs.add(p); p.style.transition = 'none'; });
          mark(pics);
          tl.fromTo(pics, { scale: zoom }, { scale: 1, duration: duration + 0.35, ease: 'power3.out', stagger }, at);
        }
      }
      return api;
    },
    finish() {
      tl.eventCallback('onComplete', () => {
        splits.forEach((s) => s.revert());
        gsap.set([...touched], { clearProps: CLEAR });
        imgs.forEach((p) => { p.style.transition = ''; });
      });
      return tl;
    },
  };
  return api;
}

const SECTIONS = {
  story: (b) => b
    .wipe('.story-art .mural', 'up', 0, { zoom: 1.28 })
    .wipe('.story-art .garden', 'up', 0.25, { zoom: 1.3 })
    .words('#story-h', 0.2)
    .lines('.story-text > p', 0.35)
    .rise('.values .chip', 0.7, { y: 14, stagger: 0.035, duration: 0.5 })
    .rise('.story-slot, .care', 0.95),

  studios: (b) => b
    .words('#studios-h', 0)
    .lines('.studios-head p, #studios .head-split p', 0.15)
    .wipe('.studios-stage', 'center', 0.2, { inner: '.bgs', zoom: 1.12, duration: 1.3 })
    .rise('.studio-copy, .studio-review', 0.95, { y: 20, stagger: 0.1 }),

  schedule: (b) => b
    .words('#sched-h', 0)
    .rise('.sched-side .week, .sched-side .keys > *', 0.25, { y: 16, stagger: 0.05 })
    .wipe('.pass', 'up', 0.35, { inner: null, duration: 1 })
    .rise('.sched-side > .btn', 0.8)
    .rise('.sched-bar', 0.1, { y: 0, x: 0, duration: 0.5 })
    .rise('#sched-rows .row', 0.25, { y: 0, x: 40, stagger: 0.08, duration: 0.75 })
    .wipe('.sched-fill-in', 'left', 0.55, { zoom: 1.18 }),

  workshops: (b) => b
    .words('#ws-h', 0)
    .lines('#workshops .head-split p', 0.15)
    .wipe('.ws-card', 'up', 0.2, { inner: '.flip-front .ph img', stagger: 0.1, zoom: 1.3 })
    .rise('.ws-card .flip-front h3, .ws-card .flip-front .meta', 0.75, { y: 14, stagger: 0.05, duration: 0.55 }),

  stay: (b) => b
    .rise('#stay-h', 0, { y: 34, duration: 0.9 }) // its text changes with the tab, so it is never split
    .rise('.stay-tabs', 0.1, { y: 0, x: 24 })
    .lines('#panel-stay .stay-left > .stay-note', 0.15)
    .rise('#panel-stay .room', 0.3, { y: 0, x: -28, stagger: 0.08 })
    .rise('#panel-stay .highlights .chip', 0.7, { y: 12, stagger: 0.05, duration: 0.5 })
    .wipe('#panel-stay .stay-photo .frame', 'right', 0.1, { zoom: 1.2, stagger: 0 })
    .rise('#panel-stay .room-note, #panel-stay .review-card', 0.95, { y: 20, stagger: 0.12 }),

  visit: (b) => b
    .words('#visit-h', 0)
    .rise('.loc-switch', 0.2, { y: 14 })
    .wipe('.map', 'down', 0.15, { inner: null, duration: 1.1 })
    .rise('.addr > *, .acc-item', 0.55, { y: 16, stagger: 0.06 })
    .wipe('.form', 'iris', 0.1, { inner: null, duration: 1 })
    .words('.form h3', 0.45)
    .rise('.form > :not(h3)', 0.55, { y: 16, stagger: 0.05, duration: 0.55 }),
};

export default function Motion() {
  useGSAP(() => {
    const html = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const unhideHero = () => html.classList.add('intro-ready');
    if (reduce) { unhideHero(); return; }

    const played = [];
    let cancelled = false;
    const triggers = [];

    document.fonts.ready.then(() => {
      if (cancelled) return;

      // Hero intro on load: the title rises word by word, the rest follows.
      const hero = document.getElementById('home');
      if (hero && !html.classList.contains('intro-ready') && window.scrollY < window.innerHeight * 0.5) {
        const b = builder(hero);
        b.words('.hero-copy h1', 0.1)
          .lines('.hero-copy .lead', 0.45)
          .lines('.hero-copy > p:not(.lead)', 0.6)
          .rise('.hero-ctas > *', 0.9, { y: 18, stagger: 0.08 })
          .rise('.today', 1.1, { y: 16 });
        const tl = b.finish();
        unhideHero();
        tl.play();
      } else unhideHero();

      // Sections: build each one paused (hidden state applied now), play once on entry.
      Object.entries(SECTIONS).forEach(([id, build]) => {
        const sec = document.getElementById(id);
        if (!sec) return;
        if (sec.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen: leave it
        const tl = build(builder(sec)).finish();
        const entry = { sec, tl };
        played.push(entry);
        triggers.push(ScrollTrigger.create({ trigger: sec, start: 'top 72%', once: true, onEnter: () => tl.play() }));
      });
      ScrollTrigger.refresh();
    });

    // Mandala turns with scroll.
    const mandala = document.querySelector('[data-mandala]');
    const mt = mandala && gsap.fromTo(mandala, { rotation: -20 }, {
      rotation: 25, ease: 'none',
      scrollTrigger: { trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    });

    // Failsafe: a section on screen whose reveal never started finishes at once.
    const failsafe = () => {
      unhideHero();
      played.forEach(({ sec, tl }) => {
        const r = sec.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0 && tl.progress() === 0 && !tl.isActive()) tl.play();
      });
    };
    const t = setTimeout(failsafe, 2500);
    let st;
    const onScroll = () => { clearTimeout(st); st = setTimeout(failsafe, 900); };
    window.addEventListener('scroll', onScroll, { passive: true });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      cancelled = true;
      clearTimeout(t); clearTimeout(st);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', onLoad);
      triggers.forEach((x) => x.kill());
      played.forEach(({ tl }) => tl.progress(1).kill());
      mt?.scrollTrigger?.kill(); mt?.kill();
    };
  }, []);
  return null;
}
