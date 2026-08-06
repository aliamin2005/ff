import React, { useState } from 'react';
import { C, F, R, S, TYPE, SPACE } from '../styles/tokens';
import { Icon } from './Icons';
import { TESTIMONIALS } from '../data/toursData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section className="reveal" style={{ padding: `${SPACE[16]} ${SPACE[4]}`, backgroundColor: C.white, overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: SPACE[12] }}>
          <h2 style={{ fontFamily: F.heading, fontSize: TYPE.h2.fontSize, color: C.navy, marginBottom: SPACE[4] }}>Guest Experiences</h2>
          <p style={{ fontFamily: F.body, fontSize: TYPE.lg.fontSize, color: C.gray600, maxWidth: 600, margin: '0 auto' }}>Hear from our travelers about their unforgettable journeys.</p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[8], '@media (minWidth: 768px)': { flexDirection: 'row', alignItems: 'center' } }}>
          <style>
            {`
              .testi-layout {
                display: flex;
                flex-direction: column;
                gap: ${SPACE[8]};
              }
              @media (min-width: 768px) {
                .testi-layout {
                  flex-direction: row;
                  align-items: center;
                }
              }
              .thumbnail {
                width: 48px;
                height: 48px;
                border-radius: 50%;
                object-fit: cover;
                cursor: pointer;
                transition: all 0.2s ease;
                border: 2px solid transparent;
              }
              .thumbnail.active {
                border-color: ${C.gold};
                transform: scale(1.1);
              }
            `}
          </style>
          
          <div className="testi-layout">
            <div style={{ flex: '0 0 40%', position: 'relative', borderRadius: R.xl, overflow: 'hidden', aspectRatio: '4/5' }}>
              <img src={activeTestimonial.image} alt={activeTestimonial.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onLoad={e => e.target.classList.add('loaded')} />
              <div style={{ position: 'absolute', bottom: SPACE[4], left: SPACE[4], backgroundColor: C.white, padding: `${SPACE[2]} ${SPACE[4]}`, borderRadius: R.full, display: 'flex', alignItems: 'center', gap: SPACE[2], boxShadow: S.md }}>
                <Icon.check size={16} color={C.gold} aria-hidden="true" />
                <span style={{ fontFamily: F.heading, fontSize: TYPE.sm.fontSize, color: C.navy }}>Verified Booking</span>
              </div>
            </div>
            
            <div style={{ flex: '1', padding: SPACE[8] }}>
              <div style={{ display: 'flex', gap: SPACE[1], color: C.gold, marginBottom: SPACE[6] }}>
                {[...Array(activeTestimonial.rating || 5)].map((_, i) => <Icon.star key={i} size={24} filled />)}
              </div>
              <blockquote style={{ position: 'relative', margin: 0, marginBottom: SPACE[8] }}>
                <span style={{ position: 'absolute', top: -20, left: -20, fontSize: 80, color: C.gray100, fontFamily: 'serif', zIndex: -1, lineHeight: 1 }}>"</span>
                <p style={{ fontFamily: F.body, fontStyle: 'italic', fontSize: TYPE.xl.fontSize, color: C.navy, lineHeight: 1.6, zIndex: 1, position: 'relative' }}>
                  {activeTestimonial.text}
                </p>
              </blockquote>
              <div style={{ marginBottom: SPACE[8] }}>
                <h4 style={{ fontFamily: F.heading, fontSize: TYPE.h4.fontSize, color: C.navy, marginBottom: SPACE[1] }}>{activeTestimonial.name}</h4>
                <p style={{ fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray500 }}>{activeTestimonial.location} • {activeTestimonial.tourName}</p>
              </div>
              
              <div style={{ display: 'flex', gap: SPACE[3] }}>
                {TESTIMONIALS.map((t, i) => (
                  <button key={i} onClick={() => setActiveIndex(i)} aria-label={`View testimonial from ${t.name}`} style={{ background: 'none', border: 'none', padding: 0 }}>
                    <img src={t.image} alt="" className={`thumbnail ${i === activeIndex ? 'active' : ''}`} loading="lazy" onLoad={e => e.target.classList.add('loaded')} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
