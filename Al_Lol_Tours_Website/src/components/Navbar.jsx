import React, { useState, useEffect } from 'react';
import { C, F, R, S, btn, TYPE, SPACE, HOVER } from '../styles/tokens';
import { Icon } from './Icons';
import { NAV_LINKS } from '../data/toursData';

export default function Navbar({ lang, setLang, currency, setCurrency, onQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const styles = {
    header: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      backgroundColor: scrolled ? '#ffffff' : 'transparent',
      boxShadow: scrolled ? S.md : 'none',
    },
    topBar: {
      backgroundColor: C.navy,
      color: '#ffffff',
      padding: '8px 5%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: TYPE.xs.fontSize,
      fontFamily: F.body,
    },
    topLinks: {
      display: 'flex',
      gap: SPACE[4],
      alignItems: 'center',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: SPACE[1],
      color: '#ffffff',
      textDecoration: 'none',
    },
    mainNav: {
      padding: scrolled ? `${SPACE[3]} 5%` : `${SPACE[4]} 5%`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      transition: 'padding 0.3s ease',
    },
    logoContainer: {
      textDecoration: 'none',
      display: 'flex',
      flexDirection: 'column',
    },
    logoTitle: {
      fontFamily: F.heading,
      fontSize: TYPE.xl.fontSize,
      fontWeight: 800,
      color: scrolled ? C.navy : '#ffffff',
      margin: 0,
      letterSpacing: '1px',
    },
    logoAccent: {
      color: C.gold,
    },
    logoSubtitle: {
      fontFamily: F.body,
      fontSize: TYPE.xs.fontSize,
      color: scrolled ? C.gray : 'rgba(255,255,255,0.8)',
      textTransform: 'uppercase',
      letterSpacing: '2px',
      margin: 0,
    },
    desktopNav: {
      display: 'flex',
      alignItems: 'center',
      gap: SPACE[6],
      '@media (max-width: 900px)': {
        display: 'none',
      },
    },
    navLink: {
      fontFamily: F.heading,
      fontSize: TYPE.sm.fontSize,
      fontWeight: 600,
      color: scrolled ? C.navy : '#ffffff',
      textDecoration: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: SPACE[1],
      transition: HOVER.transition,
    },
    dropdown: {
      position: 'absolute',
      top: '100%',
      left: 0,
      backgroundColor: '#ffffff',
      boxShadow: S.lg,
      borderRadius: R.md,
      padding: SPACE[4],
      display: destDropdownOpen ? 'grid' : 'none',
      gridTemplateColumns: '1fr 1fr',
      gap: SPACE[3],
      minWidth: '300px',
    },
    dropdownItem: {
      fontFamily: F.body,
      fontSize: TYPE.sm.fontSize,
      color: C.navy,
      textDecoration: 'none',
      padding: `${SPACE[2]} ${SPACE[3]}`,
      borderRadius: R.sm,
      display: 'flex',
      alignItems: 'center',
      gap: SPACE[2],
      transition: HOVER.transition,
    },
    controls: {
      display: 'flex',
      alignItems: 'center',
      gap: SPACE[4],
    },
    selectors: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: scrolled ? C.lightGray : 'rgba(255,255,255,0.1)',
      borderRadius: R.full,
      padding: `${SPACE[1]} ${SPACE[3]}`,
      gap: SPACE[3],
    },
    selectorBtn: {
      background: 'none',
      border: 'none',
      fontFamily: F.heading,
      fontSize: TYPE.xs.fontSize,
      fontWeight: 600,
      color: scrolled ? C.navy : '#ffffff',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: SPACE[1],
    },
    hamburgerBtn: {
      background: 'none',
      border: 'none',
      color: scrolled ? C.navy : '#ffffff',
      cursor: 'pointer',
      padding: SPACE[2],
      display: 'none', // Overridden by CSS class below
    },
  };

  const destinations = ['Cairo', 'Luxor', 'Aswan', 'Hurghada', 'Alexandria', 'Siwa Oasis'];

  return (
    <>
      <style>{`
        .desktop-nav { display: flex; }
        .hamburger-btn { display: none; }
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
        .dropdown-item:hover { background-color: ${C.lightGray}; color: ${C.gold} !important; }
      `}</style>
      <header style={styles.header}>
        <div style={styles.topBar}>
          <div>
            <span style={{ fontWeight: 600, color: C.gold }}>24/7 Support</span> | SLA: &lt; 2 hours response
          </div>
          <div style={styles.topLinks}>
            <a href="tel:+1234567890" style={styles.contactItem} aria-label="Call us">
              <Icon.phone size={14} color={C.gold} /> +1 (234) 567-890
            </a>
            <a href="mailto:info@alloltours.com" style={styles.contactItem} aria-label="Email us">
              <Icon.mail size={14} color={C.gold} /> info@alloltours.com
            </a>
          </div>
        </div>
        
        <div style={styles.mainNav}>
          <a href="/" style={styles.logoContainer}>
            <h1 style={styles.logoTitle}>AL LOL <span style={styles.logoAccent}>TOURS</span></h1>
            <p style={styles.logoSubtitle}>Egypt Nile Cruises</p>
          </a>

          <nav className="desktop-nav" style={styles.desktopNav}>
            {NAV_LINKS?.map((link, i) => (
              <div key={i} style={{ position: 'relative' }} 
                   onMouseEnter={() => link.name === 'Destinations' && setDestDropdownOpen(true)}
                   onMouseLeave={() => link.name === 'Destinations' && setDestDropdownOpen(false)}>
                <a href={link.path} style={styles.navLink}>
                  {link.name}
                  {link.name === 'Destinations' && <Icon.chevronDown size={14} />}
                </a>
                
                {link.name === 'Destinations' && (
                  <div style={styles.dropdown}>
                    {destinations.map(dest => (
                      <a key={dest} href={`#${dest.toLowerCase()}`} style={styles.dropdownItem} className="dropdown-item">
                        <Icon.mapPin size={14} color={C.gold} /> {dest}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div style={styles.controls} className="desktop-nav">
            <div style={styles.selectors}>
              <button style={styles.selectorBtn} onClick={() => setLang(lang === 'EN' ? 'FR' : 'EN')}>
                {lang} <Icon.chevronDown size={12} />
              </button>
              <div style={{ width: '1px', height: '12px', backgroundColor: scrolled ? C.gray : 'rgba(255,255,255,0.3)' }} />
              <button style={styles.selectorBtn} onClick={() => setCurrency(currency === 'USD' ? 'EUR' : 'USD')}>
                {currency} <Icon.chevronDown size={12} />
              </button>
            </div>
            
            <button style={btn.primary('sm')} onClick={onQuote}>
              Get Free Quote
            </button>
          </div>

          <button className="hamburger-btn" style={styles.hamburgerBtn} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <Icon.x size={24} /> : <Icon.menu size={24} />}
          </button>
        </div>
      </header>
    </>
  );
}
