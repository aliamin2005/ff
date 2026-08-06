import React, { useState } from 'react';
import { C, F, R, S, TYPE, SPACE } from '../styles/tokens';
import { Icon } from './Icons';

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: 'fixed', bottom: SPACE[7], right: SPACE[7], zIndex: 990, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: SPACE[3] }}>

      {open && (
        <div style={{
          width: 320, borderRadius: '20px', overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(37,211,102,.2), 0 8px 20px rgba(0,0,0,.1)',
          border: '1px solid rgba(37,211,102,.25)', background: '#fff',
        }} className="anim-fadeDown">
          <div style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', padding: `${SPACE[4]}px ${SPACE[5]}px`, display: 'flex', alignItems: 'center', gap: SPACE[3] }}>
            <div style={{ width: 42, height: 42, borderRadius: R.full, background: 'rgba(255,255,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {Icon.compass({ size: 20, color: '#fff' })}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#fff', fontWeight: 700, ...TYPE.sm, fontFamily: F.heading }}>Al Lol Tours</div>
              <div style={{ ...TYPE.xs, color: 'rgba(255,255,255,.7)', display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 6, height: 6, borderRadius: R.full, background: '#B0FFD0', display: 'inline-block' }} />
                Online · Replies instantly
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"
              style={{ background: 'rgba(255,255,255,.2)', border: 'none', borderRadius: R.full, width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
              {Icon.x({ size: 14, color: '#fff' })}
            </button>
          </div>

          <div style={{ background: '#F0F0F0', padding: SPACE[4] }}>
            <div style={{ background: '#fff', borderRadius: '0 14px 14px 14px', padding: `${SPACE[3]}px ${SPACE[4]}px`, maxWidth: '88%', boxShadow: S.sm }}>
              <p style={{ ...TYPE.sm, color: C.text800, lineHeight: 1.65, margin: 0 }}>
                Ahlan wa sahlan!<br />
                Welcome to <strong>Al Lol Tours</strong><br /><br />
                How can we help plan your Egypt trip?
              </p>
              <div style={{ ...TYPE.xs, color: C.text300, marginTop: SPACE[2] }}>Just now</div>
            </div>
          </div>

          <a href="https://wa.me/201000000000?text=Hi!%20I%20am%20interested%20in%20Egypt%20tours%20and%20Nile%20Cruises."
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: SPACE[2], padding: `${SPACE[4]}px`, background: '#25D366', color: '#fff', fontWeight: 700, ...TYPE.base, textDecoration: 'none', transition: 'background .2s' }}
            onMouseEnter={e => e.currentTarget.style.background = '#128C7E'}
            onMouseLeave={e => e.currentTarget.style.background = '#25D366'}>
            {Icon.messageCircle({ size: 18, color: '#fff' })}
            Open in WhatsApp
          </a>
        </div>
      )}

      <button onClick={() => setOpen(!open)} aria-label={open ? 'Close WhatsApp' : 'Chat on WhatsApp'}
        style={{
          display: 'flex', alignItems: 'center', gap: SPACE[2],
          padding: open ? `${SPACE[3]+2}px` : `${SPACE[3]+2}px ${SPACE[6]}px`,
          borderRadius: R.full, background: 'linear-gradient(135deg, #25D366, #128C7E)',
          border: 'none', color: '#fff', fontWeight: 700, ...TYPE.sm,
          cursor: 'pointer', fontFamily: F.heading,
          boxShadow: '0 8px 32px rgba(37,211,102,.4)',
          transition: 'all .3s cubic-bezier(.22,1,.36,1)',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(37,211,102,.5)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(37,211,102,.4)'; }}>
        {open ? Icon.x({ size: 18, color: '#fff' }) : Icon.messageCircle({ size: 18, color: '#fff' })}
        {!open && <span>WhatsApp Us</span>}
      </button>
    </div>
  );
}
