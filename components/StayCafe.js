'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { enquire } from '../lib/site';

const ROOMS = [
  { name: 'Deluxe King (Lumbung) Bungalow', facts: '36 m², 2 people, veranda and garden views, semi-outdoor bathroom', img: '/img/room-deluxe.webp', alt: 'Deluxe King lumbung bungalow with a four-poster bed and white nets' },
  { name: 'Large Deluxe King Bungalow with Loft', facts: '45 m², 3 or 4 people, next to the Mango Studio, built-in loft', img: '/img/room-loft.webp', alt: 'Large Deluxe bungalow with a king bed under the timber loft' },
  { name: 'Deluxe Share/Family Room', facts: '34 m², 4 people, en-suite, or book the entire room', img: '/img/room-share.webp', alt: 'Share room with single beds under mosquito nets' },
  { name: 'Deluxe Queen Room', facts: '20 m², 2 people, cosy, just behind the café', img: '/img/room-queen.webp', alt: 'Queen room with a canopy bed and soft lamp light' },
];

const HIGHLIGHTS = ['Free WiFi in all areas', 'Plunge pool and two chill out zones', 'A small library of holiday reads', 'Home-made breakfast included'];

const TILES = [
  ['/img/cafe-plate.webp', 'Lentil patties with salad and a tomato dip'],
  ['/img/cafe-sushi.webp', 'Vegan sushi and a colourful salad bowl'],
  ['/img/cafe-shakshuka.webp', 'A breakfast spread with shakshuka, fruit and fresh juices'],
  ['/img/cafe-smoothie.webp', 'A Forest Smoothie held among green leaves'],
];

const MENU = [
  ['Big vegan or veggie breakfast', '105'],
  ['Sophia’s oatmeal', '75'],
  ['Choose your own adventure breakfast', 'from 55'],
];

// A short echo of the hero's frangipani bloom: the incoming layer opens from a flower-shaped mask.
function bloomIn(el) {
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const p = { s: 0 };
  el.style.webkitMaskImage = el.style.maskImage = 'url(/shapes/flower.svg)';
  el.style.webkitMaskRepeat = el.style.maskRepeat = 'no-repeat';
  el.style.webkitMaskPosition = el.style.maskPosition = 'center';
  const set = () => { el.style.webkitMaskSize = el.style.maskSize = `${p.s}% auto`; };
  set();
  return gsap.to(p, {
    s: 420, duration: 0.6, ease: 'power2.in', onUpdate: set,
    onComplete: () => { el.style.webkitMaskImage = el.style.maskImage = 'none'; },
  });
}

export default function StayCafe() {
  const [tab, setTab] = useState('stay');
  const [room, setRoom] = useState(0);
  const stayRef = useRef(null);
  const cafeRef = useRef(null);
  const imgRefs = useRef([]);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const tw = bloomIn(tab === 'stay' ? stayRef.current : cafeRef.current);
    return () => tw && tw.kill();
  }, [tab]);

  const pickRoom = (i) => {
    if (i === room) return;
    setRoom(i);
    bloomIn(imgRefs.current[i]);
  };

  const onTabKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const n = tab === 'stay' ? 'cafe' : 'stay';
      setTab(n);
      document.getElementById(`tab-${n}`)?.focus();
    }
  };

  return (
    <section id="stay" className="sec bg-petal" aria-labelledby="stay-h">
      <div className="stay-head">
        <h2 id="stay-h" data-reveal>{tab === 'stay' ? 'Stay in the garden' : 'Our wholefoods café'}</h2>
        <div className="stay-tabs" role="tablist" aria-label="Stay or café">
          <button id="tab-stay" role="tab" aria-selected={tab === 'stay'} aria-controls="panel-stay" tabIndex={tab === 'stay' ? 0 : -1} onClick={() => setTab('stay')} onKeyDown={onTabKey}>Stay</button>
          <button id="tab-cafe" role="tab" aria-selected={tab === 'cafe'} aria-controls="panel-cafe" tabIndex={tab === 'cafe' ? 0 : -1} onClick={() => setTab('cafe')} onKeyDown={onTabKey}>Café</button>
        </div>
      </div>

      <div className="sec-body panels">
        <div id="panel-stay" role="tabpanel" aria-labelledby="tab-stay" className="panel" hidden={tab !== 'stay'} ref={stayRef}>
          <div className="stay-grid">
            <div className="stay-left">
              <p className="stay-note">
                Our rooms and traditional Lumbung style bungalows offer a place to stay surrounded by nature and organic
                materials without compromising on comfort. Upgrade to a yoga stay package and your yoga, breakfast and
                lunch are already included.
              </p>
              <ul className="rooms" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {ROOMS.map((r, i) => (
                  <li key={r.name} className="room" data-active={room === i} onMouseEnter={() => pickRoom(i)}>
                    <button className="room-name" onClick={() => pickRoom(i)} onFocus={() => pickRoom(i)} aria-pressed={room === i}>
                      <b>{r.name}</b>
                      <span>{r.facts}</span>
                    </button>
                    <button className="btn btn-line on-light btn-sm" onClick={() => enquire('Room', `${r.name}. Dates: `)}>Enquire</button>
                  </li>
                ))}
              </ul>
              <ul className="highlights" aria-label="Stay highlights" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {HIGHLIGHTS.map((h) => <li key={h} className="chip">{h}</li>)}
              </ul>
            </div>
            <div className="stay-photo">
              <div className="frame ph">
                {ROOMS.map((r, i) => (
                  <img key={r.img} ref={(el) => (imgRefs.current[i] = el)} className={room === i ? 'on' : ''} src={r.img} alt={room === i ? r.alt : ''} loading="lazy" />
                ))}
              </div>
              <p className="room-note">Each room has an en-suite bathroom, hot water, A/C, fan and 100% Egyptian cotton sheets. Rates on request.<span className="note-extra"> Free WiFi in all areas, a plunge pool and two chill out zones, a small library of holiday reads and home-made breakfast included.</span></p>
              <figure className="review-card" style={{ margin: 0 }}>
                <blockquote style={{ margin: 0 }}>
                  The beds in the bungalows were comfortable and the pillows (for aficionados of good pillows) let me sink
                  deep into sleep. Wonderful place.
                </blockquote>
                <cite>David C</cite>
              </figure>
            </div>
          </div>
        </div>

        <div id="panel-cafe" role="tabpanel" aria-labelledby="tab-cafe" className="panel" hidden={tab !== 'cafe'} ref={cafeRef}>
          <div className="cafe-grid">
            <div className="mosaic">
              {TILES.map(([src, alt]) => (
                <div key={src} className="ph hover-zoom"><img src={src} alt={alt} loading="lazy" /></div>
              ))}
            </div>
            <div className="cafe-text">
              <p>
                Natural and delicious wholefood creations with plenty of fresh, minimally processed and enzyme-rich
                ingredients. Our aim is to make virtuous food taste wicked – nurturing your body, soul and taste buds!
              </p>
              <p>The majority of our menu is vegan and gluten-free, and everything is made from scratch.</p>
              <ul className="menu-list">
                {MENU.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}
              </ul>
              <p className="menu-note">Prices in thousand IDR. Brunch served from 7am – 6.15pm. Every Forrest Smoothie plants one tree or protects an acre of rainforest.</p>
              <div className="cafe-btns">
                <a className="btn btn-fill btn-sm" href="/menus/Flowers-Fire-Menu-New.pdf" target="_blank" rel="noopener">View the menu</a>
                <a className="btn btn-line on-light btn-sm" href="/menus/Baby-and-Young-Kids-menu.pdf" target="_blank" rel="noopener">Kids menu</a>
              </div>
              <figure className="cafe-quote" style={{ margin: 0 }}>
                <blockquote style={{ margin: 0 }}>Today I think I ate the best vegan sushi ever at their café.</blockquote>
                <cite>Alexandra Andersson, foodblogger @fivesechealth</cite>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
