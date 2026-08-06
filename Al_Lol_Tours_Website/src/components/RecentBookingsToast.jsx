import React, { useState, useEffect } from 'react';
import { C, F, R, S, TYPE, SPACE } from '../styles/tokens';
import { RECENT_BOOKINGS } from '../data/toursData';
import { Icon } from './Icons';

export default function RecentBookingsToast() {
  const [idx,     setIdx]     = useState(0);
  const [visible, setVisible] = useState(false);
  const [show,    setShow]    = useState(false);

  useEffect(() => {
    const delay = setTimeout(() => { setShow(true); setVisible(true); }, 6000);
    return () => clearTimeout(delay);
  }, []);

  useEffect(() => {
    if (!show) return;
    const t = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setIdx(p => (p + 1) % RECENT_BOOKINGS.length); setVisible(true); }, 500);
    }, 6000);
    return () => clearInterval(t);
  }, [show]);

  if (!show) return null;
  const b = RECENT_BOOKINGS[idx];

  return (
    <div style={{
      position: 'fixed', bottom: 100, left: SPACE[5], zIndex: 980,
      opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(10px)',
      transition: 'all .45s cubic-bezier(.22,1,.36,1)',
      maxWidth: 300,
    }}>
      <div style={{
        background: '#fff', borderRadius: R.xl, padding: `${SPACE[3]}px ${SPACE[4]}px`,
        display: 'flex', alignItems: 'center', gap: SPACE[3],
        boxShadow: S.xl, border: `1px solid ${C.border}`,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: R.full, flexShrink: 0,
          background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {Icon.plane({ size: 16, color: C.navy })}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...TYPE.xs, fontWeight: 700, color: C.text800, display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: R.full, background: '#22C55E', flexShrink: 0, display: 'inline-block' }} />
            {b.name}
          </div>
          <div style={{ ...TYPE.xs, color: C.text400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.from}</div>
          <div style={{ ...TYPE.xs, color: C.gold, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.tour}</div>
          <div style={{ ...TYPE.xs, color: C.text300, marginTop: 1 }}>{b.ago}</div>
        </div>
        <button onClick={() => setShow(false)} aria-label="Dismiss notification"
          style={{ background: C.bg, border: 'none', borderRadius: R.full, width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
          {Icon.x({ size: 12, color: C.text400 })}
        </button>
      </div>
    </div>
  );
}
