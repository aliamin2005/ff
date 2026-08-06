// ═══════════════════════════════════════════════════════════
// REFINED DESIGN SYSTEM — 8pt Grid, Strict Gold Usage, Premium
// ═══════════════════════════════════════════════════════════

export const C = {
  // Brand
  navy:      '#0B2545',
  navyMid:   '#0F3060',
  navyLight: '#1A4080',
  navySub:   '#243B55',

  // Gold — use SPARINGLY (CTAs, badges, highlights only)
  gold:      '#C9A84C',
  goldLight: '#E8C96D',
  goldDark:  '#A07830',
  goldBg:    'rgba(201,168,76,.08)',
  goldBorder:'rgba(201,168,76,.25)',

  // Teal — accent only
  teal:      '#0891B2',
  tealLight: '#E0F7FA',

  // Neutral scale
  white:     '#FFFFFF',
  bg:        '#F8FAFC',
  bgAlt:     '#F1F5F9',
  border:    '#E2E8F0',
  borderMid: '#CBD5E1',

  // Text scale
  text900:   '#0F172A',
  text800:   '#1E293B',
  text600:   '#475569',
  text400:   '#94A3B8',
  text300:   '#CBD5E1',

  // Status
  success:   '#059669',
  successBg: '#ECFDF5',
  error:     '#DC2626',
  errorBg:   '#FEF2F2',
  warning:   '#D97706',
  warningBg: '#FFFBEB',
  info:      '#0891B2',
  infoBg:    '#F0F9FF',

  // Aliases — many components reference these; keep them mapped to the
  // canonical neutral scale above so every usage renders consistently.
  gray:      '#475569', // = text600
  lightGray: '#F1F5F9', // = bgAlt
};

export const F = {
  heading: "'Manrope', 'Inter', -apple-system, sans-serif",
  body:    "'Inter', 'Manrope', -apple-system, sans-serif",
};

// 8-point spacing grid
export const SPACE = {
  1:  4,
  2:  8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
};

export const R = {
  xs:   '6px',
  sm:   '8px',
  md:   '12px',
  lg:   '16px',
  xl:   '20px',
  xxl:  '24px',
  card: '16px',
  modal:'24px',
  full: '9999px',
};

export const S = {
  xs:   '0 1px 2px rgba(0,0,0,.05)',
  sm:   '0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)',
  md:   '0 4px 6px rgba(0,0,0,.05), 0 2px 4px rgba(0,0,0,.04)',
  lg:   '0 10px 15px rgba(0,0,0,.06), 0 4px 6px rgba(0,0,0,.04)',
  xl:   '0 20px 25px rgba(0,0,0,.07), 0 8px 10px rgba(0,0,0,.04)',
  xxl:  '0 25px 50px rgba(0,0,0,.12)',
  card: '0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)',
  cardHover: '0 20px 40px rgba(11,37,69,.12), 0 8px 16px rgba(11,37,69,.06)',
  gold: '0 4px 14px rgba(201,168,76,.30)',
  navy: '0 4px 14px rgba(11,37,69,.20)',
  focus:'0 0 0 3px rgba(201,168,76,.35)',
};

// Typography scale
export const TYPE = {
  xs:   { fontSize: '0.72rem',  lineHeight: '1rem',     letterSpacing: '.02em' },
  sm:   { fontSize: '0.8125rem',lineHeight: '1.25rem',  letterSpacing: '.01em' },
  base: { fontSize: '0.9375rem',lineHeight: '1.5rem',   letterSpacing: '0' },
  lg:   { fontSize: '1.0625rem',lineHeight: '1.625rem', letterSpacing: '-.01em' },
  xl:   { fontSize: '1.25rem',  lineHeight: '1.75rem',  letterSpacing: '-.02em' },
  '2xl':{ fontSize: '1.5625rem',lineHeight: '2rem',     letterSpacing: '-.025em' },
  '3xl':{ fontSize: '1.9375rem',lineHeight: '2.375rem', letterSpacing: '-.03em' },
  '4xl':{ fontSize: '2.4375rem',lineHeight: '2.875rem', letterSpacing: '-.035em' },
  '5xl':{ fontSize: '3.0625rem',lineHeight: '3.5rem',   letterSpacing: '-.04em' },
};
// Semantic aliases — several components reference these heading/body
// names directly; map them onto the numeric scale above.
TYPE.md = TYPE.lg;
TYPE.h2 = TYPE['4xl'];
TYPE.h3 = TYPE['3xl'];
TYPE.h4 = TYPE['2xl'];

// Display heading scale — for primary page/section headings only
// (H1 56 / H2 40 / H3 30 / Body 18 / Caption 14), separate from the
// finer TYPE scale above so existing usages are unaffected.
export const HEADING = {
  h1: { fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', lineHeight: 1.08, letterSpacing: '-0.02em' }, // 56px desktop
  h2: { fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.15, letterSpacing: '-0.015em' }, // 40px desktop
  h3: { fontSize: '1.875rem', lineHeight: 1.25, letterSpacing: '-0.01em' }, // 30px
  body: { fontSize: '1.125rem', lineHeight: 1.7, letterSpacing: '0' }, // 18px
  caption: { fontSize: '0.875rem', lineHeight: 1.5, letterSpacing: '.01em' }, // 14px
};

// ── Style factories ──

export const btn = {
  primary: (size = 'md') => ({
    ...BTN_BASE,
    ...BTN_SIZE[size],
    background: `linear-gradient(135deg, ${C.goldLight} 0%, ${C.gold} 100%)`,
    color: C.navy,
    boxShadow: S.gold,
    fontWeight: 600,
  }),
  secondary: (size = 'md') => ({
    ...BTN_BASE,
    ...BTN_SIZE[size],
    background: C.navy,
    color: C.white,
    boxShadow: S.navy,
    fontWeight: 600,
  }),
  outline: (size = 'md') => ({
    ...BTN_BASE,
    ...BTN_SIZE[size],
    background: 'transparent',
    color: C.navy,
    border: `1.5px solid ${C.border}`,
    fontWeight: 600,
  }),
  ghost: (size = 'md') => ({
    ...BTN_BASE,
    ...BTN_SIZE[size],
    background: 'rgba(255,255,255,.12)',
    color: C.white,
    border: '1.5px solid rgba(255,255,255,.3)',
    backdropFilter: 'blur(8px)',
    fontWeight: 600,
  }),
  danger: (size = 'md') => ({
    ...BTN_BASE,
    ...BTN_SIZE[size],
    background: C.error,
    color: C.white,
    fontWeight: 600,
  }),
};

const BTN_BASE = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  border: 'none', borderRadius: R.full, cursor: 'pointer',
  fontFamily: F.body, letterSpacing: '.01em',
  textDecoration: 'none', whiteSpace: 'nowrap',
  transition: 'all .22s cubic-bezier(.22,1,.36,1)',
  position: 'relative', overflow: 'hidden',
};

const BTN_SIZE = {
  xs: { padding: '6px 14px',  ...TYPE.xs  },
  sm: { padding: '9px 20px',  ...TYPE.sm  },
  md: { padding: '12px 24px', ...TYPE.base },
  lg: { padding: '15px 32px', ...TYPE.lg  },
  xl: { padding: '18px 40px', ...TYPE.xl  },
};

export const HOVER = {
  lift: 'translateY(-2px) scale(1.01)',
  liftSm: 'translateY(-1px)',
  none: 'none',
};

export const SECTION = {
  white:   { background: C.white,  padding: `${SPACE[20]}px 0` },
  offwhite:{ background: C.bg,     padding: `${SPACE[20]}px 0` },
  navy:    { background: C.navy,   padding: `${SPACE[20]}px 0` },
  dark:    { background: '#060F1C',padding: `${SPACE[20]}px 0` },
};

export const CONTAINER = { maxWidth: 1240, margin: '0 auto', padding: `0 ${SPACE[6]}px` };

export const LABEL = {
  display: 'inline-flex', alignItems: 'center', gap: 8,
  ...TYPE.xs, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase',
  color: C.gold, marginBottom: SPACE[3],
  fontFamily: F.heading,
};

export const H2 = (color = C.text900) => ({
  fontFamily: F.heading, fontWeight: 800, color,
  ...TYPE['3xl'], marginBottom: SPACE[3],
});

export const INPUT = {
  width: '100%', padding: `${SPACE[3]}px ${SPACE[4]}px`,
  background: C.white, border: `1.5px solid ${C.border}`,
  borderRadius: R.md, ...TYPE.base, color: C.text800,
  fontFamily: F.body,
  transition: 'border-color .18s, box-shadow .18s',
  outline: 'none',
};

export const INPUT_FOCUS = { borderColor: C.gold, boxShadow: S.focus };
export const INPUT_ERROR = { borderColor: C.error, boxShadow: `0 0 0 3px rgba(220,38,38,.15)` };
export const INPUT_SUCCESS = { borderColor: C.success, boxShadow: `0 0 0 3px rgba(5,150,105,.12)` };
