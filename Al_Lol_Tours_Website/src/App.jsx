import React, { useState } from 'react';
import Navbar              from './components/Navbar';
import Hero                from './components/Hero';
import FeaturedTours       from './components/FeaturedTours';
import WhyChooseUs         from './components/WhyChooseUs';
import Destinations        from './components/Destinations';
import Statistics          from './components/Statistics';
import Testimonials        from './components/Testimonials';
import Gallery             from './components/Gallery';
import AboutUs             from './components/AboutUs';
import FaqSection          from './components/FaqSection';
import CtaBanner           from './components/CtaBanner';
import ContactSection      from './components/ContactSection';
import Footer              from './components/Footer';
import TourDetailsModal    from './components/TourDetailsModal';
import WhatsAppWidget      from './components/WhatsAppWidget';
import RecentBookingsToast from './components/RecentBookingsToast';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const [lang,         setLang]         = useState('en');
  const [currency,     setCurrency]     = useState('USD');
  const [selectedTour, setSelectedTour] = useState(null);
  const [heroFilter,   setHeroFilter]   = useState({});

  // Activate scroll-reveal on all .reveal elements
  useScrollReveal();

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearch = (filter) => {
    setHeroFilter(filter);
    setTimeout(() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' }), 150);
  };

  const handleSelectDestination = (name) => {
    setHeroFilter({ destination: name });
    setTimeout(() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' }), 150);
  };

  return (
    <>
      {/* ── Navigation ── */}
      <Navbar
        lang={lang} setLang={setLang}
        currency={currency} setCurrency={setCurrency}
        onQuote={scrollToContact}
      />

      {/* ── Page Sections ── */}
      <main>
        <Hero onSearch={handleSearch} onQuote={scrollToContact} />

        <FeaturedTours
          currency={currency}
          activeFilter={heroFilter}
          onSelectTour={setSelectedTour}
          onQuote={scrollToContact}
        />

        <WhyChooseUs />

        <Destinations onSelect={handleSelectDestination} />

        <Statistics />

        <Testimonials />

        <div id="gallery">
          <Gallery />
        </div>

        <AboutUs />

        <div id="faq">
          <FaqSection />
        </div>

        <CtaBanner onQuote={scrollToContact} />

        <ContactSection />
      </main>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Floating Widgets ── */}
      <WhatsAppWidget />
      <RecentBookingsToast />

      {/* ── Tour Detail Modal ── */}
      {selectedTour && (
        <TourDetailsModal
          tour={selectedTour}
          currency={currency}
          onClose={() => setSelectedTour(null)}
          onQuote={scrollToContact}
        />
      )}
    </>
  );
}
