import React, { useState } from 'react';
import { Compass, ArrowRight, ArrowLeft, Check, Sparkles, Send, ShieldCheck, Clock } from 'lucide-react';

export default function TripPlannerWizard({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [selectedDestinations, setSelectedDestinations] = useState(['Luxor', 'Aswan']);
  const [selectedStyle, setSelectedStyle] = useState('5-Star Nile Cruise');
  const [partySize, setPartySize] = useState('Couple (2 Guests)');
  const [budgetTier, setBudgetTier] = useState('$500 - $1,000 per person');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleDest = (dest) => {
    if (selectedDestinations.includes(dest)) {
      setSelectedDestinations(selectedDestinations.filter(d => d !== dest));
    } else {
      setSelectedDestinations([...selectedDestinations, dest]);
    }
  };

  const handleFinish = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-3xl p-6 sm:p-10" onClick={(e) => e.stopPropagation()}>
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
          <div>
            <span className="text-[#c69214] font-bold text-xs uppercase tracking-widest block mb-1">
              Interactive Trip Builder
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#091527]">
              Design Your Custom Egypt Journey
            </h2>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-[#c69214]">Step {step} of 4</span>
            <div className="w-28 h-2 bg-slate-200 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#c69214] to-[#e5be53] transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-12 flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <Check className="w-10 h-10" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-[#091527] mb-2">
              Custom Itinerary Generated!
            </h3>
            <p className="text-slate-600 text-sm max-w-md mb-6 leading-relaxed">
              Thank you, <strong>{name}</strong>. Our senior Egyptology planner has received your selections:
            </p>
            <div className="bg-[#091527] text-white p-4 rounded-2xl text-xs max-w-md w-full mb-6 text-left space-y-2">
              <div>📍 <strong>Destinations:</strong> {selectedDestinations.join(', ')}</div>
              <div>⛵ <strong>Travel Style:</strong> {selectedStyle}</div>
              <div>👥 <strong>Travel Party:</strong> {partySize}</div>
              <div className="pt-2 border-t border-white/20 text-[#e5be53] font-bold flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#c69214]" />
                Individual quote reply sent to {email} today!
              </div>
            </div>
            <button onClick={onClose} className="btn-gold text-xs px-8 py-3">
              Close Wizard
            </button>
          </div>
        ) : (
          <div>
            {/* Step 1: Select Destinations */}
            {step === 1 && (
              <div className="animate-fadeIn">
                <h3 className="font-heading text-lg font-bold text-[#091527] mb-4">
                  1. Which Egypt destinations would you like to visit?
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  {[
                    { name: 'Luxor', img: '/images/luxor_karnak.jpg' },
                    { name: 'Aswan', img: '/images/aswan_philae.jpg' },
                    { name: 'Cairo', img: '/images/cairo_pyramids.jpg' },
                    { name: 'Hurghada', img: '/images/hurghada_resort.jpg' }
                  ].map((item) => {
                    const isSelected = selectedDestinations.includes(item.name);
                    return (
                      <div
                        key={item.name}
                        onClick={() => toggleDest(item.name)}
                        className={`relative rounded-xl overflow-hidden cursor-pointer h-36 border-2 transition-all flex flex-col justify-end p-3 ${
                          isSelected ? 'border-[#c69214] ring-4 ring-[#c69214]/20 scale-102' : 'border-transparent opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img src={item.img} alt={item.name} className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="relative z-10 flex items-center justify-between text-white">
                          <span className="font-bold text-sm">{item.name}</span>
                          {isSelected && <Check className="w-4 h-4 text-[#e5be53]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Choose Cruise & Travel Style */}
            {step === 2 && (
              <div className="animate-fadeIn">
                <h3 className="font-heading text-lg font-bold text-[#091527] mb-4">
                  2. Select your preferred voyage style:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    { title: '5-Star Luxury Nile Cruise', desc: 'Floating palace hotel with pool, sun deck, and full board.' },
                    { title: 'Private Dahabiya Sailboat', desc: 'Exclusive 8-cabin wooden sailboat docking at private islands.' },
                    { title: 'Classic Cultural Tour', desc: 'Guided land exploration of Pyramids, Temples, and Museums.' },
                    { title: 'Holy Family Pilgrimage', desc: 'Spiritual trail visiting historic Coptic shrines and Mt. Sinai.' }
                  ].map((style) => (
                    <div
                      key={style.title}
                      onClick={() => setSelectedStyle(style.title)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedStyle === style.title
                          ? 'border-[#c69214] bg-[#091527]/5 font-bold'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <h4 className="text-sm font-bold text-[#091527] mb-1">{style.title}</h4>
                      <p className="text-xs text-slate-500 font-normal leading-relaxed">{style.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Party Size & Budget */}
            {step === 3 && (
              <div className="animate-fadeIn">
                <h3 className="font-heading text-lg font-bold text-[#091527] mb-4">
                  3. Travel Party & Estimated Budget
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">Travel Party Size</label>
                    <div className="flex flex-col gap-2">
                      {['Solo Traveler', 'Couple (2 Guests)', 'Small Family (3-5)', 'Large Group / Agency (6+)'].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPartySize(p)}
                          className={`p-3 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer ${
                            partySize === p ? 'bg-[#091527] text-[#e5be53] border-[#c69214]' : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">Budget Target per Person</label>
                    <div className="flex flex-col gap-2">
                      {['$500 - $800 (Standard)', '$800 - $1,200 (Deluxe 5-Star)', '$1,200 - $2,500 (VIP Dahabiya)', 'Wholesale B2B Rate'].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudgetTier(b)}
                          className={`p-3 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer ${
                            budgetTier === b ? 'bg-[#091527] text-[#e5be53] border-[#c69214]' : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Contact Details */}
            {step === 4 && (
              <form onSubmit={handleFinish} className="animate-fadeIn">
                <h3 className="font-heading text-lg font-bold text-[#091527] mb-4">
                  4. Where should we send your customized itinerary & quote?
                </h3>
                <div className="flex flex-col gap-4 mb-8">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Pierre Dubois"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="pierre@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-1">WhatsApp / Phone</label>
                    <input
                      type="tel"
                      required
                      placeholder="+33 6 0000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800"
                    />
                  </div>
                </div>
              </form>
            )}

            {/* Wizard Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="btn-dark text-xs py-2.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous Step</span>
                </button>
              ) : <div />}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="btn-gold text-xs py-2.5 px-6"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  className="btn-gold text-xs py-2.5 px-8 font-bold"
                >
                  <Send className="w-4 h-4" />
                  <span>Generate My Itinerary</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
