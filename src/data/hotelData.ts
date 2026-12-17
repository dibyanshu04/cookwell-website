export interface RatingBadge {
  platform: string;
  score: string;
  detail: string;
  url: string;
}

export interface RoomCategory {
  id: string;
  name: string;
  subtitle: string;
  occupancy: string;
  bedding: string;
  startingRate: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface BookingChannel {
  name: string;
  label: string;
  url: string;
}

export const SITE_META = {
  brandName: 'Cookwell Hotel & Restaurant',
  loungeName: 'Pie of Sky Lounge',
  fullName: 'Cookwell Hotel & Restaurant | Sidharth Kumar',
  established: 2013,
  founder: 'Sidharth Kumar',
  inauguratedBy: 'Arjun Munda',
  tagline:
    'Multi-cuisine family restaurant, boutique hotel accommodations, and indoor AC banquet hall under one roof — with our Rooftop Lounge & Bar (Pie of Sky) coming soon.',
  cityLabel: 'Simlia, Ratu • Ranchi',
  address:
    "Ground Floor, 1st Floor & 2nd Floor, Ranchi Ring Road (NH 39), Near MS Dhoni's Farm House, Simlia (Simaliya), Ratu, Ranchi, Jharkhand 835222",
  shortAddress:
    "Ranchi Ring Road (NH 39), Near MS Dhoni's Farm House, Simlia, Ratu, Ranchi 835222",
  mapQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Cookwell+Hotel+%26+Restaurant+Simlia+Ratu+Ranchi+835222',
  phones: [
    { label: 'Front Desk & Lounge', display: '+91 95049 77673', raw: '919504977673', href: 'tel:+919504977673' },
    { label: 'Reservations & Events', display: '+91 72600 23549', raw: '917260023549', href: 'tel:+917260023549' },
    { label: 'FabHotel Booking Desk', display: '+91 70424 24242', raw: '917042424242', href: 'tel:+917042424242' },
  ],
  primaryWhatsApp: '919504977673',
  secondaryWhatsApp: '917260023549',
  instagram: {
    handle: '@cookwell_ranchi',
    url: 'https://www.instagram.com/cookwell_ranchi/',
  },
  landmarks: [
    { label: "Near MS Dhoni's Farm House", distance: 'Ranchi Ring Road (NH 39)' },
    { label: 'Birsa Munda Airport', distance: '~11.7 km' },
    { label: 'Ranchi Railway Station', distance: '~14 km' },
  ],
  diningCostForTwo: '₹600 – ₹1,000 for two',
  roomStartingRate: '₹1,349 – ₹1,739 / night',
} as const;

export const RATINGS: RatingBadge[] = [
  {
    platform: 'Google',
    score: '4.5 / 5',
    detail: '428+ reviews',
    url: 'https://www.google.com/search?kgmid=%2Fg%2F11jztlm98b',
  },
  {
    platform: 'Justdial',
    score: '4.5 / 5',
    detail: '442+ ratings',
    url: 'https://www.justdial.com/Ranchi/Cookwell-Hotel-Restaurant-Near-Ms-Dhoni-Farm-House-Ratu/0651PX651-X651-230609163558-C5U3_BZDET',
  },
  {
    platform: 'Zomato',
    score: '4.4 / 5',
    detail: 'Delivery rating',
    url: 'https://www.zomato.com/ranchi/cookwell-restaurant-6-ratu',
  },
];

export const OPERATING_HOURS = [
  {
    title: 'Restaurant & Dining',
    hours: '7:00 AM – 11:00 PM',
    note: 'Open daily (Monday – Sunday)',
  },
  {
    title: 'Pie of Sky Rooftop Lounge & Bar',
    hours: 'Coming Soon',
    note: 'Rooftop Lounge & Bar launching soon — indoor dining open 7 AM – 11 PM',
  },
  {
    title: 'Zomato Delivery Window',
    hours: '8:00 AM – 10:30 PM',
    note: 'Direct & no-contact delivery',
  },
  {
    title: 'Hotel Front Desk & Security',
    hours: '24 Hours Open',
    note: '24-hour check-in & round-the-clock security',
  },
];

export const SERVICE_MODES = [
  'Indoor Family Dining',
  'Rooftop Lounge & Bar (Coming Soon)',
  'Takeaway',
  'Direct Delivery',
  'No-Contact Delivery',
  'Online Ordering via Zomato',
];

export const PAYMENT_METHODS = [
  'Cash',
  'Credit Cards',
  'Debit Cards',
  'UPI',
  'Google Pay',
  'NFC Mobile Payments',
];

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    subtitle: 'Smart boutique comfort',
    occupancy: 'Max 2 adults (up to 3 guests total)',
    bedding: 'Double Bed · Air-Conditioned',
    startingRate: 'From ₹1,349 / night',
    description:
      'Air-conditioned double-bed sanctuary featuring marble/tile flooring, rainfall shower, work desk, and 25+ Mbps Wi-Fi for transit and leisure guests.',
    highlights: [
      'Air-conditioned double bed',
      '28-inch LCD TV with cable',
      'Rainfall showerhead & toiletries',
      'Complimentary bottled water & kettle',
    ],
    image: '/images/hotel-suite.webp',
    imageAlt: 'Deluxe boutique hotel room interior with warm lighting at Cookwell Hotel',
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    subtitle: 'Upgraded suite experience',
    occupancy: 'Ideal for business & extended stays',
    bedding: 'Upgraded Suite · Dedicated Seating',
    startingRate: 'From ₹1,549 / night',
    description:
      'Upgraded suite accommodation offering expanded lounge seating, a dedicated work desk, in-room tea/coffee station, and serene Ring Road convenience.',
    highlights: [
      'Upgraded suite proportions',
      'Dedicated seating & work zone',
      '25+ Mbps Wi-Fi & cable LCD TV',
      'Locker/safe & daily housekeeping',
    ],
    image: '/images/hotel-suite.webp',
    imageAlt: 'Executive Suite at Cookwell Hotel Ranchi with dark walnut wood and brass lights',
  },
  {
    id: 'family-suite',
    name: 'Family Suite',
    subtitle: 'Tailored for families & groups',
    occupancy: 'Spacious family layout · Kids stay free (existing bedding)',
    bedding: 'Expanded Family Layout · Extra Bed Optional',
    startingRate: 'Up to ₹1,739+ / night',
    description:
      'Thoughtfully proportioned for families visiting Ranchi or attending weddings and banquets in-house, with baby-friendly property amenities downstairs.',
    highlights: [
      'Larger family-friendly layout',
      'Infants (0–5) & kids (6–17) stay free',
      'High chairs & changing tables on site',
      'Direct access to indoor family restaurant & banquet',
    ],
    image: '/images/hotel-suite.webp',
    imageAlt: 'Spacious Family Suite accommodation at Cookwell Hotel',
  },
];

export const IN_ROOM_AMENITIES = [
  'Air Conditioning',
  'Free High-Speed Wi-Fi (25+ Mbps)',
  '28-inch LCD TV with Cable Channels',
  'Electric Kettle (Tea/Coffee Maker)',
  'Work Desk',
  'Seating Area',
  'Wardrobe / Closet',
  'Clothes Rack',
  'Locker / Safe',
  'Ceiling Fan',
  'Telephone',
  'Complimentary Bottled Water',
  'Tile / Marble Flooring',
  'Private Bathroom with Rainfall Showerhead',
  'Fresh Towels',
  'Free Toiletries',
];

export const PROPERTY_FACILITIES = [
  'Free On-Site Self-Parking',
  'Free Street Parking',
  'Valet Parking',
  'Wheelchair-Accessible Entrance, Parking & Restroom',
  'Gender-Neutral Restroom',
  'Baby Changing Tables',
  'High Chairs',
  'Luggage Storage',
  'Daily Housekeeping',
  'Daily Newspaper',
  'Laundry Facilities',
  '24-Hour CCTV Surveillance',
  'Fire Extinguishers',
  'First-Aid Kits',
];

export const HOTEL_POLICIES = [
  {
    label: 'Check-In & Check-Out',
    value: 'Check-in from 12:00 PM · Check-out until 11:00 AM',
  },
  {
    label: 'Identification',
    value: 'Valid government ID proof is mandatory at check-in.',
  },
  {
    label: 'Smoke-Free Property',
    value: 'Smoking is not permitted inside rooms (designated smoking area available).',
  },
  {
    label: 'Accessibility Note',
    value: 'Ground floor accessible; upper floors are accessible by stairs only.',
  },
  {
    label: 'Child & Extra Bed Policy',
    value:
      'Infants (0–5 years) and children (6–17 years) stay free when using existing bedding; extra beds/cots incur additional charges subject to availability.',
  },
];

export const BOOKING_CHANNELS: BookingChannel[] = [
  {
    name: 'FabHotels',
    label: 'Book on FabHotels',
    url: 'https://www.fabhotels.com/hotels-in-ranchi/fabhotel-cookwell-gaqdlgoo.html?utm_source=GMB&utm_medium=organic&utm_campaign=GMB_Traffic',
  },
  {
    name: 'Agoda',
    label: 'Book on Agoda',
    url: 'https://www.agoda.com/en-ca/fabhotel-cookwell-h98185451/hotel/ranchi-in.html',
  },
  {
    name: 'Expedia',
    label: 'Book on Expedia',
    url: 'https://www.expedia.co.in/Ratu-Hotels-Fabhotel-Cookwell.h137468199.Hotel-Information',
  },
  {
    name: 'Justdial',
    label: 'View on Justdial',
    url: 'https://www.justdial.com/Ranchi/Cookwell-Hotel-Restaurant-Near-Ms-Dhoni-Farm-House-Ratu/0651PX651-X651-230609163558-C5U3_BZDET',
  },
];

export const BANQUET_DETAILS = {
  area: '1,200 sq. ft.',
  capacity: 'Up to 80 Guests',
  environment: 'Fully Air-Conditioned Indoor Banquet',
  occasions: [
    'Birthday Parties (Kid-Friendly)',
    'Anniversaries',
    'Wedding Receptions',
    'Engagements',
    'Corporate Lunches & Meetings',
  ],
  services: [
    'Customizable in-house multi-cuisine catering',
    'Tailored vegetarian & non-vegetarian buffet setups',
    'Live music evenings & Sunday DJ nights',
    'Seasonal & holiday event celebrations (such as Christmas Day Party)',
  ],
  image: '/images/banquet-hall.webp',
  imageAlt: 'Cookwell 1,200 sq ft air-conditioned indoor banquet hall setup for 80 guests',
};

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'ambience' | 'kitchen';
}

export const AMBIENCE_GALLERY: GalleryPhoto[] = [
  {
    id: 'facade',
    src: '/images/WhatsApp Image 2026-12-15 at 8.59.40 AM.jpg',
    title: 'Cookwell Exterior & Parking',
    caption: 'Three-floor glass & stone facade on Ranchi Ring Road (NH 39) with free on-site parking',
    category: 'ambience',
  },
  {
    id: 'dining-arch',
    src: '/images/WhatsApp Image 2026-12-15 at 9.00.24 AM.jpg',
    title: 'Indoor Family Dining Hall',
    caption: 'Air-conditioned multi-table dining with plush high-back seating & greenery archway',
    category: 'ambience',
  },
  {
    id: 'dining-counter',
    src: '/images/WhatsApp Image 2026-12-15 at 9.00.47 AM.jpg',
    title: 'Dining Room & Welcome Counter',
    caption: 'Spacious family layout suited for breakfast, lunch, and evening gatherings',
    category: 'ambience',
  },
  {
    id: 'dining-pillars',
    src: '/images/WhatsApp Image 2026-12-15 at 9.01.50 AM.jpg',
    title: 'Group & Family Seating',
    caption: 'Warm wood-accented interiors with table service & instant QR menu access',
    category: 'ambience',
  },
];

export const KITCHEN_GALLERY: GalleryPhoto[] = [
  {
    id: 'grilled-chicken-platter',
    src: '/images/WhatsApp Image 2026-12-15 at 12.29.58 AM.jpg',
    title: 'Herb Grilled Chicken Platter',
    caption: 'Pan-seared herb chicken with piped mashed potato, sautéed veggies & pepper jus',
    category: 'kitchen',
  },
  {
    id: 'grilled-fish-platter',
    src: '/images/WhatsApp Image 2026-12-15 at 12.30.05 AM (1).jpg',
    title: 'Grilled Fish Fillet',
    caption: 'Citrus-herb seared fish fillet served with mashed potato, greens & butter sauce',
    category: 'kitchen',
  },
  {
    id: 'mezze-platter',
    src: '/images/WhatsApp Image 2026-12-15 at 12.30.04 AM (2).jpg',
    title: 'Mediterranean Mezze & Kebab Platter',
    caption: 'Sesame medallions with hummus, tzatziki, mint dip, olives & crisp sesame lavash',
    category: 'kitchen',
  },
  {
    id: 'bao-sliders',
    src: '/images/WhatsApp Image 2026-12-15 at 12.29.58 AM (1).jpg',
    title: 'Crispy Bao Sliders',
    caption: 'Soft steamed bao pockets filled with glazed strips, crisp slaw & spicy mayo',
    category: 'kitchen',
  },
  {
    id: 'wood-paddle-pizza',
    src: '/images/WhatsApp Image 2026-12-15 at 12.30.06 AM (1).jpg',
    title: 'Roasted Bell Pepper & Zucchini Pizza',
    caption: 'Stone-baked thin crust finished with charred peppers, zucchini & mozzarella',
    category: 'kitchen',
  },
  {
    id: 'chicken-dum-biryani',
    src: '/images/WhatsApp Image 2026-12-15 at 12.29.59 AM (2).jpg',
    title: 'Chicken Dum Biryani & Raita',
    caption: 'Aromatic saffron-kissed basmati biryani served with chilled jeera raita',
    category: 'kitchen',
  },
  {
    id: 'kung-pao-chicken',
    src: '/images/WhatsApp Image 2026-12-15 at 12.15.33 AM.jpg',
    title: 'Chicken Kung Pao',
    caption: 'Wok-tossed spicy glazed chicken with roasted peanuts, bell peppers & dry chillies',
    category: 'kitchen',
  },
  {
    id: 'penne-arrabbiata',
    src: '/images/WhatsApp Image 2026-12-15 at 12.30.04 AM (1).jpg',
    title: 'Penne Arrabbiata & Garlic Bread',
    caption: 'Rich herb-tomato pasta garnished with olives, parmesan & toasted garlic bread',
    category: 'kitchen',
  },
];

export const DINING_OFFERS = [
  {
    partner: 'EazyDiner',
    headline: 'Flat 10% Off Food Bills',
    subline: 'Up to 30% off on select bank cards via EazyDiner',
    url: 'https://www.eazydiner.com/ranchi/cookwell-hotel-restaurant-simaliya-ranchi-685500',
  },
  {
    partner: 'Zomato',
    headline: 'Online Delivery & Dining Deals',
    subline: '4.4 ★ delivery rating · 8:00 AM – 10:30 PM',
    url: 'https://www.zomato.com/ranchi/cookwell-restaurant-6-ratu',
  },
  {
    partner: 'District',
    headline: 'Active Dining Tie-Ups',
    subline: 'Flat 10% off bills & up to 30% off select bank cards',
    url: 'https://www.eazydiner.com/ranchi/cookwell-hotel-restaurant-simaliya-ranchi-685500',
  },
];
