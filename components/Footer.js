import { NAV } from '../lib/nav';

const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/flowersandfireyoga/', 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21 7.8c0-2.6-.6-4.9-3.1-5.6C16.6 1.9 15 2 12 2s-4.6-.1-5.9.2C3.6 2.9 3 5.2 3 7.8v8.4c0 2.6.6 4.9 3.1 5.6 1.3.3 2.9.2 5.9.2s4.6.1 5.9-.2c2.5-.7 3.1-3 3.1-5.6V7.8zm-1.8 8.3c0 1.7-.3 3.5-1.8 3.9-1 .3-2.4.2-5.4.2s-4.4.1-5.4-.2c-1.5-.4-1.8-2.2-1.8-3.9V7.9c0-1.7.3-3.5 1.8-3.9 1-.3 2.4-.2 5.4-.2s4.4-.1 5.4.2c1.5.4 1.8 2.2 1.8 3.9v8.2z'],
  ['Facebook', 'https://www.facebook.com/flowersandfiregiliair/', 'M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.5v3.3h2.8V22H14v-10.2h2.8l.4-3.3H14z'],
  ['TripAdvisor', 'https://www.tripadvisor.co.uk/Attraction_Review-g664667-d13984373-Reviews-Flowers_and_Fire_Yoga_Garden_Gili_Air-Gili_Air', 'M6.5 9.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm0 5.4a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zm11-5.4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm0 5.4a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM22 8.3h-2.9C17.2 6.9 14.7 6 12 6s-5.2.9-7.1 2.3H2l1.4 1.6a5 5 0 1 0 6.7 7.2L12 19.2l1.9-2.1a5 5 0 1 0 6.7-7.2L22 8.3zM12 15.4a5 5 0 0 0-3.2-4.6c1-.5 2.1-.7 3.2-.7s2.2.2 3.2.7a5 5 0 0 0-3.2 4.6z'],
];

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-row">
        <a href="#home" className="ftr-brand" aria-label="Flowers & Fire, back to top">
          <img src="/brand/motif-white.webp" alt="" width="40" height="40" />
          <img src="/brand/strap-white.webp" alt="" width="120" height="26" />
        </a>
        <nav aria-label="Footer">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="ftr-social">
          {SOCIAL.map(([name, href, d]) => (
            <a key={name} href={href} target="_blank" rel="noopener" aria-label={`Flowers & Fire on ${name}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
            </a>
          ))}
        </div>
      </div>
      <div className="ftr-base">
        <span>© 2018 Flowers &amp; Fire Yoga. All rights reserved.</span>
        <a href="tel:+6282266414021" style={{ textDecoration: 'none' }}>+62 822-6641-4021</a>
      </div>
    </footer>
  );
}
