// ══════════════════════════════════════════════════════════════
// CURATED DATA — High-Resolution Photography + Premium Content
// ══════════════════════════════════════════════════════════════

// ── Hero Slides (curated editorial photography) ──────────────
export const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=1920&q=85&fit=crop',
    video: 'https://cdn.coverr.co/videos/coverr-pyramids-of-giza-at-sunset-3609/1080p.mp4',
    poster: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=1920&q=80&fit=crop',
    headline: 'Discover the Magic',
    headline2: 'of Egypt',
    sub: 'Luxury Nile Cruises · Private Tours · Unforgettable Adventures',
    label: 'Cairo & The Great Pyramids',
  },
  {
    image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=1920&q=85&fit=crop',
    headline: 'Float Above',
    headline2: 'Ancient Luxor',
    sub: 'Hot Air Balloon Rides · Temple Tours · Valley of the Kings',
    label: 'Luxor · Upper Egypt',
  },
  {
    image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1920&q=85&fit=crop',
    headline: 'Sail the Sacred',
    headline2: 'River Nile',
    sub: 'Private Dahabiya Sailboats · 5-Star Nile Cruises · Nubian Culture',
    label: 'Aswan · The Nile',
  },
  {
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&q=85&fit=crop',
    headline: 'Dive Into the',
    headline2: 'Red Sea Paradise',
    sub: 'Crystal Waters · Coral Reefs · Giftun Island · Desert Safari',
    label: 'Hurghada · Red Sea',
  },
];

// ── Navigation ───────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Home',        id: 'home' },
  { label: 'Tours',       id: 'tours' },
  { label: 'Destinations',id: 'destinations' },
  { label: 'About',       id: 'about' },
  { label: 'Gallery',     id: 'gallery' },
  { label: 'Contact',     id: 'contact' },
];

// ── Tours (curated high-quality Unsplash) ────────────────────
export const TOURS = [
  {
    id: 'cairo-luxor-redsea',
    title: 'Cairo, Luxor & Red Sea Grand Tour',
    dest: 'Cairo · Luxor · Hurghada',
    category: 'Classic Tour',
    days: 9, nights: 8,
    price: 1590, originalPrice: 1850,
    rating: 4.9, reviews: 184,
    badge: 'Best Seller',
    badgeColor: '#C9A84C',
    image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800&q=85&fit=crop&ar=4:3',
    summary: 'The ultimate Egypt adventure — Pyramids, Sphinx, Valley of the Kings, Nile cruise, and Red Sea beach in one seamless journey.',
    highlights: ['Giza Pyramids & Sphinx', 'Valley of the Kings', 'Nile River Cruise', 'Hurghada Beach'],
    includes: ['All Domestic Flights', '5-Star Hotels', 'Full Board Meals', 'Private Egyptologist Guide'],
    excludes: ['Egypt Visa ($25)', 'Gratuities'],
    itinerary: [
      { day: 1, title: 'Cairo Arrival & Welcome', desc: 'VIP airport reception, 5-star hotel check-in, welcome dinner with Pyramids view.' },
      { day: 2, title: 'Giza Pyramids & Sphinx', desc: 'Private guided tour of the Great Pyramids, Sphinx, and Step Pyramid at Saqqara.' },
      { day: 3, title: 'Grand Egyptian Museum', desc: "World's largest archaeological museum. Afternoon flight to Luxor." },
      { day: 4, title: 'Karnak & Luxor Temples', desc: 'Majestic Karnak complex and illuminated Luxor Temple sound & light show.' },
      { day: 5, title: 'Valley of the Kings', desc: 'Tombs of the pharaohs, Queen Hatshepsut temple, Colossi of Memnon.' },
      { day: 6, title: 'Edfu & Kom Ombo Temples', desc: 'Best-preserved Temple of Horus and the dual temple of Sobek & Haroeris.' },
      { day: 7, title: 'Aswan: Philae Island', desc: 'Philae Island by motorboat, High Dam, felucca sunset cruise.' },
      { day: 8, title: 'Hurghada Red Sea Beach', desc: '5-star beachfront resort, afternoon snorkeling, seafront dinner.' },
      { day: 9, title: 'Departure', desc: 'Optional morning snorkeling, return flight to Cairo for international departure.' },
    ],
  },
  {
    id: 'luxor-aswan-3d',
    title: '3-Day Luxor, Aswan & Abu Simbel',
    dest: 'Luxor · Aswan',
    category: 'Nile Cruise',
    days: 3, nights: 2,
    price: 660, originalPrice: 790,
    rating: 4.8, reviews: 142,
    badge: 'Quick Escape',
    badgeColor: '#0891B2',
    image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=800&q=85&fit=crop&ar=4:3',
    summary: "A perfectly curated short escape — Luxor temples, Valley of the Kings, and Aswan's serene Nile aboard a 5-star cruise.",
    highlights: ['Karnak Temple', 'Valley of the Kings', 'Philae Island', 'Abu Simbel Option'],
    includes: ['2 Nights 5-Star Cruise', 'Full Board', 'All Entry Fees', 'English/French/Spanish Guide'],
    excludes: ['Abu Simbel Entry', 'Tipping'],
    itinerary: [
      { day: 1, title: 'Luxor East & West Bank', desc: 'Karnak Temple, Valley of the Kings, Hatshepsut Temple, Colossi of Memnon.' },
      { day: 2, title: 'Edfu & Kom Ombo', desc: 'Temple of Horus by horse carriage. Sunset visit to Kom Ombo.' },
      { day: 3, title: 'Aswan: Philae & Departure', desc: 'Philae Island Temple, High Dam. Optional Abu Simbel dawn excursion.' },
    ],
  },
  {
    id: 'dahabiya',
    title: 'Exclusive Private Dahabiya Voyage',
    dest: 'Luxor → Aswan',
    category: 'Dahabiya',
    days: 6, nights: 5,
    price: 1250, originalPrice: 1500,
    rating: 5.0, reviews: 64,
    badge: 'Ultra Luxury',
    badgeColor: '#7C3AED',
    image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=85&fit=crop&ar=4:3',
    summary: 'Glide silently on a hand-crafted wooden Dahabiya, docking at secret islands inaccessible to large ships, dining under the stars.',
    highlights: ['Private Wooden Sailboat', 'Secret Nile Islands', 'Private Chef Dining', 'El Kab Ancient Tombs'],
    includes: ['5 Nights Luxury Suite', 'Private Executive Chef', 'Egyptologist Guide', 'Private Shore Excursions'],
    excludes: ['International Flights', 'Personal Expenses'],
    itinerary: [
      { day: 1, title: 'Welcome Aboard Aswan', desc: 'Champagne welcome. Sail toward Herdiab Island for sunset dinner.' },
      { day: 2, title: 'Gebel El Silsila', desc: 'Pharaonic sandstone quarries. Shore candlelit dinner.' },
      { day: 3, title: 'Edfu Temple', desc: 'Private dawn visit to Temple of Horus. Sail onward through Nile countryside.' },
      { day: 4, title: 'Secret Nile Islands', desc: 'Explore hidden islands inaccessible to large ships. Picnic on the riverbank.' },
      { day: 5, title: 'Esna Lock & Luxor', desc: 'Cross through Esna Lock. Arrive in Luxor, sunset rooftop dinner.' },
      { day: 6, title: 'Luxor West Bank & Farewell', desc: 'Private dawn hot air balloon. Valley of the Kings. Farewell lunch.' },
    ],
  },
  {
    id: 'pyramids-alex',
    title: 'Pyramids, Alexandria & Nile Grand',
    dest: 'Cairo · Alexandria · Nile',
    category: 'Classic Tour',
    days: 10, nights: 9,
    price: 1735, originalPrice: 1990,
    rating: 5.0, reviews: 98,
    badge: 'VIP Package',
    badgeColor: '#0B2545',
    image: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=85&fit=crop&ar=4:3',
    summary: "Egypt's most comprehensive experience — ancient Pyramids, coastal Alexandria, Nile Valley temples, and a complete luxury cruise.",
    highlights: ['Great Pyramids & Sphinx', 'Alexandria Citadel', 'Egyptian Museum', 'Complete Nile Cruise'],
    includes: ['All Domestic Flights', 'VIP Hotels', 'Full Board', 'Private Tour Manager'],
    excludes: ['International Flights'],
    itinerary: [
      { day: 1, title: 'Cairo Arrival', desc: 'VIP reception, 5-star hotel.' },
      { day: 2, title: 'Giza Pyramids', desc: 'Full-day Pyramids tour with private Egyptologist.' },
      { day: 3, title: 'Alexandria Day Trip', desc: 'Citadel of Qaitbay, Catacombs, Bibliotheca Alexandrina.' },
    ],
  },
  {
    id: 'redsea',
    title: 'Red Sea Diving & Nile Explorer',
    dest: 'Hurghada · Luxor',
    category: 'Classic Tour',
    days: 6, nights: 5,
    price: 690, originalPrice: 850,
    rating: 4.7, reviews: 78,
    badge: 'Most Popular',
    badgeColor: '#059669',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=85&fit=crop&ar=4:3',
    summary: '3 days at a crystal Red Sea all-inclusive resort with world-class diving, then 3 days exploring ancient Nile temples.',
    highlights: ['Giftun Island Snorkeling', 'All-Inclusive Resort', 'Karnak Temple', 'Luxor & Aswan'],
    includes: ['All-Inclusive Resort', 'Full-Board Cruise', 'Private Transfers', 'Egyptologist Guide'],
    excludes: ['Tipping', 'Optional Water Sports'],
    itinerary: [
      { day: 1, title: 'Hurghada Arrival', desc: '5-star beachfront resort check-in, welcome cocktail.' },
      { day: 2, title: 'Giftun Island & Diving', desc: 'Full-day boat trip to Giftun Island. Snorkeling and diving.' },
      { day: 3, title: 'Beach & Spa Day', desc: 'All-inclusive resort, spa treatments, sunset desert quad biking.' },
    ],
  },
  {
    id: 'holy-family',
    title: 'Holy Family Trail Pilgrimage',
    dest: 'Cairo · Sinai · Monasteries',
    category: 'Church & Pilgrimage',
    days: 7, nights: 6,
    price: 880, originalPrice: 1050,
    rating: 4.9, reviews: 95,
    badge: 'Sacred Journey',
    badgeColor: '#92400E',
    image: 'https://images.unsplash.com/photo-1551634979-2b11f8c946fe?w=800&q=85&fit=crop&ar=4:3',
    summary: "Trace the sacred path of the Holy Family through Egypt — Coptic Cairo, ancient monasteries, and a sunrise ascent of Mount Sinai.",
    highlights: ['Hanging Church', 'Wadi El Natrun Monasteries', "St. Catherine's", 'Mount Sinai Sunrise'],
    includes: ['Group Church Rates', 'Private AC Bus', 'Full Board Meals', 'Spiritual Guide'],
    excludes: ['International Flights'],
    itinerary: [
      { day: 1, title: 'Cairo Arrival', desc: 'Welcome, Old Cairo orientation walk.' },
      { day: 2, title: 'Coptic Cairo', desc: 'Hanging Church, Abu Serga, Ben Ezra Synagogue.' },
      { day: 3, title: 'Wadi El Natrun', desc: 'Ancient Coptic monasteries in the Western Desert.' },
    ],
  },
];

// ── Destinations (curated editorial photography) ─────────────
export const DESTINATIONS = [
  {
    name: 'Cairo',
    arabicName: 'القاهرة',
    tours: 18,
    temp: '26°C',
    image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=700&q=85&fit=crop',
    desc: 'Great Pyramids, Sphinx & Egyptian Museum',
  },
  {
    name: 'Luxor',
    arabicName: 'الأقصر',
    tours: 14,
    temp: '28°C',
    image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=700&q=85&fit=crop',
    desc: 'Valley of the Kings & Karnak Temple',
  },
  {
    name: 'Aswan',
    arabicName: 'أسوان',
    tours: 12,
    temp: '31°C',
    image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=700&q=85&fit=crop',
    desc: 'Philae Island & Nubian Culture',
  },
  {
    name: 'Hurghada',
    arabicName: 'الغردقة',
    tours: 9,
    temp: '29°C',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=700&q=85&fit=crop',
    desc: 'Red Sea Coral Reefs & Beach Resorts',
  },
  {
    name: 'Alexandria',
    arabicName: 'الإسكندرية',
    tours: 7,
    temp: '24°C',
    image: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=700&q=85&fit=crop',
    desc: 'Citadel of Qaitbay & Mediterranean Coast',
  },
  {
    name: 'Siwa Oasis',
    arabicName: 'سيوة',
    tours: 5,
    temp: '27°C',
    image: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=700&q=85&fit=crop',
    desc: 'Desert Safari, Salt Lakes & Ancient Oracle',
  },
];

// ── Why Choose Us ────────────────────────────────────────────
export const WHY_US = [
  { icon: '🏆', title: 'Local Expert Guides',       desc: 'Licensed Egyptologists fluent in English, French, Spanish, Italian & German with 18+ years of expertise.' },
  { icon: '💰', title: 'Best Price Guarantee',       desc: "Find the same tour cheaper anywhere else and we'll match it — or you get a 10% extra discount." },
  { icon: '📞', title: '24/7 Customer Support',      desc: "Round-the-clock assistance on WhatsApp, phone, and email. We're always one message away." },
  { icon: '🔒', title: 'Secure & Trusted Booking',   desc: 'SSL-encrypted bookings. Egyptian Ministry of Tourism certified. Fully insured since 2006.' },
  { icon: '✏️', title: 'Flexible Cancellation',      desc: 'Life happens. Free cancellation up to 30 days before departure. No questions asked.' },
  { icon: '✨', title: 'Customized Itineraries',     desc: 'Every trip is tailor-made to your dates, budget, group size, and dream list. No cookie-cutter packages.' },
];

// ── Testimonials ─────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1, name: 'Sophie & Pierre Laurent', location: 'Paris, France',
    tour: 'Private Dahabiya Voyage', rating: 5,
    text: 'Sailing on the Dahabiya at sunset, completely alone on the Nile with our private chef — pure magic. Al Lol arranged every detail perfectly. We will return next year!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80&fit=crop&crop=face',
  },
  {
    id: 2, name: 'David & Helen Miller', location: 'London, United Kingdom',
    tour: 'Cairo, Luxor & Red Sea Grand Tour', rating: 5,
    text: 'Flawless from first to last day. The private Egyptologist guide was exceptional — brought history to life at every temple. The 9-day itinerary was perfectly paced.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80&fit=crop&crop=face',
  },
  {
    id: 3, name: 'Maria & Carlos Gomez', location: 'Madrid, Spain',
    tour: '3-Day Luxor & Aswan Package', rating: 5,
    text: 'Incredible desde el primer día. La guía en español, el crucero del Nilo, las playas de Hurghada — todo impecable. Al Lol superó todas nuestras expectativas.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80&fit=crop&crop=face',
  },
  {
    id: 4, name: 'James & Emma Thompson', location: 'Sydney, Australia',
    tour: 'Pyramids & Alexandria Grand Tour', rating: 5,
    text: 'We were nervous about booking Egypt for the first time but Al Lol Tours made everything seamless. The VIP airport service, the guides, the hotels — all 10 out of 10.',
    avatar: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=150&q=80&fit=crop&crop=face',
  },
];

// ── Statistics ────────────────────────────────────────────────
export const STATS = [
  { value: 25,   suffix: '+', label: 'Years Experience', iconKey: 'award' },
  { value: 15000, suffix: '+', label: 'Happy Travellers', iconKey: 'plane' },
  { value: 500,  suffix: '+', label: 'Tours & Packages', iconKey: 'compass' },
  { value: 4.9,  suffix: '/5', label: 'Average Rating',  iconKey: 'star' },
];

// ── Gallery (curated, diverse aspect ratios for masonry) ─────
export const GALLERY_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&q=85&fit=crop', alt: 'Great Pyramids of Giza at golden hour', height: 320 },
  { src: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=600&q=85&fit=crop', alt: 'Hot air balloons at sunrise over Luxor', height: 220 },
  { src: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=600&q=85&fit=crop', alt: 'Traditional felucca sailing on the Nile, Aswan', height: 260 },
  { src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=85&fit=crop', alt: 'Crystal clear Red Sea waters, Hurghada', height: 240 },
  { src: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=600&q=85&fit=crop', alt: 'Citadel of Qaitbay, Alexandria coastline', height: 200 },
  { src: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=600&q=85&fit=crop', alt: 'Desert sunset, Siwa Oasis', height: 280 },
  { src: 'https://images.unsplash.com/photo-1551634979-2b11f8c946fe?w=600&q=85&fit=crop', alt: 'Ancient temple columns at Karnak', height: 240 },
  { src: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=600&q=85&fit=crop', alt: 'Colorful Egyptian spice market', height: 200 },
];

// ── FAQ ──────────────────────────────────────────────────────
export const FAQS = [
  { q: 'Do I need a visa to visit Egypt?', a: 'Citizens of the UK, EU, USA, Canada, and Australia can get a 30-day e-Visa online for $25, or obtain a visa on arrival at Cairo, Luxor, or Hurghada airports.' },
  { q: 'What is the difference between a Nile Cruise and a Dahabiya?', a: 'A 5-Star Nile Cruise ship (40–70 cabins) is a floating hotel with a pool, sundeck, and nightly entertainment. A Dahabiya is an intimate 6–10 cabin wooden sailboat that glides silently and docks at secluded Nile islands inaccessible to large ships.' },
  { q: 'How quickly do you respond to quote requests?', a: 'Individual and family quotes are answered the same day. Travel agency and B2B group quotes carry a guaranteed 24-hour response time.' },
  { q: 'Are meals included on Nile cruises?', a: 'All our cruises and Dahabiya voyages are fully Full Board — breakfast, lunch, and a 3-course gourmet dinner are included each day. Tea, coffee, and soft drinks are served with meals.' },
  { q: 'What languages do your guides speak?', a: 'Our licensed Egyptologists are fluent in English, French, Spanish, Italian, and German. Please specify your preferred language at booking.' },
  { q: 'Is Egypt safe for tourists?', a: 'Yes — Egypt is very safe for tourists, especially on curated guided tours. The tourist infrastructure is excellent and well-policed. Over 15,000 of our guests have had safe, memorable experiences.' },
];

// ── Social Proof Toasts ──────────────────────────────────────
export const RECENT_BOOKINGS = [
  { name: 'Claire & Marc', from: 'Lyon, France',       tour: 'Cairo Luxor Red Sea Grand Tour', ago: '3 min ago' },
  { name: 'James W.',      from: 'London, UK',         tour: 'Private Dahabiya Sailboat',      ago: '11 min ago' },
  { name: 'Elena R.',      from: 'Barcelona, Spain',   tour: '3-Day Luxor & Aswan Package',    ago: '28 min ago' },
  { name: 'Horizon Travel', from: 'Frankfurt, Germany', tour: 'B2B Group Quote Requested',      ago: '1 hr ago' },
];

// ── Currency ─────────────────────────────────────────────────
export const SYMBOL = { USD: '$', EUR: '€', GBP: '£' };
export const RATE   = { USD: 1,   EUR: 0.92, GBP: 0.78 };
