import React, { useState, useMemo, useEffect } from 'react';
import { C, F, R, S, btn, TYPE, SPACE, HOVER, HEADING } from '../styles/tokens';
import { Icon } from './Icons';
import { TOURS, SYMBOL, RATE } from '../data/toursData';

export default function FeaturedTours({ currency = 'USD', activeFilter = 'All', onSelectTour, onQuote }) {
  const [filter, setFilter] = useState(activeFilter);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [loading, setLoading] = useState(false);

  const categories = ['All', 'Classic Tour', 'Nile Cruise', 'Dahabiya', 'Church & Pilgrimage'];

  const filteredTours = useMemo(() => {
    return (TOURS || []).filter(t => {
      const matchCat = filter === 'All' || t.category === filter;
      const matchSearch = t.title?.toLowerCase().includes(search.toLowerCase()) || t.location?.toLowerCase().includes(search.toLowerCase());
      const matchPrice = t.price <= maxPrice;
      return matchCat && matchSearch && matchPrice;
    }).sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      return 0; // featured
    });
  }, [filter, search, sort, maxPrice]);

  const hasActiveFilters = filter !== 'All' || search !== '' || sort !== 'featured' || maxPrice !== 10000;

  const clearFilters = () => {
    setFilter('All');
    setSearch('');
    setSort('featured');
    setMaxPrice(10000);
  };

  useEffect(() => {
    setFilter(activeFilter);
  }, [activeFilter]);

  const sym = SYMBOL[currency] || '$';
  const r = RATE[currency] || 1;

  return (
    <section id="tours" className="reveal" style={{ backgroundColor: C.bg, padding: `${SPACE[20]}px 0` }}>
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }

        .tour-card {
          background: ${C.white}; border-radius: ${R.lg}; overflow: hidden;
          box-shadow: ${S.sm}; border: 1px solid transparent; cursor: pointer;
          transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s cubic-bezier(.22,1,.36,1), border-color .35s;
          display: flex; flex-direction: column;
        }
        .tour-card:hover {
          transform: translateY(-8px);
          box-shadow: ${S.cardHover};
          border-color: ${C.goldBorder};
        }
        .tour-card-imgwrap { position: relative; height: 224px; overflow: hidden; }
        .tour-card-img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s cubic-bezier(.22,1,.36,1); display: block; }
        .tour-card:hover .tour-card-img { transform: scale(1.08); }
        .tour-card-viewbtn {
          position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
          background: rgba(11,37,69,0.38); opacity: 0; transition: opacity .3s ease; pointer-events: none;
        }
        .tour-card:hover .tour-card-viewbtn { opacity: 1; }
        .tour-card-viewbtn span {
          background: rgba(255,255,255,0.96); color: ${C.navy}; padding: 10px 22px; border-radius: 999px;
          font-family: ${F.heading}; font-weight: 700; font-size: ${TYPE.sm.fontSize}; letter-spacing: .02em;
          display: inline-flex; align-items: center; gap: 6px;
          transform: translateY(8px); transition: transform .3s ease;
        }
        .tour-card:hover .tour-card-viewbtn span { transform: translateY(0); }
        .tour-card-title { transition: color .2s ease; }
        .tour-card:hover .tour-card-title { color: ${C.gold}; }
        .tour-card-wishlist { transition: transform .2s ease, background .2s ease; }
        .tour-card-wishlist:hover { transform: scale(1.1); background: #fff; }
        .cat-pill { transition: all .2s cubic-bezier(.22,1,.36,1); }
        .cat-pill:hover:not(.cat-pill--active) { border-color: ${C.gold} !important; color: ${C.gold} !important; }
      `}</style>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${SPACE[6]}px` }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: SPACE[12] }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: SPACE[4], marginBottom: SPACE[4] }}>
            <div style={{ width: 40, height: 2, backgroundColor: C.gold }} />
            <span style={{ fontFamily: F.body, color: C.gold, fontSize: TYPE.sm.fontSize, textTransform: 'uppercase', letterSpacing: '0.14em', fontWeight: 700 }}>Explore Egypt</span>
            <div style={{ width: 40, height: 2, backgroundColor: C.gold }} />
          </div>
          <h2 style={{ fontFamily: F.heading, fontWeight: 800, fontSize: HEADING.h2.fontSize, lineHeight: HEADING.h2.lineHeight, letterSpacing: HEADING.h2.letterSpacing, color: C.navy, margin: `0 0 ${SPACE[4]}px 0` }}>
            Egypt Tours &amp; Nile Cruises
          </h2>
          <p style={{ fontFamily: F.body, color: C.gray, fontSize: HEADING.body.fontSize, lineHeight: 1.65, maxWidth: 600, margin: '0 auto' }}>
            Discover our handpicked selection of premium experiences across the wonders of ancient and modern Egypt.
          </p>
        </div>

        {/* Sticky Filter Bar */}
        <div style={{
          position: 'sticky', top: 72, zIndex: 50, backgroundColor: C.white,
          padding: SPACE[4], borderRadius: R.lg, boxShadow: S.md,
          display: 'flex', flexWrap: 'wrap', gap: SPACE[4], alignItems: 'center', justifyContent: 'space-between',
          marginBottom: SPACE[10]
        }}>
          {/* Categories */}
          <div style={{ display: 'flex', gap: SPACE[2], overflowX: 'auto', paddingBottom: SPACE[2], flex: '1 1 auto' }}>
            {categories.map(cat => (
              <button
                key={cat}
                className={`cat-pill ${filter === cat ? 'cat-pill--active' : ''}`}
                onClick={() => setFilter(cat)}
                style={{
                  padding: `${SPACE[2]}px ${SPACE[4]}px`,
                  borderRadius: R.full,
                  border: `1px solid ${filter === cat ? C.gold : C.border}`,
                  backgroundColor: filter === cat ? C.gold : 'transparent',
                  color: filter === cat ? C.white : C.navy,
                  fontFamily: F.body,
                  fontSize: TYPE.sm.fontSize,
                  fontWeight: 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: SPACE[4], alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Search */}
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: SPACE[3], top: '50%', transform: 'translateY(-50%)', color: C.gray, pointerEvents: 'none' }}>
                <Icon.search size={18} />
              </span>
              <label htmlFor="tours-search" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Search tours</label>
              <input
                id="tours-search"
                type="text"
                placeholder="Search destinations..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  padding: `${SPACE[2]}px ${SPACE[4]}px ${SPACE[2]}px ${SPACE[10]}px`,
                  borderRadius: R.md,
                  border: `1px solid ${C.border}`,
                  fontFamily: F.body,
                  fontSize: TYPE.sm.fontSize,
                  width: 200,
                  outline: 'none'
                }}
              />
            </div>

            {/* Sort */}
            <label htmlFor="tours-sort" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Sort tours</label>
            <select
              id="tours-sort"
              value={sort}
              onChange={e => setSort(e.target.value)}
              style={{
                padding: `${SPACE[2]}px ${SPACE[4]}px`,
                borderRadius: R.md,
                border: `1px solid ${C.border}`,
                fontFamily: F.body,
                fontSize: TYPE.sm.fontSize,
                color: C.navy,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            {/* Price slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[2] }}>
              <label htmlFor="tours-maxprice" style={{ fontFamily: F.body, fontSize: TYPE.xs.fontSize, color: C.gray, whiteSpace: 'nowrap' }}>Up to {sym}{Math.round(maxPrice * r)}</label>
              <input id="tours-maxprice" type="range" min="0" max="10000" step="100" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                style={{ ...btn.ghost('sm'), color: '#EF4444', display: 'flex', alignItems: 'center', gap: SPACE[1] }}
              >
                <Icon.x size={14} /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Results count */}
        <div style={{ marginBottom: SPACE[6], fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray }}>
          Showing {filteredTours.length} {filteredTours.length === 1 ? 'result' : 'results'}
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: SPACE[6] }}>
            {[1,2,3,4,5,6].map(i => (
              <div key={i} style={{ height: 400, backgroundColor: '#F1F5F9', borderRadius: R.lg, animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
            ))}
          </div>
        ) : filteredTours.length === 0 ? (
          <div style={{ textAlign: 'center', padding: `${SPACE[20]}px 0`, backgroundColor: C.white, borderRadius: R.lg, boxShadow: S.sm }}>
            <Icon.search size={48} color={C.gray} style={{ opacity: 0.5, marginBottom: SPACE[4] }} />
            <h3 style={{ fontFamily: F.heading, fontSize: TYPE.xl.fontSize, color: C.navy, marginBottom: SPACE[2] }}>No tours found</h3>
            <p style={{ fontFamily: F.body, color: C.gray, fontSize: TYPE.md.fontSize, marginBottom: SPACE[6] }}>
              Try adjusting your filters or search terms to find what you're looking for.
            </p>
            <div style={{ display: 'flex', gap: SPACE[4], justifyContent: 'center' }}>
              <button onClick={clearFilters} style={btn.outline('md')}>Browse All Tours</button>
              <button onClick={onQuote} style={btn.primary('md')}>Request Custom Tour</button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: SPACE[8] }}>
            {filteredTours.map(tour => {
              const savingsPct = tour.originalPrice
                ? Math.round(((tour.originalPrice - tour.price) / tour.originalPrice) * 100)
                : tour.discount;

              return (
                <article
                  key={tour.id}
                  className="tour-card"
                  onClick={() => onSelectTour?.(tour)}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelectTour?.(tour); } }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${tour.title}`}
                >
                  {/* Image Area */}
                  <div className="tour-card-imgwrap">
                    <img
                      className="tour-card-img"
                      src={tour.image}
                      alt={tour.title}
                      loading="lazy"
                      onLoad={e => e.target.classList.add('loaded')}
                    />
                    {/* Overlay */}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, transparent 55%)', pointerEvents: 'none' }} />

                    {/* Hover "View Details" reveal */}
                    <div className="tour-card-viewbtn">
                      <span>View Details <Icon.arrowRight size={14} /></span>
                    </div>

                    {/* Top Badges */}
                    <div style={{ position: 'absolute', top: SPACE[3], left: SPACE[3], display: 'flex', gap: SPACE[2] }}>
                      {tour.badge && (
                        <span style={{ backgroundColor: C.gold, color: C.white, padding: `3px ${SPACE[2]}px`, borderRadius: R.sm, fontSize: TYPE.xs.fontSize, fontFamily: F.body, fontWeight: 700, boxShadow: S.gold }}>
                          {tour.badge}
                        </span>
                      )}
                      {savingsPct > 0 && (
                        <span style={{ backgroundColor: '#EF4444', color: C.white, padding: `3px ${SPACE[2]}px`, borderRadius: R.sm, fontSize: TYPE.xs.fontSize, fontFamily: F.body, fontWeight: 700 }}>
                          Save {savingsPct}%
                        </span>
                      )}
                    </div>

                    {/* Wishlist */}
                    <button
                      className="tour-card-wishlist"
                      aria-label="Add to wishlist"
                      onClick={(e) => { e.stopPropagation(); /* wishlist logic */ }}
                      style={{ position: 'absolute', top: SPACE[3], right: SPACE[3], background: 'rgba(255,255,255,0.92)', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                    >
                      <Icon.heart size={16} color={C.gray} />
                    </button>

                    {/* Bottom Image Info */}
                    <div style={{ position: 'absolute', bottom: SPACE[3], left: SPACE[3], right: SPACE[3], display: 'flex', justifyContent: 'space-between', color: C.white, fontFamily: F.body, fontSize: TYPE.sm.fontSize }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[1] }}>
                        <Icon.clock size={14} color={C.white} /> {tour.duration}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[1] }}>
                        <Icon.star size={14} color={C.gold} filled /> {tour.rating}
                      </div>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div style={{ padding: SPACE[5], display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[1], color: C.gray, fontSize: TYPE.xs.fontSize, fontFamily: F.body, marginBottom: SPACE[2] }}>
                      <Icon.mapPin size={12} /> {tour.location}
                    </div>
                    <h3
                      className="tour-card-title"
                      style={{
                        fontFamily: F.heading, fontSize: TYPE.lg.fontSize, color: C.navy, marginBottom: SPACE[2], fontWeight: 700,
                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                      }}
                    >
                      {tour.title}
                    </h3>
                    <p style={{ fontFamily: F.body, color: C.gray, fontSize: TYPE.sm.fontSize, marginBottom: SPACE[4], display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {tour.summary}
                    </p>

                    {/* Highlights */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: SPACE[2], marginBottom: SPACE[4] }}>
                      {tour.highlights?.slice(0, 3).map((hl, i) => (
                        <span key={i} style={{ backgroundColor: C.lightGray, color: C.navy, padding: `2px ${SPACE[2]}px`, borderRadius: R.sm, fontSize: TYPE.xs.fontSize, fontFamily: F.body, fontWeight: 500 }}>
                          {hl}
                        </span>
                      ))}
                    </div>

                    <div style={{ marginTop: 'auto' }}>
                      {/* Divider */}
                      <div style={{ height: 1, backgroundColor: C.border, marginBottom: SPACE[4] }} />

                      {/* Trust Signals */}
                      <div style={{ display: 'flex', gap: SPACE[2], marginBottom: SPACE[4], flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[1], fontSize: TYPE.xs.fontSize, color: C.success, fontFamily: F.body, backgroundColor: C.successBg, padding: `3px ${SPACE[2]}px`, borderRadius: R.sm }}>
                          <Icon.check size={12} color={C.success} /> Free cancellation
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: SPACE[1], fontSize: TYPE.xs.fontSize, color: C.gray, fontFamily: F.body, backgroundColor: C.lightGray, padding: `3px ${SPACE[2]}px`, borderRadius: R.sm }}>
                          <Icon.lock size={12} /> Secure booking
                        </div>
                      </div>

                      {/* Footer */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <div>
                          <div style={{ fontSize: TYPE.xs.fontSize, color: C.gray, fontFamily: F.body, marginBottom: 2 }}>From, per person</div>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: SPACE[2] }}>
                            <span style={{ fontFamily: F.heading, fontSize: TYPE.xl.fontSize, color: C.navy, fontWeight: 800 }}>
                              {sym}{Math.round(tour.price * r)}
                            </span>
                            {tour.originalPrice && (
                              <span style={{ fontFamily: F.body, fontSize: TYPE.sm.fontSize, color: C.gray, textDecoration: 'line-through' }}>
                                {sym}{Math.round(tour.originalPrice * r)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          aria-label={`Book ${tour.title}`}
                          style={btn.primary('md')}
                          onClick={(e) => { e.stopPropagation(); onSelectTour?.(tour); }}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
