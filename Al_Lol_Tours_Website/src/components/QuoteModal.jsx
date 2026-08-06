import React, { useState } from 'react';
import { X, Send, Compass, Clock, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { translations } from '../data/toursData';

export default function QuoteModal({ isOpen, mode, lang, onClose }) {
  if (!isOpen) return null;
  const t = translations[lang] || translations.en;

  const [quoteType, setQuoteType] = useState(mode === 'agency' ? 'agency' : 'individual');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredCruise, setPreferredCruise] = useState('Nile Cruise');
  const [travelersCount, setTravelersCount] = useState('2 Guests');
  const [approxMonth, setApproxMonth] = useState('Next Month');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-2xl p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition-colors cursor-pointer border-none"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10 flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-[#091527] mb-2">
              Custom Quote Request Submitted!
            </h3>
            <p className="text-slate-600 text-sm max-w-md mb-6 leading-relaxed">
              We have received your custom specifications, <strong>{name}</strong>.
            </p>

            <div className="bg-[#091527] text-white p-4 rounded-xl text-xs font-medium mb-6 max-w-md">
              {quoteType === 'agency' ? (
                <span className="flex items-center justify-center gap-2 text-[#e5be53] font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  Travel Agency / Group SLA: Quote delivered within 24 hours.
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2 text-[#e5be53] font-bold">
                  <Clock className="w-4 h-4" />
                  Individual Quote SLA: Answered same day!
                </span>
              )}
            </div>

            <button onClick={onClose} className="btn-gold text-xs px-6 py-2.5">
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex items-center gap-2 text-[#c69214] font-bold text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Tailor Your Experience</span>
            </div>

            <h2 className="font-heading text-2xl font-bold text-[#091527]">
              Request Custom Itinerary & Quote
            </h2>

            {/* Mode Switcher */}
            <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setQuoteType('individual')}
                className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                  quoteType === 'individual' ? 'bg-[#091527] text-[#e5be53] shadow' : 'text-slate-600'
                }`}
              >
                Individual Traveler / Family
              </button>
              <button
                type="button"
                onClick={() => setQuoteType('agency')}
                className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                  quoteType === 'agency' ? 'bg-[#091527] text-[#e5be53] shadow' : 'text-slate-600'
                }`}
              >
                Travel Agency / Group (24h SLA)
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Your Name / Agency</label>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Preferred Voyage</label>
                <select
                  value={preferredCruise}
                  onChange={(e) => setPreferredCruise(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800"
                >
                  <option value="Nile Cruise">5-Star Nile Cruise</option>
                  <option value="Dahabiya">Private Dahabiya Sailboat</option>
                  <option value="Classic Tour">Cairo & Pyramids Tour</option>
                  <option value="Pilgrimage">Church & Holy Land Trail</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Number of Guests</label>
                <select
                  value={travelersCount}
                  onChange={(e) => setTravelersCount(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800"
                >
                  <option value="1 Guest">1 Solo Guest</option>
                  <option value="2 Guests">2 Guests (Couple)</option>
                  <option value="3-5 Guests">Small Family (3-5)</option>
                  <option value="6-15 Group">Group (6-15)</option>
                  <option value="15+ B2B Agency">Large Agency Group (15+)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase">Target Month</label>
                <select
                  value={approxMonth}
                  onChange={(e) => setApproxMonth(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800"
                >
                  <option value="Immediate">This Month</option>
                  <option value="Next Month">Next Month</option>
                  <option value="Winter Season">Autumn / Winter Peak</option>
                  <option value="Spring Season">Spring / Easter</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase">Specific Wishes & Preferences</label>
              <textarea
                rows={3}
                placeholder="Mention flight details, specific hotel preferences, dietary requirements, or B2B commission structure..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800"
              />
            </div>

            {/* SLA Info */}
            <div className="bg-[#091527] text-white p-3 rounded-xl text-xs font-medium flex items-center justify-between">
              <span>
                {quoteType === 'agency' ? '🏢 Travel Agency / Group: 24h Quote Answer Guaranteed' : '⚡ Individual Quote: Answered Same Day'}
              </span>
            </div>

            <button
              type="submit"
              className="btn-gold justify-center py-3 text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg"
            >
              <Send className="w-4 h-4" />
              <span>Send Quote Request Now</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
