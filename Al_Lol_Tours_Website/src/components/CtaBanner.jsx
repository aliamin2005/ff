import React from 'react';
import { C, F, R, S, btn, TYPE, SPACE, HOVER } from '../styles/tokens';
import { Icon } from './Icons';

export default function CtaBanner({ onQuote }) {
  return (
    <section style={{ position: 'relative', overflow: 'hidden' }}>
      <img
        src="https://images.unsplash.com/photo-1548785766-b8a1b33b2d30?w=1600&q=85&fit=crop"
        alt="Hot air balloons over Luxor, Egypt"
        loading="lazy"
        style={{ width: '100%', height: 460, objectFit: 'cover', display: 'block' }}
        onLoad={e => e.target.classList.add('loaded')}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(11,37,69,.92) 0%, rgba(11,37,69,.65) 100%)' }} />

      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: `0 ${SPACE[6]}px`,
      }}>
        <div style={{ width: 48, height: 48, borderRadius: R.full, background: 'rgba(201,168,76,.15)', border: '1px solid rgba(201,168,76,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: SPACE[5] }}>
          {Icon.compass({ size: 22, color: C.gold })}
        </div>

        <h2 style={{ fontFamily: F.heading, fontWeight: 800, fontSize: 'clamp(1.9rem, 4vw, 3rem)', letterSpacing: '-.035em', color: '#fff', marginBottom: SPACE[4], maxWidth: 640, lineHeight: 1.15 }}>
          Ready for the Adventure of
          <br />
          <span style={{ color: C.goldLight }}>a Lifetime?</span>
        </h2>

        <p style={{ ...TYPE.lg, color: 'rgba(255,255,255,.6)', maxWidth: 480, marginBottom: SPACE[8], lineHeight: 1.7 }}>
          Let our Egypt specialists craft your perfect itinerary — no booking fees, no obligations, just unforgettable experiences.
        </p>

        <div style={{ display: 'flex', gap: SPACE[3], flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={() => onQuote('individual')} style={{ ...btn.primary('xl') }}
            onMouseEnter={e => { e.currentTarget.style.transform = HOVER.lift; e.currentTarget.style.boxShadow = '0 20px 50px rgba(201,168,76,.55)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = S.gold; }}>
            Get Your Free Quote
          </button>
          <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer"
            style={{ ...btn.ghost('xl') }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.22)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,.12)'}>
            Chat on WhatsApp
          </a>
        </div>

        <div style={{ display: 'flex', gap: SPACE[8], marginTop: SPACE[10], flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { icon: Icon.award, text: 'Ministry of Tourism Licensed' },
            { icon: Icon.star, text: '4.9/5 Average Rating' },
            { icon: Icon.lock, text: 'Secure Booking' },
            { icon: Icon.check, text: 'Free Cancellation' },
          ].map(({ icon, text }) => (
            <span key={text} style={{ ...TYPE.xs, fontWeight: 600, color: 'rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', gap: SPACE[2] }}>
              {icon({ size: 14, color: 'rgba(255,255,255,.5)' })}
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
