import React, { useState } from 'react';
import { C, F, R, S, btn, TYPE, SPACE, HOVER } from '../styles/tokens';
import { Icon } from './Icons';

const LINKS = {
  Company: [
    { label: 'About Al Lol Tours', href: '#about' },
    { label: 'Why Choose Us', href: '#about' },
    { label: 'Meet Our Team', href: '#about' },
    { label: 'Press & Media', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  'Popular Tours': [
    { label: 'Cairo & Pyramids Tour', href: '#tours' },
    { label: '5-Star Nile Cruise', href: '#tours' },
    { label: 'Private Dahabiya Sail', href: '#tours' },
    { label: 'Red Sea Beach Package', href: '#tours' },
    { label: 'Holy Land Pilgrimage', href: '#tours' },
  ],
  Destinations: [
    { label: 'Cairo & Giza', href: '#destinations' },
    { label: 'Luxor Temples', href: '#destinations' },
    { label: 'Aswan & Nubia', href: '#destinations' },
    { label: 'Hurghada Red Sea', href: '#destinations' },
    { label: 'Alexandria', href: '#destinations' },
  ],
  Support: [
    { label: 'FAQ & Travel Tips', href: '#faq' },
    { label: 'Egypt Visa Guide', href: '#' },
    { label: 'Contact Us', href: '#contact' },
    { label: 'B2B Travel Agencies', href: '#contact' },
    { label: 'Privacy Policy', href: '#' },
  ],
};

const SOCIAL = [
  { icon: Icon.facebook, label: 'Facebook', href: 'https://facebook.com' },
  { icon: Icon.instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Icon.youtube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: Icon.twitter, label: 'Twitter', href: 'https://twitter.com' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subSent, setSubSent] = useState(false);
  const [subErr, setSubErr] = useState('');

  const handleSub = e => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setSubErr('Please enter a valid email.'); return; }
    setSubErr('');
    setSubSent(true);
  };

  const scrollTo = id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#060F1C', fontFamily: F.body }}>
      {/* Pre-footer CTA */}
      <div style={{ background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 100%)`, borderBottom: '1px solid rgba(201,168,76,.15)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: `${SPACE[10]}px ${SPACE[6]}px`, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: SPACE[5] }}>
          <div>
            <h3 style={{ fontFamily: F.heading, fontWeight: 800, ...TYPE['2xl'], color: '#fff', marginBottom: SPACE[2] }}>
              Ready to Discover Egypt?
            </h3>
            <p style={{ ...TYPE.base, color: 'rgba(255,255,255,.5)' }}>
              Get a personalised quote — no booking fees, no obligation.
            </p>
          </div>
          <div style={{ display: 'flex', gap: SPACE[3], flexWrap: 'wrap' }}>
            <button onClick={() => scrollTo('contact')} style={{ ...btn.primary('md') }}
              onMouseEnter={e => { e.currentTarget.style.transform = HOVER.lift; e.currentTarget.style.boxShadow = '0 12px 32px rgba(201,168,76,.45)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = S.gold; }}>
              Get Free Quote
            </button>
            <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer"
              style={{ ...btn.ghost('md'), display: 'inline-flex', alignItems: 'center', gap: SPACE[2] }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,.12)'}>
              {Icon.messageCircle({ size: 16, color: '#fff' })}
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: `${SPACE[14]}px ${SPACE[6]}px ${SPACE[10]}px` }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr repeat(4, 1fr)', gap: SPACE[10] }} className="footer-cols">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[3], marginBottom: SPACE[5] }}>
              <div style={{ width: 40, height: 40, borderRadius: R.full, background: `linear-gradient(135deg, ${C.navy}, ${C.navyMid})`, border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {Icon.compass({ size: 18, color: C.gold })}
              </div>
              <div>
                <div style={{ fontFamily: F.heading, fontWeight: 800, color: '#fff', ...TYPE.lg }}>AL <span style={{ color: C.gold }}>LOL</span> TOURS</div>
                <div style={{ ...TYPE.xs, textTransform: 'uppercase', letterSpacing: '.08em', color: 'rgba(255,255,255,.3)' }}>Egypt Nile Cruises</div>
              </div>
            </div>

            <p style={{ ...TYPE.sm, color: 'rgba(255,255,255,.38)', lineHeight: 1.8, marginBottom: SPACE[5] }}>
              Egypt's trusted Nile cruise and multi-destination tour specialist since 2006. Multilingual Egyptologist guides, 5-star service, 15,000+ happy travellers from 60+ countries.
            </p>

            {/* Social */}
            <div style={{ display: 'flex', gap: SPACE[2], marginBottom: SPACE[6] }}>
              {SOCIAL.map(({ icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  style={{ width: 38, height: 38, borderRadius: R.full, background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .22s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.08)'; e.currentTarget.style.transform = 'none'; }}>
                  {icon({ size: 16, color: '#fff' })}
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div>
              <p style={{ ...TYPE.xs, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'rgba(255,255,255,.35)', marginBottom: SPACE[3] }}>
                Newsletter — Travel Inspiration
              </p>
              {subSent ? (
                <div style={{ ...TYPE.sm, color: C.gold, fontWeight: 600, display: 'flex', alignItems: 'center', gap: SPACE[2] }}>
                  {Icon.check({ size: 16, color: C.gold })} Subscribed! Check your inbox.
                </div>
              ) : (
                <form onSubmit={handleSub}>
                  <div style={{ display: 'flex', borderRadius: R.md, overflow: 'hidden', border: `1.5px solid ${subErr ? C.error : 'rgba(255,255,255,.1)'}`, transition: 'border-color .2s' }}>
                    <input type="email" value={email} onChange={e => { setEmail(e.target.value); setSubErr(''); }} placeholder="your@email.com" aria-label="Newsletter email"
                      style={{ flex: 1, padding: `${SPACE[3]}px ${SPACE[3]}px`, background: 'rgba(255,255,255,.05)', border: 'none', color: '#fff', ...TYPE.sm, fontFamily: F.body }}
                      onFocus={e => e.target.parentElement.style.borderColor = C.gold}
                      onBlur={e => e.target.parentElement.style.borderColor = subErr ? C.error : 'rgba(255,255,255,.1)'} />
                    <button type="submit" aria-label="Subscribe"
                      style={{ padding: `${SPACE[3]}px ${SPACE[4]}px`, background: C.gold, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background .2s' }}
                      onMouseEnter={e => e.currentTarget.style.background = C.goldLight}
                      onMouseLeave={e => e.currentTarget.style.background = C.gold}>
                      {Icon.arrowRight({ size: 16, color: C.navy })}
                    </button>
                  </div>
                  {subErr && <div style={{ ...TYPE.xs, color: '#F87171', marginTop: SPACE[1] }}>{subErr}</div>}
                </form>
              )}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{ fontFamily: F.heading, fontWeight: 700, ...TYPE.xs, textTransform: 'uppercase', letterSpacing: '.1em', color: C.gold, marginBottom: SPACE[4] }}>
                {heading}
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: SPACE[3] }}>
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href}
                      onClick={e => { if (href.startsWith('#')) { e.preventDefault(); scrollTo(href.slice(1)); }}}
                      style={{ ...TYPE.sm, color: 'rgba(255,255,255,.38)', transition: 'color .18s' }}
                      onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,.8)'}
                      onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.38)'}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,.06)', padding: `${SPACE[5]}px ${SPACE[6]}px` }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: SPACE[4] }}>
          <div style={{ ...TYPE.xs, color: 'rgba(255,255,255,.22)' }}>
            {new Date().getFullYear()} Al Lol Tours. All rights reserved. Egyptian Ministry of Tourism Licensed.
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: SPACE[2], alignItems: 'center' }}>
            {['Visa', 'Mastercard', 'Amex', 'PayPal', 'Bank Transfer'].map(p => (
              <span key={p} style={{ ...TYPE.xs, fontWeight: 600, color: 'rgba(255,255,255,.25)', padding: `${SPACE[1]}px ${SPACE[2]+2}px`, borderRadius: R.sm, border: '1px solid rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', gap: 4 }}>
                {Icon.creditCard({ size: 12, color: 'rgba(255,255,255,.25)' })}
                {p}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: SPACE[5] }}>
            {['Privacy Policy', 'Terms', 'Cookies'].map(t => (
              <a key={t} href="#" style={{ ...TYPE.xs, color: 'rgba(255,255,255,.22)', transition: 'color .18s' }}
                 onMouseEnter={e => e.target.style.color = C.gold}
                 onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.22)'}>
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:1024px) { .footer-cols { grid-template-columns: 1fr 1fr !important; } }
        @media(max-width:640px) { .footer-cols { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
