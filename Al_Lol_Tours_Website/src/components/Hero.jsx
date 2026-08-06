import React, { useState, useEffect } from 'react';
import { C, F, R, S, btn, TYPE, SPACE, HOVER, HEADING } from '../styles/tokens';
import { Icon } from './Icons';
import { HERO_SLIDES } from '../data/toursData';

export default function Hero({ onSearch, onQuote }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [destination, setDestination] = useState('');
  const [tourType, setTourType] = useState('Nile Cruise');
  const [date, setDate] = useState('');
  const [travelers, setTravelers] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    onSearch?.({ destination, tourType, date, travelers });
  };

  const styles = {
    section: {
      position: 'relative',
      width: '100%',
      height: '100vh',
      minHeight: '760px',
      marginTop: '-68px',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
    },
    slideContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      opacity: 0,
      transition: 'opacity 1.1s ease-in-out',
      zIndex: 1,
    },
    activeSlide: {
      opacity: 1,
      zIndex: 2,
    },
    bgImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    video: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(100deg, rgba(6,15,28,0.88) 0%, rgba(10,25,47,0.58) 42%, rgba(10,25,47,0.18) 68%, rgba(0,0,0,0.05) 100%), linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.35) 100%)',
    },
    contentWrapper: {
      position: 'relative',
      zIndex: 10,
      width: '100%',
      maxWidth: '1240px',
      margin: '0 auto',
      padding: `0 ${SPACE[6]}px`,
      display: 'flex',
      flexDirection: 'column',
      gap: SPACE[10],
      marginTop: '72px',
    },
    textContent: {
      maxWidth: '680px',
      display: 'flex',
      flexDirection: 'column',
      gap: SPACE[5],
    },
    pill: {
      alignSelf: 'flex-start',
      display: 'inline-flex',
      alignItems: 'center',
      gap: SPACE[2],
      backgroundColor: 'rgba(201,168,76,0.14)',
      border: `1px solid ${C.goldBorder}`,
      color: C.goldLight,
      padding: `${SPACE[2]}px ${SPACE[4]}px`,
      borderRadius: R.full,
      fontFamily: F.heading,
      fontSize: TYPE.xs.fontSize,
      fontWeight: 700,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
    },
    pillDot: {
      width: 6, height: 6, borderRadius: '50%', backgroundColor: C.gold,
    },
    headline: {
      fontFamily: F.heading,
      fontSize: HEADING.h1.fontSize,
      fontWeight: 800,
      color: '#ffffff',
      lineHeight: HEADING.h1.lineHeight,
      letterSpacing: HEADING.h1.letterSpacing,
      margin: 0,
      textShadow: '0 2px 24px rgba(0,0,0,0.25)',
    },
    headlineAccent: {
      color: C.goldLight,
      fontStyle: 'normal',
    },
    subheading: {
      fontFamily: F.body,
      fontSize: HEADING.body.fontSize,
      color: 'rgba(255,255,255,0.88)',
      lineHeight: 1.6,
      margin: 0,
      maxWidth: '540px',
    },
    btnGroup: {
      display: 'flex',
      gap: SPACE[4],
      marginTop: SPACE[2],
      flexWrap: 'wrap',
    },
    searchCard: {
      backgroundColor: 'rgba(255,255,255,0.98)',
      borderRadius: R.xl,
      boxShadow: '0 30px 60px -12px rgba(6,15,28,0.45), 0 0 0 1px rgba(255,255,255,0.06)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      maxWidth: '920px',
    },
    searchHeader: {
      background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 100%)`,
      color: '#ffffff',
      padding: `${SPACE[3]}px ${SPACE[6]}px`,
      fontFamily: F.heading,
      fontSize: TYPE.sm.fontSize,
      fontWeight: 700,
      letterSpacing: '.02em',
      display: 'flex',
      alignItems: 'center',
      gap: SPACE[2],
    },
    searchBody: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr)) auto',
      gap: SPACE[5],
      padding: SPACE[6],
      alignItems: 'end',
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: SPACE[2],
    },
    label: {
      fontFamily: F.heading,
      fontSize: TYPE.xs.fontSize,
      fontWeight: 700,
      color: C.text600,
      textTransform: 'uppercase',
      letterSpacing: '.06em',
    },
    input: {
      fontFamily: F.body,
      fontSize: TYPE.base.fontSize,
      color: C.navy,
      border: 'none',
      borderBottom: `2px solid ${C.border}`,
      padding: `${SPACE[2]}px 0`,
      background: 'transparent',
      outline: 'none',
      transition: HOVER.transition,
    },
    dots: {
      position: 'absolute',
      right: '4%',
      top: '50%',
      transform: 'translateY(-50%)',
      display: 'flex',
      flexDirection: 'column',
      gap: SPACE[3],
      zIndex: 10,
    },
    statsStrip: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      backgroundColor: 'rgba(6,15,28,0.72)',
      backdropFilter: 'blur(14px)',
      borderTop: `1px solid rgba(255,255,255,0.1)`,
      zIndex: 10,
    },
    statsContainer: {
      maxWidth: '1240px',
      margin: '0 auto',
      padding: `${SPACE[4]}px ${SPACE[6]}px`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: SPACE[5],
    },
    statItem: {
      display: 'flex',
      alignItems: 'center',
      gap: SPACE[3],
      color: '#ffffff',
    },
    statIconWrap: {
      width: 38, height: 38, borderRadius: '50%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: 'rgba(201,168,76,0.14)',
      border: `1px solid ${C.goldBorder}`,
      flexShrink: 0,
    },
    statDivider: {
      width: '1px', height: '32px', backgroundColor: 'rgba(255,255,255,0.12)',
    },
    statText: {
      display: 'flex',
      flexDirection: 'column',
    },
    statValue: {
      fontFamily: F.heading,
      fontSize: TYPE.base.fontSize,
      fontWeight: 700,
      color: '#ffffff',
      lineHeight: 1.2,
    },
    statLabel: {
      fontFamily: F.body,
      fontSize: TYPE.xs.fontSize,
      color: 'rgba(255,255,255,0.62)',
    }
  };

  const slide = HERO_SLIDES[currentSlide] || HERO_SLIDES[0] || {};
  const stats = [
    { icon: <Icon.calendar size={18} color={C.goldLight} />, value: '25+ Years', label: 'Experience' },
    { icon: <Icon.users size={18} color={C.goldLight} />, value: '15,000+', label: 'Happy Travellers' },
    { icon: <Icon.star size={18} color={C.goldLight} filled />, value: '4.9/5', label: 'Average Rating' },
    { icon: <Icon.globe size={18} color={C.goldLight} />, value: '60+', label: 'Destinations' },
    { icon: <Icon.zap size={18} color={C.goldLight} />, value: 'Same Day', label: 'Response Time' }
  ];

  return (
    <>
      <style>{`
        @keyframes heroKenBurns {
          0% { transform: scale(1.06); }
          100% { transform: scale(1); }
        }
        .hero-dot { width: 10px; height: 10px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.55); cursor: pointer; transition: all .25s cubic-bezier(.22,1,.36,1); background: transparent; padding: 0; }
        .hero-dot:hover { border-color: ${C.goldLight}; transform: scale(1.15); }
        .hero-dot--active { background-color: ${C.gold}; border-color: ${C.gold}; width: 10px; height: 24px; border-radius: 6px; }
        .hero-input:focus { border-bottom-color: ${C.gold} !important; }
        .hero-search-btn { height: 100%; }
        @media (max-width: 860px) {
          .hero-stats-strip { display: none; }
          .hero-dots { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-slide-img { animation: none !important; }
        }
      `}</style>
      <section style={styles.section}>
        {HERO_SLIDES.map((s, idx) => (
          <div key={idx} style={{...styles.slideContainer, ...(currentSlide === idx ? styles.activeSlide : {})}}>
            {s.video && currentSlide === idx ? (
              <video style={styles.video} autoPlay muted loop playsInline poster={s.image}>
                <source src={s.video} type="video/mp4" />
              </video>
            ) : (
              <img
                className="hero-slide-img"
                src={s.image}
                alt={s.title}
                style={{
                  ...styles.bgImage,
                  animation: currentSlide === idx ? 'heroKenBurns 8s ease-out forwards' : 'none',
                }}
                loading={idx === 0 ? 'eager' : 'lazy'}
                onLoad={e => e.target.classList.add('loaded')}
              />
            )}
            <div style={styles.overlay} />
          </div>
        ))}

        <div style={styles.contentWrapper}>
          <div style={styles.textContent} className="anim-fadeUp">
            <div style={styles.pill}><span style={styles.pillDot} />{slide.label || 'Luxury Travel'}</div>
            <h1 style={styles.headline}>
              {slide.title || <>Discover <em style={styles.headlineAccent}>Egypt</em></>}
            </h1>
            <p style={styles.subheading}>{slide.subtitle || 'Experience the wonders of the ancient world in unparalleled luxury.'}</p>
            <div style={styles.btnGroup}>
              <button style={btn.primary('lg')} onClick={onQuote}>Plan Your Trip <Icon.arrowRight size={18} /></button>
              <button
                style={{...btn.outline('lg'), borderColor: 'rgba(255,255,255,0.5)', color: '#ffffff', background: 'rgba(255,255,255,0.06)'}}
                onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Destinations
              </button>
            </div>
          </div>

          <form style={styles.searchCard} className="anim-fadeUp d3" onSubmit={handleSearchSubmit}>
            <div style={styles.searchHeader}>
              <Icon.search size={18} color={C.goldLight} /> Find Your Perfect Journey
            </div>
            <div style={styles.searchBody}>
              <div style={styles.inputGroup}>
                <label htmlFor="hero-destination" style={styles.label}>Destination</label>
                <input
                  id="hero-destination"
                  type="text"
                  placeholder="Where to?"
                  className="hero-input"
                  style={styles.input}
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                />
              </div>
              <div style={styles.inputGroup}>
                <label htmlFor="hero-type" style={styles.label}>Type</label>
                <select
                  id="hero-type"
                  className="hero-input"
                  style={styles.input}
                  value={tourType}
                  onChange={e => setTourType(e.target.value)}
                >
                  <option>Nile Cruise</option>
                  <option>Desert Safari</option>
                  <option>City Tour</option>
                </select>
              </div>
              <div style={styles.inputGroup}>
                <label htmlFor="hero-date" style={styles.label}>Date</label>
                <input
                  id="hero-date"
                  type="date"
                  className="hero-input"
                  style={styles.input}
                  value={date}
                  onChange={e => setDate(e.target.value)}
                />
              </div>
              <div style={styles.inputGroup}>
                <label htmlFor="hero-travelers" style={styles.label}>Travelers</label>
                <input
                  id="hero-travelers"
                  type="number"
                  min="1"
                  placeholder="2 Guests"
                  className="hero-input"
                  style={styles.input}
                  value={travelers}
                  onChange={e => setTravelers(e.target.value)}
                />
              </div>
              <button type="submit" className="hero-search-btn" style={btn.primary('md')}>Search Tours</button>
            </div>
          </form>
        </div>

        <div style={styles.dots} className="hero-dots" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={currentSlide === idx}
              className={`hero-dot ${currentSlide === idx ? 'hero-dot--active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div style={styles.statsStrip} className="hero-stats-strip">
          <div style={styles.statsContainer}>
            {stats.map((stat, i) => (
              <React.Fragment key={i}>
                <div style={styles.statItem}>
                  <div style={styles.statIconWrap}>{stat.icon}</div>
                  <div style={styles.statText}>
                    <span style={styles.statValue}>{stat.value}</span>
                    <span style={styles.statLabel}>{stat.label}</span>
                  </div>
                </div>
                {i < stats.length - 1 && <div style={styles.statDivider} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
