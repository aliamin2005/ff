import React from 'react';
import { C, F, R, S, TYPE, SPACE } from '../styles/tokens';
import { Icon } from './Icons';
import { DESTINATIONS } from '../data/toursData';

export default function Destinations({ onSelect }) {
  return (
    <section className="reveal" style={{ padding: `${SPACE[16]} ${SPACE[4]}`, backgroundColor: C.white }}>
      <style>
        {`
          .dest-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: ${SPACE[6]};
            max-width: 1200px;
            margin: 0 auto;
          }
          @media (min-width: 768px) {
            .dest-grid {
              grid-template-columns: repeat(3, 1fr);
            }
            .dest-item:first-child {
              grid-column: span 2;
              grid-row: span 2;
            }
          }
          .dest-item {
            position: relative;
            border-radius: ${R.lg};
            overflow: hidden;
            cursor: pointer;
            aspect-ratio: 4/5;
          }
          .dest-item:first-child {
            aspect-ratio: auto;
            height: 100%;
          }
          .dest-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.6s ease;
          }
          .dest-item:hover .dest-img {
            transform: scale(1.05);
          }
          .dest-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%);
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            padding: ${SPACE[6]};
            color: ${C.white};
          }
          .dest-explore {
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: ${SPACE[2]};
            color: ${C.gold};
            font-family: ${F.heading};
            font-size: ${TYPE.base};
            margin-top: ${SPACE[4]};
          }
          .dest-item:hover .dest-explore {
            opacity: 1;
            transform: translateY(0);
          }
        `}
      </style>
      <div style={{ textAlign: 'center', marginBottom: SPACE[12] }}>
        <h2 style={{ fontFamily: F.heading, fontSize: TYPE.h2.fontSize, color: C.navy, marginBottom: SPACE[4] }}>Iconic Destinations</h2>
        <p style={{ fontFamily: F.body, fontSize: TYPE.lg.fontSize, color: C.gray600, maxWidth: 600, margin: '0 auto' }}>Explore the timeless wonders of Egypt.</p>
      </div>
      <div className="dest-grid">
        {DESTINATIONS.map((dest, i) => (
          <div key={i} className="dest-item" onClick={() => onSelect && onSelect(dest)} role="button" tabIndex={0} aria-label={`Explore ${dest.name}`}>
            <img src={dest.image} alt={dest.name} loading="lazy" className="dest-img" onLoad={e => e.target.classList.add('loaded')} />
            <div className="dest-overlay">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'auto' }}>
                <span style={{ backgroundColor: C.gold, color: C.white, padding: `${SPACE[1]} ${SPACE[3]}`, borderRadius: R.full, fontSize: TYPE.sm.fontSize, fontFamily: F.heading }}>
                  {dest.tourCount} Tours
                </span>
                <span style={{ color: C.white, opacity: 0.8, fontSize: TYPE.h3.fontSize, fontFamily: F.heading }}>{dest.arabicName}</span>
              </div>
              <div>
                <h3 style={{ fontFamily: F.heading, fontSize: TYPE.h3.fontSize, marginBottom: SPACE[2] }}>{dest.name}</h3>
                <p style={{ fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray200, marginBottom: SPACE[3], display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{dest.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[2], fontSize: TYPE.sm.fontSize, color: C.gray300 }}>
                  <Icon.thermometer size={16} color={C.gray300} aria-label="Temperature" /> {dest.temp}
                </div>
                <div className="dest-explore">
                  Explore <Icon.arrowRight size={16} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
