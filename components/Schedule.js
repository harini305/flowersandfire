'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import data from '../data/site-content.json';
import { describe } from '../data/classes';
import { DAYS, giliNow, sortedDay, nowNextIndex, parseRange, enquire } from '../lib/site';

const FILTERS = [['all', 'All'], ['Yoga Garden', 'Yoga Garden'], ['Seaside Yoga', 'Seaside']];
const WS = Object.fromEntries(data.workshops.map((w) => [w.title.split(' :')[0].split(':')[0].trim(), w]));

export default function Schedule() {
  const [day, setDay] = useState('Monday');
  const [today, setToday] = useState(null);
  const [filter, setFilter] = useState('all');
  const [openKey, setOpenKey] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const rowsRef = useRef(null);
  const prevDay = useRef('Monday');
  const tabRefs = useRef([]);

  useEffect(() => {
    const t = giliNow();
    setToday(t);
    setDay(t.day);
    prevDay.current = t.day;
    const tick = setInterval(() => setToday(giliNow()), 60000);
    const onOpen = (e) => {
      const d = e.detail || {};
      if (d.day) setDay(d.day);
      if (d.filter) setFilter(d.filter); else if (d.title) setFilter('all');
      setOpenKey(d.title ? d.title : null);
    };
    window.addEventListener('ff:schedule', onOpen);
    return () => { clearInterval(tick); window.removeEventListener('ff:schedule', onOpen); };
  }, []);

  // Day change: rows wipe in from the side the day moved towards.
  useEffect(() => {
    const from = DAYS.indexOf(prevDay.current);
    const to = DAYS.indexOf(day);
    prevDay.current = day;
    if (from === to || !rowsRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fwd = to > from;
    const tw = gsap.fromTo(rowsRef.current.children,
      { clipPath: fwd ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power3.out', stagger: 0.045, clearProps: 'clipPath' });
    return () => tw.kill();
  }, [day]);

  const all = sortedDay(data.timetable[day]);
  const rows = all.filter((c) => filter === 'all' || c.loc === filter);
  const isToday = today && today.day === day;
  const nn = isToday ? nowNextIndex(all, today.minutes) : -1;
  const markTitle = nn >= 0 ? all[nn].title + all[nn].time : null;

  const onTabKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (i + (e.key === 'ArrowRight' ? 1 : 6)) % 7;
    setDay(DAYS[n]); tabRefs.current[n]?.focus();
  };

  return (
    <section id="schedule" className="sec bg-mist" aria-labelledby="sched-h">
      <div className="sec-body sched-grid">
        <aside className="sched-side">
          <h2 id="sched-h" data-reveal>This week&apos;s classes</h2>
          <p className="week">{data.timetable_week.replace(' - ', ' – ')}</p>
          <div className="keys">
            <span><span className="dot dot-garden" /> <b>Yoga Garden</b> treehouse studio</span>
            <span><span className="dot dot-seaside" /> <b>Seaside Yoga</b> beachfront studio</span>
            <span><b>Open</b> {data.levels.Open.replace('Open to all levels - ', 'all levels, ')}</span>
            <span><b>Relax</b> {data.levels.Relax.replace('Open to all levels - ', 'all levels, ')}</span>
          </div>
          <div
            className={`flip pass${flipped ? ' is-flipped' : ''}`}
            tabIndex={0}
            role="button"
            aria-pressed={flipped}
            aria-label="Class prices. Press to turn the card."
            onClick={() => setFlipped(!flipped)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setFlipped(!flipped))}
          >
            <div className="flip-inner">
              <div className="flip-face flip-front">
                <img className="flip-motif" src="/brand/motif-white.webp" alt="" width="200" height="200" />
                <small>Drop in classes</small>
                <div>
                  <div className="big">160,000 IDR</div>
                  <small>Class passes from 425,000 IDR, valid at both studios</small>
                </div>
                <small>Turn the card for every price</small>
              </div>
              <div className="flip-face flip-back">
                <dl>
                  {data.pricing_idr.map(([k, v]) => (
                    <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
                <p className="priv"><b>Private yoga</b> 60 minutes 850,000 IDR, 90 minutes 1,150,000 IDR, each extra person 100,000 IDR</p>
              </div>
            </div>
          </div>
          <a className="btn btn-line on-light btn-sm" href="/menus/Flowers-and-Fire-Schedule-New-Schedule-2025.pdf" target="_blank" rel="noopener" style={{ alignSelf: 'flex-start' }}>
            Download the timetable (PDF)
          </a>
        </aside>

        <div className="sched-main">
          <div className="sched-bar">
            <div className="tabs" role="tablist" aria-label="Day of the week">
              {DAYS.map((d, i) => (
                <button
                  key={d}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  className="tab"
                  aria-selected={day === d}
                  aria-controls="sched-rows"
                  tabIndex={day === d ? 0 : -1}
                  onClick={() => { setDay(d); setOpenKey(null); }}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  {d.slice(0, 3)}
                  {today && today.day === d && <span className="today-mark" aria-label="today" />}
                </button>
              ))}
            </div>
            <div className="seg" role="group" aria-label="Studio">
              {FILTERS.map(([v, label]) => (
                <button key={v} aria-pressed={filter === v} onClick={() => setFilter(v)}>
                  {v !== 'all' && <span className={`dot ${v === 'Seaside Yoga' ? 'dot-seaside' : 'dot-garden'}`} />}
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div id="sched-rows" role="tabpanel" aria-label={`${day} classes`} className="rows" ref={rowsRef}>
            {rows.length === 0 && <p className="sched-empty">No classes at this studio on {day}.</p>}
            {rows.map((c) => {
              const key = c.title;
              const open = openKey === key;
              const ws = c.workshop ? WS[c.title] : null;
              const text = ws ? ws.text : describe(c.title);
              const isMark = markTitle === c.title + c.time;
              const isNow = isMark && today.minutes >= parseRange(c.time).start;
              return (
                <div key={key + c.time} className={`row${c.workshop ? ' ws' : ''}`}>
                  <button className="row-head" aria-expanded={open} aria-controls={`r-${key}`} onClick={() => setOpenKey(open ? null : key)}>
                    <span className="row-time">{c.time.replace(' - ', '–')}</span>
                    <span className="row-title">
                      <b>{c.title}</b>
                      <span>{c.workshop ? `Workshop, ${c.price.replace('/*', ' or ')} for residents` : c.theme}</span>
                    </span>
                    <span className="row-meta">
                      {isMark && <span className="now">{isNow ? 'Now' : 'Next'}</span>}
                      {c.level && <span className="lvl">{c.level}</span>}
                      <span className={`dot ${c.loc === 'Seaside Yoga' ? 'dot-seaside' : 'dot-garden'}`} role="img" aria-label={c.loc} />
                    </span>
                    <span className="row-plus" aria-hidden="true" />
                  </button>
                  {open && (
                    <div className="row-body" id={`r-${key}`}>
                      <p>{text || data.levels[c.level]}</p>
                      <div className="acts">
                        <button className="btn btn-fill btn-sm" onClick={() => enquire(c.workshop ? 'Workshop' : 'Class', `${c.title}, ${day} ${c.time} at ${c.loc}`)}>
                          Reserve a spot
                        </button>
                        <span className="price">{ws ? `${ws.price}, Kitas holders & Gili Air residents ${ws.resident}` : `${c.loc}, drop in 160,000 IDR`}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="sched-fill">
            <div className="sched-fill-in">
              <img src="/img/garden-flow.webp" alt="A private flow in the Yoga Garden treehouse" loading="lazy" />
              <div className="sched-fill-copy">
                <p><b>Prefer your own time?</b> Private yoga for one or a small group, 60 minutes 850,000 IDR, 90 minutes 1,150,000 IDR.</p>
                <button className="btn btn-fill btn-sm" onClick={() => enquire('Private yoga', 'I would like to book a private yoga session')}>
                  Ask for a private class
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
