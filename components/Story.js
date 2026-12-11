'use client';
import { useState } from 'react';

const VALUES = ['Love', 'Inclusivity', 'Kindness', 'Generosity', 'Community', 'Learning', 'Expansion', 'Curiosity', 'Passion', 'Exploration', 'Creativity', 'Growth', 'Family'];

export default function Story() {
  const [care, setCare] = useState(false);
  return (
    <section id="story" className="sec bg-plum on-dark" aria-labelledby="story-h">
      <div className="sec-body story-grid">
        <div className="story-art" data-reveal="art">
          <div className="ph flame mural hover-zoom">
            <img src="/img/mural.webp" alt="The café mural of the Flowers & Fire Goddess, flowers in her hair, turning into a firebird" width="1600" height="1195" loading="lazy" style={{ objectPosition: '62% 50%' }} />
          </div>
          <div className="ph flame flame-down garden hover-zoom">
            <img src="/img/story-garden.webp" alt="A yogi in tree pose under the green archway in the Yoga Garden" width="1000" height="1500" loading="lazy" />
          </div>
        </div>
        <div className="story-text">
          <img className="story-mandala" data-mandala src="/brand/motif-white.webp" alt="" width="300" height="300" />
          <h2 id="story-h" data-reveal>Our name</h2>
          <p data-reveal>
            The name Flowers &amp; Fire came to me during a meditation. I was in India at the time, intent on my morning
            practice, when a vision of a flaming Shiva with an overlay of white flowers floating through the air came to
            me. It was an image of momentous power and delicate beauty. Flowers and fire are at the centre of Hindu
            offering and ritual.
          </p>
          <p className="vision" data-reveal>
            Our vision is to facilitate the emergence of a beautiful, inclusive haven where people can relax, recharge,
            regenerate, reflect and nourish themselves with the simple pleasures of good food, good company, good reads,
            and movement.
          </p>
          <ul className="values" aria-label="Core values" style={{ listStyle: 'none', margin: 0, padding: 0 }} data-reveal>
            {VALUES.map((v) => <li key={v} className="chip">{v}</li>)}
          </ul>
          {/* The quote and the island facts share one slot, so opening the facts never makes the section taller. */}
          <div className="story-slot" data-reveal>
            {care ? (
              <ul id="care-list" className="care-list">
                <li>A proud member of BGreener: no single-use takeaway containers, plastic bottles or bags.</li>
                <li>A ‘Refill My Bottle’ station, and our organic waste becomes compost for the permaculture garden.</li>
                <li>We support educational initiatives in the region, such as the Pelita Foundation.</li>
              </ul>
            ) : (
              <figure className="quote-card" style={{ margin: 0 }}>
                <img src="/img/emily.webp" alt="Emily Christian" width="64" height="64" loading="lazy" />
                <div>
                  <blockquote>
                    As centre creator I want to provide a community home space where people are welcome to explore a
                    little of what lies beyond their everyday ego mask and come closer to finding home in themselves.
                  </blockquote>
                  <cite>Emily Christian, Teacher &amp; Creative Director</cite>
                </div>
              </figure>
            )}
          </div>
          <div className="care">
            <button className="care-btn" aria-expanded={care} aria-controls="care-list" onClick={() => setCare(!care)}>
              <span className="plus" aria-hidden="true">+</span> {care ? 'Back to Emily’s words' : 'How we care for the island'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
