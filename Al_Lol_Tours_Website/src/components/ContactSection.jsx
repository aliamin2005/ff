import React, { useState } from 'react';
import { C, F, R, S, btn, TYPE, SPACE, HOVER, INPUT, INPUT_FOCUS, INPUT_ERROR, INPUT_SUCCESS } from '../styles/tokens';
import { Icon } from './Icons';

const validators = {
  name:    v => v.trim().length >= 2 ? '' : 'Please enter your full name.',
  email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address.',
  phone:   v => /^[\d\s\+\-\(\)]{7,20}$/.test(v.trim()) ? '' : 'Please enter a valid phone number.',
  message: v => v.trim().length >= 10 ? '' : 'Please add a message (at least 10 characters).',
};

function ValidatedInput({ label, type = 'text', value, onChange, onBlur, error, touched, placeholder, required, success, icon }) {
  const borderStyle = error && touched ? INPUT_ERROR : success && touched ? INPUT_SUCCESS : {};
  return (
    <div>
      <label style={{ display: 'flex', gap: 4, ...TYPE.xs, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: 'rgba(255,255,255,.5)', marginBottom: SPACE[2] }}>
        {label} {required && <span style={{ color: C.error }}>*</span>}
      </label>
      <div style={{ position: 'relative' }}>
        <input type={type} value={value} onChange={onChange} onBlur={onBlur} placeholder={placeholder} required={required}
          style={{ ...INPUT, ...borderStyle, background: 'rgba(255,255,255,.07)', border: `1.5px solid ${error && touched ? C.error : success && touched ? C.success : 'rgba(255,255,255,.12)'}`, color: '#fff' }}
          onFocus={e => { e.target.style.borderColor = C.gold; e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,.2)'; }}
        />
        {success && touched && !error && (
          <span style={{ position: 'absolute', right: SPACE[3], top: '50%', transform: 'translateY(-50%)' }}>
            {Icon.check({ size: 16, color: C.success })}
          </span>
        )}
      </div>
      {error && touched && <div style={{ ...TYPE.xs, color: '#F87171', marginTop: SPACE[1], display: 'flex', alignItems: 'center', gap: 4 }}>
        {error}
      </div>}
    </div>
  );
}

export default function ContactSection() {
  const [clientType, setClientType] = useState('individual');
  const [fields, setFields]   = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors]   = useState({ name: '', email: '', phone: '', message: '' });
  const [touched, setTouched] = useState({ name: false, email: false, phone: false, message: false });
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);

  const handleChange = k => e => {
    const v = e.target.value;
    setFields(p => ({ ...p, [k]: v }));
    if (touched[k]) setErrors(p => ({ ...p, [k]: validators[k]?.(v) || '' }));
  };
  const handleBlur = k => () => {
    setTouched(p => ({ ...p, [k]: true }));
    setErrors(p => ({ ...p, [k]: validators[k]?.(fields[k]) || '' }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const newErrors = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, validators[k]?.(v) || '']));
    setErrors(newErrors);
    setTouched({ name: true, email: true, phone: true, message: true });
    if (Object.values(newErrors).some(Boolean)) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1600);
  };

  const contactInfo = [
    { icon: Icon.phone, label: 'Phone / WhatsApp', value: '+20 100 000 0000', href: 'tel:+201000000000' },
    { icon: Icon.mail, label: 'Email Address', value: 'info@alloltours.com', href: 'mailto:info@alloltours.com' },
    { icon: Icon.mapPin, label: 'Office Locations', value: 'Luxor · Aswan · Cairo, Egypt', href: null },
    { icon: Icon.zap, label: 'Response Times', value: 'Individual: Same Day · B2B: 24h', href: null },
  ];

  const trustBadges = [
    { icon: Icon.award, text: 'Ministry of Tourism Licensed' },
    { icon: Icon.lock, text: 'SSL Secure Booking' },
    { icon: Icon.plane, text: 'IATA Affiliated' },
    { icon: Icon.star, text: 'TripAdvisor 5-Star' },
  ];

  return (
    <section id="contact" style={{ background: C.navy, padding: `${SPACE[20]}px 0`, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: .03, backgroundImage: 'radial-gradient(circle, #C9A84C 1px, transparent 1px)', backgroundSize: '36px 36px', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: `0 ${SPACE[6]}px`, position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: SPACE[14] }} className="reveal">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: SPACE[2], ...TYPE.xs, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: C.gold, marginBottom: SPACE[3], fontFamily: F.heading }}>
            <span style={{ height: 1.5, width: 24, background: C.gold, display: 'block' }} />
            Get In Touch
            <span style={{ height: 1.5, width: 24, background: C.gold, display: 'block' }} />
          </div>
          <h2 style={{ fontFamily: F.heading, fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#fff', marginBottom: SPACE[3], letterSpacing: '-.025em' }}>
            Plan Your <span style={{ color: C.goldLight }}>Dream Egypt Trip</span>
          </h2>
          <p style={{ ...TYPE.lg, color: 'rgba(255,255,255,.5)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Individual and family quotes answered same day. Travel agency / B2B quotes within 24 hours.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: SPACE[10], alignItems: 'start' }} className="contact-grid">
          {/* Left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[4] }} className="reveal">
            {contactInfo.map(({ icon, label, value, href }) => (
              <a key={label} href={href || '#'}
                style={{ display: 'flex', alignItems: 'center', gap: SPACE[4], padding: SPACE[4], borderRadius: R.xl, background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.07)', textDecoration: 'none', transition: 'all .25s', cursor: href ? 'pointer' : 'default' }}
                onMouseEnter={e => { if (href) { e.currentTarget.style.background = 'rgba(201,168,76,.07)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,.25)'; }}}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.07)'; }}>
                <div style={{ width: 44, height: 44, borderRadius: R.lg, background: 'rgba(201,168,76,.12)', border: '1px solid rgba(201,168,76,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {icon({ size: 20, color: C.gold })}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ ...TYPE.xs, color: 'rgba(255,255,255,.35)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 3 }}>{label}</div>
                  <div style={{ ...TYPE.sm, color: '#fff', fontWeight: 600 }}>{value}</div>
                </div>
                {href && <span style={{ color: C.gold }}>{Icon.arrowRight({ size: 16, color: C.gold })}</span>}
              </a>
            ))}

            <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: SPACE[2], padding: SPACE[4], borderRadius: R.xl, background: 'linear-gradient(135deg, #25D366, #128C7E)', color: '#fff', fontWeight: 700, ...TYPE.base, textDecoration: 'none', boxShadow: '0 8px 28px rgba(37,211,102,.28)', transition: 'all .25s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 14px 36px rgba(37,211,102,.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(37,211,102,.28)'; }}>
              {Icon.messageCircle({ size: 18, color: '#fff' })}
              Chat on WhatsApp Now
            </a>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: SPACE[2] }}>
              {trustBadges.map(({ icon, text }) => (
                <div key={text} style={{ padding: `${SPACE[2]+2}px ${SPACE[3]}px`, borderRadius: R.md, background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.07)', ...TYPE.xs, fontWeight: 600, color: 'rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', gap: SPACE[2] }}>
                  {icon({ size: 14, color: 'rgba(255,255,255,.4)' })}
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.07)', borderRadius: R.xxl, padding: `${SPACE[8]}px ${SPACE[7]}px` }} className="reveal">
            {sent ? (
              <div style={{ textAlign: 'center', padding: `${SPACE[8]}px 0`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: SPACE[4] }}>
                <div style={{ width: 72, height: 72, borderRadius: R.full, background: 'rgba(5,150,105,.15)', border: `2px solid ${C.success}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {Icon.check({ size: 32, color: C.success })}
                </div>
                <h3 style={{ fontFamily: F.heading, fontWeight: 800, ...TYPE.xl, color: '#fff' }}>Message Received!</h3>
                <p style={{ ...TYPE.base, color: 'rgba(255,255,255,.55)', lineHeight: 1.7, maxWidth: 320 }}>
                  We'll reply to <strong style={{ color: C.goldLight }}>{fields.email}</strong> {clientType === 'agency' ? 'within 24 hours' : 'today'}.
                </p>
                <button onClick={() => { setSent(false); setFields({ name:'', email:'', phone:'', message:'' }); setTouched({ name:false, email:false, phone:false, message:false }); }}
                  style={{ ...btn.primary('md') }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 style={{ fontFamily: F.heading, fontWeight: 700, ...TYPE.xl, color: '#fff', marginBottom: SPACE[5] }}>
                  Request a Free Quote
                </h3>

                <div style={{ display: 'flex', borderRadius: R.lg, overflow: 'hidden', border: '1.5px solid rgba(255,255,255,.12)', marginBottom: SPACE[5] }}>
                  {[['individual', 'Individual / Family'], ['agency', 'Travel Agency (B2B)']].map(([v, l]) => (
                    <button key={v} type="button" onClick={() => setClientType(v)}
                      style={{ flex: 1, padding: SPACE[3], border: 'none', cursor: 'pointer', ...TYPE.sm, fontWeight: 700, background: clientType === v ? C.gold : 'transparent', color: clientType === v ? C.navy : 'rgba(255,255,255,.45)', transition: 'all .2s', fontFamily: F.body }}>
                      {l}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: SPACE[4] }}>
                  <ValidatedInput label="Full Name" required value={fields.name} onChange={handleChange('name')} onBlur={handleBlur('name')} error={errors.name} touched={touched.name} success={!!fields.name} placeholder="Your full name" />
                  <ValidatedInput label="Email Address" type="email" required value={fields.email} onChange={handleChange('email')} onBlur={handleBlur('email')} error={errors.email} touched={touched.email} success={!!fields.email} placeholder="you@email.com" />
                  <ValidatedInput label="WhatsApp / Phone" type="tel" required value={fields.phone} onChange={handleChange('phone')} onBlur={handleBlur('phone')} error={errors.phone} touched={touched.phone} success={!!fields.phone} placeholder="+1 555 000 0000" />

                  <div>
                    <label style={{ display: 'flex', gap: 4, ...TYPE.xs, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: 'rgba(255,255,255,.5)', marginBottom: SPACE[2] }}>
                      Message <span style={{ color: C.error }}>*</span>
                    </label>
                    <textarea rows={4} value={fields.message} onChange={handleChange('message')} onBlur={handleBlur('message')} placeholder="Travel dates, group size, interests, questions..." required
                      style={{ ...INPUT, background: 'rgba(255,255,255,.07)', border: `1.5px solid ${errors.message && touched.message ? C.error : fields.message && touched.message ? C.success : 'rgba(255,255,255,.12)'}`, color: '#fff', resize: 'none' }} />
                    {errors.message && touched.message && <div style={{ ...TYPE.xs, color: '#F87171', marginTop: SPACE[1] }}>{errors.message}</div>}
                  </div>

                  <div style={{ padding: `${SPACE[3]}px ${SPACE[4]}px`, borderRadius: R.md, background: clientType === 'agency' ? 'rgba(8,145,178,.1)' : 'rgba(201,168,76,.08)', border: `1px solid ${clientType === 'agency' ? 'rgba(8,145,178,.25)' : 'rgba(201,168,76,.2)'}`, ...TYPE.xs, fontWeight: 600, color: clientType === 'agency' ? '#67E8F9' : C.goldLight, display: 'flex', alignItems: 'center', gap: SPACE[2] }}>
                    {Icon.zap({ size: 14, color: clientType === 'agency' ? '#67E8F9' : C.goldLight })}
                    {clientType === 'agency' ? 'B2B / Travel agencies: guaranteed reply within 24 hours.' : 'Individual and family quotes answered the same day.'}
                  </div>

                  <button type="submit" disabled={loading}
                    style={{ ...btn.primary('lg'), justifyContent: 'center', width: '100%', opacity: loading ? .85 : 1 }}
                    onMouseEnter={e => { if (!loading) { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(201,168,76,.45)'; }}}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = S.gold; }}>
                    {loading ? (
                      <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Sending...</>
                    ) : (
                      <>{Icon.send({ size: 16, color: C.navy })} Send Free Quote Request</>
                    )}
                  </button>

                  <p style={{ textAlign: 'center', ...TYPE.xs, color: 'rgba(255,255,255,.3)' }}>
                    By submitting you agree to our Privacy Policy. No spam, ever.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px) { .contact-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
