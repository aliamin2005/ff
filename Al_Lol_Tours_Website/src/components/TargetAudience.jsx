import React, { useState } from 'react';
import { Globe, UserCheck, Church, Crown, Briefcase } from 'lucide-react';
import { audiences } from '../data/toursData';

const ICON_MAP = { Globe, UserCheck, Church, Crown, Briefcase };

const BG_IMAGES = [
  "https://images.unsplash.com/photo-1504884790557-80daa3a9b0a5?w=800&q=80",
  "https://images.unsplash.com/photo-1548585741-c4b91d41a6ab?w=800&q=80",
  "https://images.unsplash.com/photo-1529243856184-fd5bb4cf3ad1?w=800&q=80",
  "/images/dahabiya_sailing.jpg",
  "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80",
];

export default function TargetAudience({ onOpenQuote }) {
  const [hover, setHover] = useState(null);

  return (
    <section id="target-audience" style={{ background: '#F8F9FA', padding: '80px 0' }}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-label justify-center">Who We Serve</div>
          <h2 className="font-display text-4xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif', color: '#0B1D35' }}>
            A Tour Style For Every Traveller
          </h2>
          <p className="text-base mx-auto" style={{ color: '#64748B', maxWidth: 520, lineHeight: 1.75 }}>
            We specialise in tailoring Egypt journeys for every style of traveller — from solo adventurers to luxury couples, church groups to B2B travel agencies.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {audiences.map((a, i) => {
            const Icon = ICON_MAP[a.icon] || Globe;
            const isHovered = hover === i;
            return (
              <div
                key={i}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                className="relative overflow-hidden rounded-3xl cursor-pointer flex flex-col transition-all duration-400"
                style={{
                  height: 340,
                  transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'none',
                  boxShadow: isHovered ? '0 24px 56px rgba(11,29,53,.22)' : '0 4px 16px rgba(11,29,53,.08)',
                  border: '1px solid #E8E3DA',
                  transition: 'all .4s cubic-bezier(.22,1,.36,1)',
                }}
              >
                {/* Background image */}
                <img src={BG_IMAGES[i]} alt={a.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
                  style={{ opacity: isHovered ? 1 : 0, transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
                  onError={e => { e.target.style.opacity = 0; }} />

                {/* Gradient overlay */}
                <div className="absolute inset-0 transition-all duration-400"
                     style={{ background: isHovered
                       ? 'linear-gradient(to top, rgba(11,29,53,.95) 0%, rgba(11,29,53,.65) 100%)'
                       : 'linear-gradient(180deg, #fff 0%, #fff 100%)'
                     }} />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full p-6">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300"
                       style={{ background: isHovered ? 'rgba(201,168,76,.2)' : 'rgba(11,29,53,.07)', border: isHovered ? '1.5px solid rgba(201,168,76,.4)' : '1.5px solid transparent' }}>
                    <Icon size={22} style={{ color: isHovered ? '#E8C96D' : '#0B1D35' }} />
                  </div>
                  <span className="pill mb-3" style={{ background: isHovered ? 'rgba(201,168,76,.2)' : '#F1F5F9', color: isHovered ? '#E8C96D' : '#475569', border: isHovered ? '1px solid rgba(201,168,76,.35)' : '1px solid #E2E8F0', fontSize: 10 }}>
                    {a.tag}
                  </span>
                  <h3 className="font-display font-bold text-base leading-snug mb-2 transition-colors duration-300"
                      style={{ fontFamily: 'Playfair Display, serif', color: isHovered ? '#fff' : '#0B1D35' }}>
                    {a.title}
                  </h3>
                  <p className="text-xs font-semibold mb-3 transition-colors duration-300"
                     style={{ color: isHovered ? '#C9A84C' : '#94A3B8' }}>
                    {a.sub}
                  </p>
                  <p className="text-xs leading-relaxed flex-grow transition-colors duration-300"
                     style={{ color: isHovered ? 'rgba(255,255,255,.7)' : '#64748B' }}>
                    {a.desc}
                  </p>

                  {isHovered && (
                    <button
                      onClick={() => onOpenQuote(a.icon === 'Briefcase' ? 'agency' : 'individual')}
                      className="btn btn-primary btn-sm mt-4 justify-center animate-fadeIn"
                      style={{ width: '100%' }}>
                      Request Free Quote
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
