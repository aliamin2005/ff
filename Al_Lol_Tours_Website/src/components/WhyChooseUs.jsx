import React, { useState } from 'react';
import { C, F, R, S, TYPE, SPACE, HOVER } from '../styles/tokens';
import { Icon } from './Icons';
import { WHY_US } from '../data/toursData';

const icons = [Icon.award, Icon.creditCard, Icon.headphones, Icon.shield, Icon.edit, Icon.compass];

export default function WhyChooseUs() {
  return (
    <section className="reveal" style={{ backgroundColor: C.navy, color: C.white, padding: `${SPACE[16]} ${SPACE[4]}`, position: 'relative' }}>
      <style>
        {`
          .why-us-card {
            background-color: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: ${R.lg};
            padding: ${SPACE[8]};
            transition: all 0.3s ease;
            cursor: pointer;
          }
          .why-us-card:hover {
            border-color: ${C.gold};
            transform: translateY(-4px);
          }
        `}
      </style>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.05, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: SPACE[12] }}>
          <h2 style={{ fontFamily: F.heading, fontSize: TYPE.h2.fontSize, marginBottom: SPACE[4] }}>Why Choose Us</h2>
          <p style={{ fontFamily: F.body, fontSize: TYPE.lg.fontSize, color: C.gray200, maxWidth: 600, margin: '0 auto' }}>Experience the ultimate luxury travel in Egypt with our premium services.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: SPACE[8] }}>
          {WHY_US.map((item, i) => {
            const ItemIcon = icons[i % icons.length];
            return (
              <div key={i} className="why-us-card">
                <div style={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: 'rgba(212,175,55,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: SPACE[6] }}>
                  <ItemIcon size={24} color={C.gold} aria-hidden="true" />
                </div>
                <h3 style={{ fontFamily: F.heading, fontSize: TYPE.h4.fontSize, marginBottom: SPACE[3] }}>{item.title}</h3>
                <p style={{ fontFamily: F.body, fontSize: TYPE.base.fontSize, color: C.gray300, lineHeight: 1.6 }}>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
