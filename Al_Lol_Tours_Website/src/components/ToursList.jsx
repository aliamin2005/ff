import React, { useState, useEffect } from 'react';
import { Star, Clock, MapPin, Eye, Heart, Award, SlidersHorizontal, Search, Grid, List } from 'lucide-react';
import { tours } from '../data/toursData';

const CATEGORIES = ['All Packages', 'Classic Tour', 'Nile Cruise', 'Dahabiya', 'Church & Holy Land'];
const SYMBOL = { USD: '$', EUR: '€', GBP: '£' };
const RATE   = { USD: 1, EUR: 0.92, GBP: 0.78 };

function StarRow({ rating, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(n => (
        <svg key={n} width={size} height={size} viewBox="0 0 24 24" fill={n <= Math.round(rating) ? '#F59E0B' : '#E2E8F0'}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function ToursList({ currency = 'USD', activeFilter = {}, onSelectTour, onOpenQuote }) {
  const sym = SYMBOL[currency] || '$';
  const rate = RATE[currency] || 1;
  const fmt = (p) => Math.round(p * rate).toLocaleString();

  const [cat,     setCat]     = useState('All Packages');
  const [query,   setQuery]   = useState('');
  const [maxP,    setMaxP]    = useState(2500);
  const [sort,    setSort]    = useState('featured');
  const [liked,   setLiked]   = useState({});
  const [view,    setView]    = useState('grid');   // 'grid' | 'list'

  // Apply active filter from hero search
  useEffect(() => {
    if (activeFilter.category && activeFilter.category !== 'all') setCat(activeFilter.category);
  }, [activeFilter]);

  const filtered = tours.filter(t => {
    if (cat !== 'All Packages' && t.category !== cat) return false;
    if (activeFilter.destination && activeFilter.destination !== 'all' && t.destination !== activeFilter.destination) return false;
    if (t.price > maxP) return false;
    if (query && !`${t.title} ${t.destination} ${t.summary}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    if (sort === 'price-asc')  return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'rating')     return b.rating - a.rating;
    return 0;
  });

  const toggleLike = (id, e) => {
    e.stopPropagation();
    setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="tours" style={{ background: '#F8F9FA', padding: '80px 0' }}>
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="section-label">Featured Packages</div>
            <h2 className="font-display text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#0B1D35' }}>
              Egypt Tours & Nile Cruises
            </h2>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-2.5" style={{ color: '#64748B' }} />
              <input value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Search tours…"
                className="input pl-8 text-xs" style={{ width: 200, fontSize: '.82rem' }} />
            </div>

            {/* Sort */}
            <select value={sort} onChange={e => setSort(e.target.value)}
              className="input select-input text-xs font-semibold" style={{ width: 160, fontSize: '.82rem' }}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated ★</option>
            </select>

            {/* View Toggle */}
            <div className="flex rounded-lg overflow-hidden" style={{ border: '1.5px solid #E2E8F0' }}>
              {[['grid', Grid], ['list', List]].map(([v, Icon]) => (
                <button key={v} onClick={() => setView(v)}
                  className="cursor-pointer border-none p-2 transition-colors"
                  style={{ background: view === v ? '#0B1D35' : '#fff', color: view === v ? '#E8C96D' : '#64748B' }}>
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Tabs + Price Slider row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 rounded-2xl p-4"
             style={{ background: '#fff', border: '1px solid #E8E3DA', boxShadow: '0 2px 8px rgba(0,0,0,.05)' }}>
          <div className="flex items-center gap-2 flex-wrap no-scrollbar overflow-x-auto">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className="btn btn-sm transition-all cursor-pointer whitespace-nowrap"
                style={{
                  background: cat === c ? '#0B1D35' : '#F1F5F9',
                  color:      cat === c ? '#E8C96D' : '#334155',
                  border:     cat === c ? '1.5px solid #C9A84C' : '1.5px solid transparent',
                  borderRadius: 999,
                }}>
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0 text-sm font-semibold" style={{ color: '#334155' }}>
            <SlidersHorizontal size={15} style={{ color: '#C9A84C' }} />
            <span className="text-xs">Max: <strong>{sym}{fmt(maxP)}</strong></span>
            <input type="range" min={500} max={2500} step={50} value={maxP}
              onChange={e => setMaxP(+e.target.value)}
              className="w-28 sm:w-36 cursor-pointer" />
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-20 rounded-2xl" style={{ background: '#fff', border: '1px solid #E8E3DA' }}>
            <p className="text-lg font-semibold mb-4" style={{ color: '#334155' }}>No packages match your filters.</p>
            <button onClick={() => { setCat('All Packages'); setQuery(''); setMaxP(2500); }}
              className="btn btn-primary btn-sm">Clear Filters</button>
          </div>
        )}

        {/* ── Grid View ── */}
        {view === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((tour, idx) => (
              <article key={tour.id} className="card animate-fadeUp flex flex-col"
                       style={{ animationDelay: `${idx * .07}s` }}>
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: 230, borderRadius: '22px 22px 0 0' }}>
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={e => { e.target.src = '/images/nile_cruise_hero.jpg'; }}
                  />
                  {/* Gradient */}
                  <div className="absolute inset-0"
                       style={{ background: 'linear-gradient(to top, rgba(11,29,53,.65) 0%, transparent 60%)' }} />

                  {/* Badge */}
                  <span className="absolute top-3 left-3 pill"
                        style={{ background: 'rgba(11,29,53,.82)', color: '#E8C96D', border: '1px solid rgba(201,168,76,.4)', backdropFilter: 'blur(6px)' }}>
                    {tour.badge}
                  </span>

                  {/* Like */}
                  <button onClick={e => toggleLike(tour.id, e)}
                    className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full cursor-pointer border-none transition-all"
                    style={{ background: 'rgba(255,255,255,.9)', boxShadow: '0 2px 8px rgba(0,0,0,.12)' }}>
                    <Heart size={16} fill={liked[tour.id] ? '#ef4444' : 'none'} color={liked[tour.id] ? '#ef4444' : '#64748B'} />
                  </button>

                  {/* Duration + Category bottom left */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <span className="pill pill-white text-xs" style={{ padding: '3px 10px' }}>
                      <Clock size={11} style={{ color: '#C9A84C' }} />
                      {tour.days}D / {tour.nights}N
                    </span>
                    <span className="pill pill-white text-xs" style={{ padding: '3px 10px' }}>
                      {tour.tag}
                    </span>
                  </div>

                  {/* Rating bottom right */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold"
                       style={{ background: 'rgba(255,255,255,.95)', color: '#0B1D35', boxShadow: '0 2px 6px rgba(0,0,0,.15)' }}>
                    <Star size={12} fill="#F59E0B" color="#F59E0B" />
                    {tour.rating}
                    <span style={{ color: '#94A3B8', fontWeight: 400 }}>({tour.reviews})</span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-col flex-grow p-5 gap-3">
                  <div className="text-xs font-bold uppercase tracking-wider" style={{ color: '#C9A84C' }}>
                    <MapPin size={11} className="inline mr-1" style={{ color: '#C9A84C' }} />
                    {tour.destination} · {tour.category}
                  </div>

                  <h3 className="font-display font-bold text-lg leading-snug cursor-pointer hover:underline"
                      style={{ fontFamily: 'Playfair Display, serif', color: '#0B1D35', textDecorationColor: '#C9A84C' }}
                      onClick={() => onSelectTour(tour)}>
                    {tour.title}
                  </h3>

                  <p className="text-sm truncate-2 flex-grow" style={{ color: '#64748B', lineHeight: 1.6 }}>
                    {tour.summary}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1.5">
                    {tour.highlights.slice(0, 3).map((h, i) => (
                      <span key={i} className="text-xs px-2.5 py-0.5 rounded-full font-medium"
                            style={{ background: 'rgba(201,168,76,.1)', color: '#9A6F22', border: '1px solid rgba(201,168,76,.25)' }}>
                        {h}
                      </span>
                    ))}
                  </div>

                  <hr style={{ borderColor: '#E8E3DA' }} />

                  {/* Price + CTA */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-medium" style={{ color: '#94A3B8' }}>Start from</span>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-2xl font-extrabold" style={{ fontFamily: 'Playfair Display, serif', color: '#0B1D35' }}>
                          {sym}{fmt(tour.price)}
                        </span>
                        {tour.originalPrice && (
                          <span className="text-xs line-through" style={{ color: '#94A3B8' }}>
                            {sym}{fmt(tour.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => onSelectTour(tour)}
                        className="btn btn-sm" style={{ background: '#F1F5F9', color: '#0B1D35', borderRadius: 10 }}>
                        <Eye size={14} />
                      </button>
                      <button onClick={() => onSelectTour(tour)}
                        className="btn btn-primary btn-sm">
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* ── List View ── */}
        {view === 'list' && (
          <div className="flex flex-col gap-5">
            {filtered.map((tour) => (
              <div key={tour.id} className="card flex flex-col sm:flex-row overflow-hidden transition-all duration-300 hover:shadow-lg">
                <div className="relative shrink-0" style={{ width: '100%', maxWidth: 260, height: 200 }}>
                  <img src={tour.image} alt={tour.title}
                    className="w-full h-full object-cover"
                    onError={e => { e.target.src = '/images/nile_cruise_hero.jpg'; }} />
                  <span className="absolute top-3 left-3 pill" style={{ background: 'rgba(11,29,53,.85)', color: '#E8C96D', border: '1px solid rgba(201,168,76,.4)' }}>
                    {tour.badge}
                  </span>
                </div>
                <div className="flex flex-col flex-grow p-5 gap-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#C9A84C' }}>
                      {tour.destination} · {tour.category}
                    </span>
                    <StarRow rating={tour.rating} size={13} />
                  </div>
                  <h3 className="font-display font-bold text-xl cursor-pointer"
                      style={{ fontFamily: 'Playfair Display, serif', color: '#0B1D35' }}
                      onClick={() => onSelectTour(tour)}>
                    {tour.title}
                  </h3>
                  <p className="text-sm truncate-2" style={{ color: '#64748B' }}>{tour.summary}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-xs" style={{ color: '#94A3B8' }}>From</span>
                      <div className="font-display text-2xl font-extrabold" style={{ fontFamily: 'Playfair Display, serif', color: '#0B1D35' }}>
                        {sym}{fmt(tour.price)}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => onSelectTour(tour)} className="btn btn-outline btn-sm">Details</button>
                      <button onClick={() => onSelectTour(tour)} className="btn btn-primary btn-sm">Book Now</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
