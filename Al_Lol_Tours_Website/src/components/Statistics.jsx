import React, { useEffect, useState, useRef } from 'react';
import { C, F, R, S, TYPE, SPACE } from '../styles/tokens';
import { Icon } from './Icons';
import { STATS } from '../data/toursData';

const statIcons = [Icon.award, Icon.plane, Icon.compass, Icon.star];

export default function Statistics() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="reveal" style={{ backgroundColor: C.gray50, padding: `${SPACE[16]} ${SPACE[4]}` }}>
      <style>
        {`
          .stat-card {
            background-color: ${C.white};
            padding: ${SPACE[8]};
            border-radius: ${R.lg};
            text-align: center;
            box-shadow: ${S.sm};
            transition: all 0.3s ease;
          }
          .stat-card:hover {
            transform: translateY(-8px);
            box-shadow: ${S.md};
          }
        `}
      </style>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: SPACE[8] }}>
        {STATS.map((stat, i) => {
          const StatIcon = statIcons[i % statIcons.length];
          return (
            <div key={i} className="stat-card">
              <div style={{ width: 64, height: 64, margin: '0 auto', marginBottom: SPACE[4], backgroundColor: 'rgba(212,175,55,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.gold }}>
                <StatIcon size={32} />
              </div>
              <div style={{ fontFamily: F.heading, fontSize: TYPE.h2.fontSize, color: C.navy, marginBottom: SPACE[2] }}>
                {isVisible ? stat.value : '0'}{stat.suffix}
              </div>
              <div style={{ fontFamily: F.body, fontSize: TYPE.base.fontSize, color: C.gray600 }}>
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
