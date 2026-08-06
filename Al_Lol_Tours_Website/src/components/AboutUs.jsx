import React from 'react';
import { C, F, R, S, TYPE, SPACE } from '../styles/tokens';
import { Icon } from './Icons';

export default function AboutUs() {
  const credentials = [
    { icon: Icon.award, text: 'Ministry Approved' },
    { icon: Icon.plane, text: 'IATA Certified' },
    { icon: Icon.star, text: 'TripAdvisor Winner' },
    { icon: Icon.globe, text: '60+ Countries' }
  ];

  const team = [
    { name: 'Ahmed Hassan', role: 'Lead Egyptologist', img: 'https://images.unsplash.com/photo-1566492031523-0564eb070bb0?auto=format&fit=crop&q=80&w=400' },
    { name: 'Sarah Mansour', role: 'Travel Director', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
    { name: 'Omar Youssef', role: 'Operations Manager', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' }
  ];

  return (
    <section className="reveal" style={{ padding: `${SPACE[16]} ${SPACE[4]}`, backgroundColor: C.gray50, overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <style>
          {`
            .about-layout {
              display: grid;
              gap: ${SPACE[12]};
              grid-template-columns: 1fr;
            }
            @media (min-width: 968px) {
              .about-layout {
                grid-template-columns: 1fr 1fr;
                align-items: center;
              }
            }
            .img-stack {
              position: relative;
              height: 500px;
            }
            .img-main {
              position: absolute;
              top: 0;
              left: 0;
              width: 80%;
              height: 80%;
              object-fit: cover;
              border-radius: ${R.lg};
              box-shadow: ${S.lg};
            }
            .img-sub {
              position: absolute;
              bottom: 0;
              right: 0;
              width: 60%;
              height: 60%;
              object-fit: cover;
              border-radius: ${R.lg};
              box-shadow: ${S.lg};
              border: 8px solid ${C.gray50};
            }
            .experience-badge {
              position: absolute;
              top: ${SPACE[8]};
              right: ${SPACE[8]};
              background: ${C.gold};
              color: ${C.white};
              width: 100px;
              height: 100px;
              border-radius: 50%;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              text-align: center;
              box-shadow: ${S.md};
              z-index: 2;
            }
            .team-card {
              background: ${C.white};
              border-radius: ${R.lg};
              overflow: hidden;
              box-shadow: ${S.sm};
              transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            .team-card:hover {
              transform: translateY(-8px);
              box-shadow: ${S.lg};
            }
          `}
        </style>
        
        <div className="about-layout" style={{ marginBottom: SPACE[16] }}>
          <div className="img-stack">
            <img src="https://images.unsplash.com/photo-1605417646487-1bebfb634833?auto=format&fit=crop&q=80&w=800" alt="Pyramids" className="img-main" loading="lazy" onLoad={e => e.target.classList.add('loaded')} />
            <img src="https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&q=80&w=600" alt="Nile River" className="img-sub" loading="lazy" onLoad={e => e.target.classList.add('loaded')} />
            <div className="experience-badge">
              <span style={{ fontFamily: F.heading, fontSize: TYPE.h3.fontSize, lineHeight: 1 }}>25+</span>
              <span style={{ fontFamily: F.body, fontSize: TYPE.xs.fontSize }}>Years<br/>Experience</span>
            </div>
          </div>
          
          <div>
            <h2 style={{ fontFamily: F.heading, fontSize: TYPE.h2.fontSize, color: C.navy, marginBottom: SPACE[6] }}>Crafting Unforgettable Egyptian Journeys</h2>
            <p style={{ fontFamily: F.body, fontSize: TYPE.lg.fontSize, color: C.gray600, marginBottom: SPACE[4], lineHeight: 1.6 }}>
              For over two decades, we have been the premier choice for luxury travel in Egypt. Our deep-rooted local connections and unwavering commitment to excellence ensure that every journey we craft is extraordinary.
            </p>
            <p style={{ fontFamily: F.body, fontSize: TYPE.base.fontSize, color: C.gray600, marginBottom: SPACE[8], lineHeight: 1.6 }}>
              We believe in more than just sightseeing; we believe in cultural immersion, exclusive access, and personalized service that turns a vacation into a once-in-a-lifetime experience.
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: SPACE[4] }}>
              {credentials.map((cred, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: SPACE[3] }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'rgba(212,175,55,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <cred.icon size={20} color={C.gold} aria-hidden="true" />
                  </div>
                  <span style={{ fontFamily: F.heading, fontSize: TYPE.sm.fontSize, color: C.navy }}>{cred.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div style={{ textAlign: 'center', marginBottom: SPACE[10] }}>
            <h3 style={{ fontFamily: F.heading, fontSize: TYPE.h3.fontSize, color: C.navy, marginBottom: SPACE[2] }}>Meet Our Experts</h3>
            <p style={{ fontFamily: F.body, fontSize: TYPE.base.fontSize, color: C.gray600 }}>The passionate team behind your perfect journey.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: SPACE[8] }}>
            {team.map((member, i) => (
              <div key={i} className="team-card">
                <img src={member.img} alt={member.name} style={{ width: '100%', height: 300, objectFit: 'cover' }} loading="lazy" onLoad={e => e.target.classList.add('loaded')} />
                <div style={{ padding: SPACE[6], textAlign: 'center' }}>
                  <h4 style={{ fontFamily: F.heading, fontSize: TYPE.h4.fontSize, color: C.navy, marginBottom: SPACE[1] }}>{member.name}</h4>
                  <p style={{ fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gold }}>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
