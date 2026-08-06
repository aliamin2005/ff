import React, { useState, useEffect } from 'react';
import { C, F, R, S, btn, TYPE, SPACE, HOVER, INPUT, INPUT_FOCUS, INPUT_ERROR, INPUT_SUCCESS } from '../styles/tokens';
import { Icon } from './Icons';
import { SYMBOL, RATE } from '../data/toursData';

export default function TourDetailsModal({ tour, currency = 'USD', onClose, onQuote }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [openDay, setOpenDay] = useState(0);

  // Form State
  const [guests, setGuests] = useState({ adults: 2, children: 0 });
  const [date, setDate] = useState('');
  const [type, setType] = useState('Individual'); // Individual or Agency
  const [contact, setContact] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Lock body scroll
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  if (!tour) return null;

  const sym = SYMBOL[currency] || '$';
  const r = RATE[currency] || 1;

  const basePrice = tour.price * r;
  const adultsTotal = basePrice * guests.adults;
  const childrenTotal = (basePrice * 0.5) * guests.children;
  const subtotal = adultsTotal + childrenTotal;
  const fee = subtotal * 0.1;
  const total = subtotal + fee;

  const validate = () => {
    const err = {};
    if (!date) err.date = 'Please select a date';
    if (!contact.name) err.name = 'Name is required';
    if (!contact.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) err.email = 'Valid email required';
    if (!contact.phone) err.phone = 'Phone number is required';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !date) {
      setErrors({ ...errors, date: 'Please select a date' });
      return;
    }
    if (step === 2 && !validate()) return;
    setStep(step + 1);
  };

  const handleSubmit = () => {
    setLoading(true);
    // simulate api
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  const getInputStyle = (field) => {
    let base = { ...INPUT, width: '100%', boxSizing: 'border-box' };
    if (errors[field]) return { ...base, ...INPUT_ERROR };
    if (contact[field]) return { ...base, ...INPUT_SUCCESS };
    return base;
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)'
    }}>
      <div style={{
        backgroundColor: C.white, width: '100%', maxWidth: 1000, maxHeight: '90vh',
        borderRadius: R.xl, overflow: 'hidden', display: 'flex', flexDirection: 'column',
        position: 'relative', boxShadow: S.xl
      }}>
        
        {/* Header / Close */}
        <button 
          aria-label="Close modal"
          onClick={onClose}
          style={{
            position: 'absolute', top: SPACE[4], right: SPACE[4], zIndex: 10,
            background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%',
            width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: S.sm, transition: HOVER.transition
          }}
        >
          <Icon.x size={20} color={C.navy} />
        </button>

        {success ? (
          <div style={{ padding: SPACE[12], textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: '#D1FAE5', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: SPACE[6] }}>
              <Icon.check size={32} color="#059669" />
            </div>
            <h2 style={{ fontFamily: F.heading, fontSize: TYPE['3xl'].fontSize, color: C.navy, marginBottom: SPACE[2] }}>Booking Confirmed!</h2>
            <p style={{ fontFamily: F.body, color: C.gray, fontSize: TYPE.lg.fontSize, marginBottom: SPACE[8] }}>
              Thank you, {contact.name}. We've sent the details to {contact.email}.
            </p>
            <div style={{ backgroundColor: '#F8FAFC', padding: SPACE[6], borderRadius: R.lg, width: '100%', maxWidth: 400, textAlign: 'left', marginBottom: SPACE[8] }}>
              <div style={{ marginBottom: SPACE[2], fontFamily: F.body, color: C.navy, fontWeight: 600 }}>{tour.title}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: F.body, color: C.gray, fontSize: TYPE.sm.fontSize, marginBottom: SPACE[1] }}>
                <span>Date:</span> <span>{date}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: F.body, color: C.gray, fontSize: TYPE.sm.fontSize, marginBottom: SPACE[1] }}>
                <span>Guests:</span> <span>{guests.adults} Adults{guests.children > 0 ? `, ${guests.children} Children` : ''}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: F.body, color: C.navy, fontWeight: 700, marginTop: SPACE[2], paddingTop: SPACE[2], borderTop: '1px solid #E2E8F0' }}>
                <span>Total:</span> <span>{sym}{total.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={onClose} style={btn.primary('lg')}>Done</button>
          </div>
        ) : (
          <>
            {/* Progress Bar */}
            <div style={{ display: 'flex', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', padding: `${SPACE[4]}px ${SPACE[6]}px` }}>
              {['Trip Details', 'Your Info', 'Review'].map((label, idx) => {
                const stepNum = idx + 1;
                const isActive = step >= stepNum;
                return (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <div style={{ 
                      width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      backgroundColor: isActive ? C.gold : '#E2E8F0', color: isActive ? C.white : C.gray,
                      fontFamily: F.body, fontSize: TYPE.xs.fontSize, fontWeight: 600
                    }}>
                      {step > stepNum ? <Icon.check size={14} color={C.white} /> : stepNum}
                    </div>
                    <span style={{ fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: isActive ? C.navy : C.gray, fontWeight: isActive ? 600 : 400, marginLeft: SPACE[2] }}>
                      {label}
                    </span>
                    {idx < 2 && <div style={{ flex: 1, height: 1, backgroundColor: step > stepNum ? C.gold : '#E2E8F0', margin: `0 ${SPACE[4]}px` }} />}
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', flex: 1, overflow: 'hidden', flexDirection: 'row' }}>
              
              {/* Left Content */}
              <div style={{ flex: 2, overflowY: 'auto', borderRight: '1px solid #E2E8F0' }}>
                {/* Hero */}
                <div style={{ position: 'relative', height: 200 }}>
                  <img src={tour.image} alt={tour.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onLoad={e => e.target.classList.add('loaded')} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }} />
                  <div style={{ position: 'absolute', bottom: SPACE[4], left: SPACE[6], right: SPACE[6], color: C.white }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[2], marginBottom: SPACE[1], fontSize: TYPE.sm.fontSize, fontFamily: F.body }}>
                      <Icon.mapPin size={14} /> {tour.location} &bull; <Icon.clock size={14} /> {tour.duration}
                    </div>
                    <h2 style={{ fontFamily: F.heading, fontSize: TYPE['2xl'].fontSize, margin: 0 }}>{tour.title}</h2>
                  </div>
                </div>

                <div style={{ padding: SPACE[6] }}>
                  {/* Overview */}
                  <h3 style={{ fontFamily: F.heading, fontSize: TYPE.lg.fontSize, color: C.navy, marginBottom: SPACE[2] }}>Overview</h3>
                  <p style={{ fontFamily: F.body, color: C.gray, fontSize: TYPE.sm.fontSize, lineHeight: 1.6, marginBottom: SPACE[6] }}>
                    {tour.summary}
                  </p>

                  {/* Highlights Grid */}
                  <h3 style={{ fontFamily: F.heading, fontSize: TYPE.lg.fontSize, color: C.navy, marginBottom: SPACE[3] }}>Highlights</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: SPACE[3], marginBottom: SPACE[6] }}>
                    {tour.highlights?.map((hl, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: SPACE[2], fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray }}>
                        <Icon.check size={16} color={C.gold} style={{ flexShrink: 0, marginTop: 2 }} />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>

                  {/* Itinerary Accordion */}
                  {tour.itinerary && (
                    <>
                      <h3 style={{ fontFamily: F.heading, fontSize: TYPE.lg.fontSize, color: C.navy, marginBottom: SPACE[3] }}>Itinerary</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[2], marginBottom: SPACE[6] }}>
                        {tour.itinerary.map((day, i) => (
                          <div key={i} style={{ border: '1px solid #E2E8F0', borderRadius: R.md, overflow: 'hidden' }}>
                            <button 
                              onClick={() => setOpenDay(openDay === i ? -1 : i)}
                              style={{ 
                                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                padding: SPACE[4], backgroundColor: openDay === i ? '#F8FAFC' : C.white, border: 'none',
                                cursor: 'pointer', fontFamily: F.heading, fontSize: TYPE.md.fontSize, color: C.navy, fontWeight: 600
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[3] }}>
                                <span style={{ backgroundColor: C.gold, color: C.white, padding: '2px 8px', borderRadius: R.sm, fontSize: TYPE.xs.fontSize }}>Day {i + 1}</span>
                                {day.title}
                              </div>
                              {openDay === i ? <Icon.chevronDown size={20} color={C.gray} /> : <Icon.chevronRight size={20} color={C.gray} />}
                            </button>
                            {openDay === i && (
                              <div style={{ padding: `${SPACE[2]}px ${SPACE[4]}px ${SPACE[4]}px`, fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray, borderTop: '1px solid #E2E8F0' }}>
                                {day.description}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* Includes / Excludes */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: SPACE[6] }}>
                    <div>
                      <h4 style={{ fontFamily: F.heading, fontSize: TYPE.md.fontSize, color: C.navy, marginBottom: SPACE[2] }}>Included</h4>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: SPACE[1] }}>
                        {tour.included?.map((inc, i) => (
                          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: SPACE[2], fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray }}>
                            <Icon.check size={14} color="#059669" style={{ flexShrink: 0, marginTop: 3 }} /> {inc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 style={{ fontFamily: F.heading, fontSize: TYPE.md.fontSize, color: C.navy, marginBottom: SPACE[2] }}>Excluded</h4>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: SPACE[1] }}>
                        {tour.excluded?.map((exc, i) => (
                          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: SPACE[2], fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray }}>
                            <Icon.x size={14} color="#EF4444" style={{ flexShrink: 0, marginTop: 3 }} /> {exc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Sidebar (Forms & Pricing) */}
              <div style={{ flex: 1, backgroundColor: '#F8FAFC', padding: SPACE[6], display: 'flex', flexDirection: 'column' }}>
                
                <div style={{ flex: 1, overflowY: 'auto' }}>
                  {step === 1 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[4] }}>
                      <h3 style={{ fontFamily: F.heading, fontSize: TYPE.lg.fontSize, color: C.navy }}>Configure Trip</h3>
                      
                      {/* Type Toggle */}
                      <div style={{ display: 'flex', backgroundColor: C.white, borderRadius: R.md, padding: 4, border: '1px solid #E2E8F0' }}>
                        {['Individual', 'Agency'].map(t => (
                          <button
                            key={t}
                            onClick={() => setType(t)}
                            style={{
                              flex: 1, padding: `${SPACE[2]}px 0`, border: 'none', borderRadius: R.sm,
                              backgroundColor: type === t ? C.navy : 'transparent',
                              color: type === t ? C.white : C.gray,
                              fontFamily: F.body, fontSize: TYPE.sm.fontSize, fontWeight: 500, cursor: 'pointer',
                              transition: HOVER.transition
                            }}
                          >
                            {t}
                          </button>
                        ))}
                      </div>

                      {/* Date Picker */}
                      <div>
                        <label style={{ display: 'block', fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.navy, fontWeight: 600, marginBottom: SPACE[1] }}>Select Date</label>
                        <div style={{ position: 'relative' }}>
                          <span style={{ position: 'absolute', left: SPACE[3], top: '50%', transform: 'translateY(-50%)', color: C.gray }}><Icon.calendar size={16} /></span>
                          <input 
                            type="date" 
                            value={date} 
                            onChange={e => { setDate(e.target.value); setErrors({...errors, date: null}); }}
                            style={{ ...getInputStyle('date'), paddingLeft: SPACE[9] }} 
                          />
                        </div>
                        {errors.date && <span style={{ fontFamily: F.body, fontSize: TYPE.xs.fontSize, color: '#EF4444' }}>{errors.date}</span>}
                      </div>

                      {/* Guests */}
                      <div>
                        <label style={{ display: 'block', fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.navy, fontWeight: 600, marginBottom: SPACE[1] }}>Guests</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[2], backgroundColor: C.white, padding: SPACE[3], borderRadius: R.md, border: '1px solid #E2E8F0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.navy }}>Adults</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[3] }}>
                              <button onClick={() => setGuests(g => ({...g, adults: Math.max(1, g.adults - 1)}))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #E2E8F0', backgroundColor: C.white, cursor: 'pointer' }}>-</button>
                              <span style={{ fontFamily: F.body, fontSize: TYPE.sm.fontSize, width: 20, textAlign: 'center' }}>{guests.adults}</span>
                              <button onClick={() => setGuests(g => ({...g, adults: g.adults + 1}))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #E2E8F0', backgroundColor: C.white, cursor: 'pointer' }}>+</button>
                            </div>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.navy }}>Children <span style={{ fontSize: TYPE.xs.fontSize, color: C.gray }}>(Age 2-12)</span></span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[3] }}>
                              <button onClick={() => setGuests(g => ({...g, children: Math.max(0, g.children - 1)}))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #E2E8F0', backgroundColor: C.white, cursor: 'pointer' }}>-</button>
                              <span style={{ fontFamily: F.body, fontSize: TYPE.sm.fontSize, width: 20, textAlign: 'center' }}>{guests.children}</span>
                              <button onClick={() => setGuests(g => ({...g, children: g.children + 1}))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #E2E8F0', backgroundColor: C.white, cursor: 'pointer' }}>+</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[4] }}>
                      <h3 style={{ fontFamily: F.heading, fontSize: TYPE.lg.fontSize, color: C.navy }}>Your Details</h3>
                      
                      <div>
                        <label style={{ display: 'block', fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.navy, fontWeight: 600, marginBottom: SPACE[1] }}>Full Name</label>
                        <div style={{ position: 'relative' }}>
                          <span style={{ position: 'absolute', left: SPACE[3], top: '50%', transform: 'translateY(-50%)', color: C.gray }}><Icon.users size={16} /></span>
                          <input 
                            type="text" 
                            placeholder="John Doe"
                            value={contact.name} 
                            onChange={e => { setContact({...contact, name: e.target.value}); setErrors({...errors, name: null}); }}
                            style={{ ...getInputStyle('name'), paddingLeft: SPACE[9], paddingRight: SPACE[8] }} 
                          />
                          {contact.name && !errors.name && <span style={{ position: 'absolute', right: SPACE[3], top: '50%', transform: 'translateY(-50%)' }}><Icon.check size={16} color="#059669" /></span>}
                        </div>
                        {errors.name && <span style={{ fontFamily: F.body, fontSize: TYPE.xs.fontSize, color: '#EF4444' }}>{errors.name}</span>}
                      </div>

                      <div>
                        <label style={{ display: 'block', fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.navy, fontWeight: 600, marginBottom: SPACE[1] }}>Email Address</label>
                        <div style={{ position: 'relative' }}>
                          <span style={{ position: 'absolute', left: SPACE[3], top: '50%', transform: 'translateY(-50%)', color: C.gray }}><Icon.mail size={16} /></span>
                          <input 
                            type="email" 
                            placeholder="john@example.com"
                            value={contact.email} 
                            onChange={e => { setContact({...contact, email: e.target.value}); setErrors({...errors, email: null}); }}
                            style={{ ...getInputStyle('email'), paddingLeft: SPACE[9], paddingRight: SPACE[8] }} 
                          />
                          {contact.email && !errors.email && <span style={{ position: 'absolute', right: SPACE[3], top: '50%', transform: 'translateY(-50%)' }}><Icon.check size={16} color="#059669" /></span>}
                        </div>
                        {errors.email && <span style={{ fontFamily: F.body, fontSize: TYPE.xs.fontSize, color: '#EF4444' }}>{errors.email}</span>}
                      </div>

                      <div>
                        <label style={{ display: 'block', fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.navy, fontWeight: 600, marginBottom: SPACE[1] }}>Phone Number</label>
                        <div style={{ position: 'relative' }}>
                          <span style={{ position: 'absolute', left: SPACE[3], top: '50%', transform: 'translateY(-50%)', color: C.gray }}><Icon.phone size={16} /></span>
                          <input 
                            type="tel" 
                            placeholder="+1 234 567 8900"
                            value={contact.phone} 
                            onChange={e => { setContact({...contact, phone: e.target.value}); setErrors({...errors, phone: null}); }}
                            style={{ ...getInputStyle('phone'), paddingLeft: SPACE[9], paddingRight: SPACE[8] }} 
                          />
                          {contact.phone && !errors.phone && <span style={{ position: 'absolute', right: SPACE[3], top: '50%', transform: 'translateY(-50%)' }}><Icon.check size={16} color="#059669" /></span>}
                        </div>
                        {errors.phone && <span style={{ fontFamily: F.body, fontSize: TYPE.xs.fontSize, color: '#EF4444' }}>{errors.phone}</span>}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[4] }}>
                      <h3 style={{ fontFamily: F.heading, fontSize: TYPE.lg.fontSize, color: C.navy }}>Review & Book</h3>
                      <div style={{ backgroundColor: C.white, padding: SPACE[4], borderRadius: R.md, border: '1px solid #E2E8F0' }}>
                        <h4 style={{ fontFamily: F.heading, fontSize: TYPE.md.fontSize, color: C.navy, marginBottom: SPACE[2] }}>Booking Info</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[1], fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[2] }}><Icon.calendar size={14} /> Date: {date}</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[2] }}><Icon.users size={14} /> Guests: {guests.adults} Adults, {guests.children} Children</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[2] }}><Icon.users size={14} /> Type: {type}</div>
                        </div>
                      </div>
                      <div style={{ backgroundColor: C.white, padding: SPACE[4], borderRadius: R.md, border: '1px solid #E2E8F0' }}>
                        <h4 style={{ fontFamily: F.heading, fontSize: TYPE.md.fontSize, color: C.navy, marginBottom: SPACE[2] }}>Contact Details</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[1], fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray }}>
                          <div>{contact.name}</div>
                          <div>{contact.email}</div>
                          <div>{contact.phone}</div>
                        </div>
                        <button onClick={() => setStep(2)} style={{ ...btn.ghost('sm'), marginTop: SPACE[2], padding: 0, color: C.gold }}>Edit Details</button>
                      </div>
                    </div>
                  )}

                </div>

                {/* Pricing Breakdown */}
                <div style={{ marginTop: SPACE[6], paddingTop: SPACE[6], borderTop: '1px solid #E2E8F0' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[2], fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray, marginBottom: SPACE[4] }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>{guests.adults} Adults × {sym}{basePrice.toFixed(2)}</span>
                      <span>{sym}{adultsTotal.toFixed(2)}</span>
                    </div>
                    {guests.children > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>{guests.children} Children × {sym}{(basePrice * 0.5).toFixed(2)}</span>
                        <span>{sym}{childrenTotal.toFixed(2)}</span>
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Service Fee (10%)</span>
                      <span>{sym}{fee.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: C.navy, fontWeight: 700, fontSize: TYPE.lg.fontSize, marginTop: SPACE[2], paddingTop: SPACE[2], borderTop: '1px dashed #CBD5E1' }}>
                      <span>Total</span>
                      <span>{sym}{total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Trust Signals */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: SPACE[6] }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: SPACE[1], fontFamily: F.body, fontSize: 10, color: C.gray }}>
                      <Icon.lock size={16} color={C.gray} /> SSL Secure
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: SPACE[1], fontFamily: F.body, fontSize: 10, color: C.gray }}>
                      <Icon.shield size={16} color={C.gray} /> Verified
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: SPACE[1], fontFamily: F.body, fontSize: 10, color: C.gray }}>
                      <Icon.check size={16} color={C.gray} /> No Hidden Fees
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', gap: SPACE[3] }}>
                    {step > 1 && (
                      <button onClick={() => setStep(step - 1)} style={{ ...btn.outline('lg'), flex: 1 }}>Back</button>
                    )}
                    {step < 3 ? (
                      <button onClick={handleNext} style={{ ...btn.primary('lg'), flex: 2 }}>Next Step</button>
                    ) : (
                      <button 
                        onClick={handleSubmit} 
                        disabled={loading}
                        style={{ ...btn.primary('lg'), flex: 2, position: 'relative', overflow: 'hidden' }}
                      >
                        {loading ? (
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: SPACE[2] }}>
                            <Icon.clock size={16} style={{ animation: 'spin 1s linear infinite' }} /> Processing...
                          </div>
                        ) : (
                          'Confirm Booking'
                        )}
                      </button>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </>
        )}
      </div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
