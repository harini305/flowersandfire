'use client';
import { useState } from 'react';
import data from '../data/site-content.json';
import { enquire } from '../lib/site';

const PHOTOS = {
  'Cacao Ceremony': ['/img/ws-cacao.webp', 'Hands holding cups of cacao around a ceremony cloth', '50% 50%'],
  'Tension and Trauma Release': ['/img/ws-tre.webp', 'Students seated on their mats in the treehouse studio', '50% 40%'],
  'Sound Healing & Therapeutic Touch : The Long Exhale': ['/img/ws-sound.webp', 'Students resting under blankets among singing bowls', '50% 45%'],
  'Nervous System Reset': ['/img/ws-reset.webp', 'A student resting on her back on a mat', '50% 50%'],
  'Ecstatic Dance': ['/img/ws-dance.webp', 'A class reaching their arms up together in the studio', '50% 40%'],
  'Somatic Sound': ['/img/ws-somatic.webp', 'A teacher giving a gentle hands-on adjustment', '50% 35%'],
};

function Card({ w }) {
  const [flipped, setFlipped] = useState(false);
  const [src, alt, pos] = PHOTOS[w.title];
  const title = w.title.replace(' : The Long Exhale', '');
  const when = w.when.replace(' at ', ', ').replace('-', '–');
  return (
    <article
      className={`flip ws-card${flipped ? ' is-flipped' : ''}`}
      tabIndex={0}
      aria-label={`${title}, ${when}. Press to see details.`}
      onClick={(e) => { if (!e.target.closest('.btn')) setFlipped(!flipped); }}
      onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); setFlipped(!flipped); } }}
    >
      <div className="flip-inner">
        <div className="flip-face flip-front">
          <div className="ph"><img src={src} alt={alt} loading="lazy" style={{ objectPosition: pos }} /></div>
          <div className="meta">
            <h3>{title}</h3>
            <span>{when}</span>
          </div>
        </div>
        <div className="flip-face flip-back">
          <h3>{title}</h3>
          <p>{w.text}</p>
          <div className="prices">
            <b>{w.price}</b><br />Kitas holders &amp; Gili Air residents: {w.resident}
          </div>
          <button className="btn btn-sm" onClick={() => enquire('Workshop', `${title}, ${when} at ${w.loc}`)}>Save my spot</button>
        </div>
      </div>
    </article>
  );
}

export default function Workshops() {
  return (
    <section id="workshops" className="sec bg-plum on-dark" aria-labelledby="ws-h">
      <div className="head-split">
        <h2 id="ws-h" data-reveal>Workshops &amp; events</h2>
        <p data-reveal>
          Each week we host workshops and community gatherings, led by our experienced instructors and occasional guest
          teachers. This week every workshop is at Flowers and Fire Seaside Yoga.
        </p>
      </div>
      <div className="sec-body ws-grid" data-reveal-group>
        {data.workshops.map((w) => <Card key={w.title} w={w} />)}
      </div>
    </section>
  );
}
