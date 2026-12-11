'use client';
import { useEffect, useRef, useState } from 'react';

const PHONE = '+62 822-6641-4021';
const WA = '6282266414021';
const EMAIL = 'flowersandfireyoga@gmail.com';

const LOCS = {
  garden: {
    label: 'Yoga Garden',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3947.4241974597494!2d116.08116657495496!3d-8.359863784250114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcdddcdcc2c6a2f%3A0xb99edce081e3b055!2sFlowers%20and%20Fire%20Yoga%20Garden%20Gili%20Air!5e0!3m2!1sen!2sid!4v1730869810745!5m2!1sen!2sid',
    where: 'Jalan Mojo, Gili Indah, Pemenang, Kabupaten Lombok Utara, Nusa Tenggara Bar. 83352, Indonesia',
  },
  seaside: {
    label: 'Seaside Yoga',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7894.781811166837!2d116.07236553522213!3d-8.363151456159407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcddd68f7b3d0bb%3A0xcb160ace863b2743!2sYoga%20Gili%20Air!5e0!3m2!1sen!2sid!4v1730874039089!5m2!1sen!2sid',
    where: 'Beachfront, in the North East of Gili Air',
  },
};

const GETTING = [
  ['From Bali', 'Take a fastboat from Padang Bai (most leave at around 9am and take just under 2 hours), or from Amed in about an hour. Our agent Gede can arrange your transfer and fastboat: WhatsApp +62 821-4667-8384, pay cash on the day.'],
  ['From Lombok', 'Take a taxi from Lombok Praya International Airport to Bangsal (just under two hours), then a 15-minute boat ride. Our agent Ikbal can organise it: WhatsApp +62-823-4277-5358, pay cash on the day.'],
  ['On arrival', 'From the harbour, head north up the main street: the Yoga Garden is about a five-minute walk on the right, just before the T-junction. A horse and cart costs IDR 150,000. Please cover up in the streets; bikinis and shorts are fine on the beachfront.'],
];

const TOPICS = ['Class', 'Workshop', 'Room', 'Private yoga', 'Venue & retreat hire', 'Other'];

export default function Visit() {
  const [loc, setLoc] = useState('garden');
  const [loaded, setLoaded] = useState({ garden: false, seaside: false });
  const [acc, setAcc] = useState(-1);
  const [f, setF] = useState({ name: '', email: '', topic: 'Class', dates: '', message: '' });
  const [prefill, setPrefill] = useState('');
  const [err, setErr] = useState('');
  const nameRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const onEnq = (e) => {
      const { topic, message } = e.detail || {};
      setF((s) => ({ ...s, topic: TOPICS.includes(topic) ? topic : 'Other', message: message || s.message }));
      setPrefill(message ? message.replace(/\. Dates: $/, '') : topic);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener('ff:enquire', onEnq);
    // Load the map only when the section comes near.
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { setLoaded((l) => ({ ...l, garden: true })); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(sectionRef.current);
    return () => { window.removeEventListener('ff:enquire', onEnq); io.disconnect(); };
  }, []);

  const pickLoc = (k) => { setLoc(k); setLoaded((l) => ({ ...l, [k]: true })); };
  const up = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const text = () =>
    [`Hello Flowers & Fire, I'd like to ask about: ${f.topic}.`, f.message && f.message, f.dates && `Dates: ${f.dates}`, `Name: ${f.name}`, f.email && `Email: ${f.email}`]
      .filter(Boolean).join('\n');

  const valid = () => {
    if (!f.name.trim()) { setErr('Please add your name so we know who to reply to.'); nameRef.current?.focus(); return false; }
    setErr(''); return true;
  };
  const sendWa = () => { if (valid()) window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text())}`, '_blank', 'noopener'); };
  const sendMail = () => { if (valid()) window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${f.topic}`)}&body=${encodeURIComponent(text())}`; };

  return (
    <section id="visit" ref={sectionRef} className="sec visit bg-mist" aria-labelledby="visit-h">
      <div className="sec-body visit-grid">
        <div className="visit-left">
          <h2 id="visit-h" data-reveal>Find us on Gili Air</h2>
          <div className="loc-switch" role="group" aria-label="Choose a studio">
            {Object.entries(LOCS).map(([k, v]) => (
              <button key={k} aria-pressed={loc === k} onClick={() => pickLoc(k)}>
                <span className={`dot ${k === 'garden' ? 'dot-garden' : 'dot-seaside light'}`} />{v.label}
              </button>
            ))}
          </div>
          <div className="map">
            {Object.entries(LOCS).map(([k, v]) =>
              loaded[k] ? (
                <iframe key={k} className={loc === k ? 'on' : ''} src={v.map} title={`Map of Flowers & Fire ${v.label}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" tabIndex={loc === k ? 0 : -1} aria-hidden={loc !== k} />
              ) : null
            )}
          </div>
          <div className="addr">
            <span>{LOCS[loc].where}</span>
            <span>
              <a href={`tel:${PHONE.replace(/[^+\d]/g, '')}`}>{PHONE}</a><br />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </span>
          </div>
          <div className="acc">
            {GETTING.map(([t, body], i) => (
              <div key={t} className="acc-item">
                <button className="acc-btn" aria-expanded={acc === i} aria-controls={`acc-${i}`} onClick={() => setAcc(acc === i ? -1 : i)}>
                  {t}<span className="row-plus" aria-hidden="true" />
                </button>
                <div id={`acc-${i}`} className="acc-panel" hidden={acc !== i}>{body}</div>
              </div>
            ))}
          </div>
        </div>

        <form className="form" onSubmit={(e) => { e.preventDefault(); sendWa(); }} noValidate>
          <h3>Send us an enquiry</h3>
          <p className="form-hint">Classes are drop-in. For rooms, private yoga, workshops or venue and retreat hire (up to 16 guests), tell us what you have in mind and we&apos;ll reply on WhatsApp or by email.</p>
          {prefill && (
            <span className="prefill">
              {prefill}
              <button type="button" aria-label="Clear the pre-filled topic" onClick={() => { setPrefill(''); setF((s) => ({ ...s, message: '' })); }}>×</button>
            </span>
          )}
          <div className="form-row">
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input id="f-name" ref={nameRef} autoComplete="name" value={f.name} onChange={up('name')} aria-invalid={!!err} aria-describedby={err ? 'f-err' : undefined} />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" type="email" autoComplete="email" inputMode="email" value={f.email} onChange={up('email')} />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="f-topic">Topic</label>
              <select id="f-topic" value={f.topic} onChange={up('topic')}>
                {TOPICS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-dates">Dates</label>
              <input id="f-dates" placeholder="e.g. 14–18 December" value={f.dates} onChange={up('dates')} />
            </div>
          </div>
          <div className="field grow">
            <label htmlFor="f-msg">Message</label>
            <textarea id="f-msg" value={f.message} onChange={up('message')} />
          </div>
          {err && <p id="f-err" className="form-err" role="alert">{err}</p>}
          <div className="form-actions">
            <button type="submit" className="btn btn-fill">Send on WhatsApp</button>
            <button type="button" className="btn btn-line on-light" onClick={sendMail}>Send by email</button>
          </div>
        </form>
      </div>
    </section>
  );
}
