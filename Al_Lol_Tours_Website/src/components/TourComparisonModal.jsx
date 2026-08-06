import React from 'react';
import { X, Check, ArrowRight, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { toursData } from '../data/toursData';

export default function TourComparisonModal({ isOpen, compareIds, onClose, onSelectTour }) {
  if (!isOpen || !compareIds || compareIds.length === 0) return null;

  const compareTours = toursData.filter(t => compareIds.includes(t.id));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-5xl p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
          <div>
            <span className="text-[#c69214] font-bold text-xs uppercase tracking-widest block mb-1">
              Side-by-Side Analysis
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#091527] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#c69214]" />
              Compare Nile Voyages & Tours
            </h2>
          </div>

          <button
            onClick={onClose}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition-colors cursor-pointer border-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comparison Table Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-3 w-1/4 font-bold text-slate-400 uppercase text-xs">Feature</th>
                {compareTours.map(t => (
                  <th key={t.id} className="p-3 w-1/3 text-center align-top">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between h-full">
                      <div className="h-32 rounded-lg overflow-hidden mb-3">
                        <img src={t.image} alt={t.title} className="w-full h-full object-cover" />
                      </div>
                      <span className="badge-gold text-[10px] mb-1 inline-block">{t.category}</span>
                      <h4 className="font-heading text-sm font-bold text-[#091527] line-clamp-2 mb-2">
                        {t.title}
                      </h4>
                      <div className="font-heading text-lg font-extrabold text-[#091527] mb-3">
                        ${t.pricePerPerson} <span className="text-xs text-slate-400 font-normal">/ person</span>
                      </div>
                      <button
                        onClick={() => { onClose(); onSelectTour(t); }}
                        className="btn-gold w-full text-center justify-center text-xs py-2"
                      >
                        View Itinerary
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3 font-bold text-slate-500">Destination</td>
                {compareTours.map(t => (
                  <td key={t.id} className="p-3 text-center font-semibold text-slate-800">{t.destination}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-500">Duration</td>
                {compareTours.map(t => (
                  <td key={t.id} className="p-3 text-center text-slate-800">{t.durationDays} Days / {t.durationNights} Nights</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-500">Rating</td>
                {compareTours.map(t => (
                  <td key={t.id} className="p-3 text-center font-bold text-amber-500 flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{t.rating} / 5</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-500">Accommodation Type</td>
                {compareTours.map(t => (
                  <td key={t.id} className="p-3 text-center text-xs font-medium text-slate-700">{t.cabinType || '5-Star Deluxe Cabin'}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-500">Dining Board</td>
                {compareTours.map(t => (
                  <td key={t.id} className="p-3 text-center text-xs font-medium text-slate-700">{t.dining || 'Full Board (3 Meals)'}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-500">Best Suited For</td>
                {compareTours.map(t => (
                  <td key={t.id} className="p-3 text-center">
                    <div className="flex flex-wrap gap-1 justify-center">
                      {t.audiences.map((a, i) => (
                        <span key={i} className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded">
                          {a}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
