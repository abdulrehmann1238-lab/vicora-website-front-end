export interface Venue {
  id: string;
  name: string;
  tagline: string;
  description: string;
  history: string;
  location: string;
  region: string;
  coordinates: { x: number; y: number }; // For SVG map mapping (0 to 100 percentages)
  price: number;
  capacity: number;
  type: 'wedding' | 'corporate' | 'resort' | 'outdoor';
  rating: number;
  reviewsCount: number;
  images: string[];
  amenities: string[];
  specs: { label: string; value: string }[];
  featuredReview?: {
    author: string;
    avatar: string;
    text: string;
    date: string;
  };
}

export const venues: Venue[] = [
  {
    id: 'chateau-de-tourreau',
    name: 'Château de Tourreau',
    tagline: '18th-Century Provençal Majesty',
    description: 'An exquisite estate nestled in the heart of Provence, Château de Tourreau offers an unparalleled return to classic European elegance. Surrounded by 20 acres of private parkland, orchards, and fountains, this historic residence features a majestic façade and hand-painted interiors.',
    history: 'Built in 1730, this aristocratic playground has hosted royalty and icons for centuries. Fully restored to preserve its historical integrity while adding world-class modern comforts, the Château represents the zenith of French country living.',
    location: 'Provence, France',
    region: 'Europe',
    coordinates: { x: 42, y: 35 },
    price: 18500,
    capacity: 150,
    type: 'wedding',
    rating: 4.98,
    reviewsCount: 48,
    images: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop'
    ],
    amenities: [
      'Private Heliport',
      'Heated Olympic Pool',
      'Muted Tennis Courts',
      'Professional Staff & Chef',
      'Wine Cellar Tasting Room',
      'Orangery Reception Hall',
      'Historic Private Chapel'
    ],
    specs: [
      { label: 'Indoor Space', value: '12,500 sq ft' },
      { label: 'Outdoor Grounds', value: '20 Acres' },
      { label: 'Suites', value: '15 Luxury Bedrooms' },
      { label: 'Curfew', value: 'Flexible Outdoor Hours' }
    ],
    featuredReview: {
      author: 'Eleanor Vance',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
      text: 'A setting straight out of a classical dream. Every detail, from the symmetry of the gardens to the hand-carved molding, speaks of timeless artistry. Our guests were mesmerized.',
      date: 'June 2026'
    }
  },
  {
    id: 'aman-kyoto-oasis',
    name: 'Aman Kyoto Forest',
    tagline: 'Zen Simplicity & Hidden Glades',
    description: 'Tucked away in a secret valley in northern Kyoto, Aman Kyoto lies within a hidden forest of mature mossy trees and winding streams. Blending traditional Ryokan design with contemporary minimalism, it offers a deeply peaceful setting for intimate gatherings.',
    history: 'The site was originally intended as a textile museum, leaving behind a network of artistic stone pathways and platforms that now form the foundation of this peaceful sanctuary. It remains a sacred temple garden space.',
    location: 'Kyoto, Japan',
    region: 'Asia',
    coordinates: { x: 78, y: 48 },
    price: 22000,
    capacity: 60,
    type: 'resort',
    rating: 4.99,
    reviewsCount: 32,
    images: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop'
    ],
    amenities: [
      'Natural Onsen Hot Springs',
      'Pavilion Dining Room',
      'Zen Meditation Platform',
      'Private Forest Pathways',
      'Traditional Tea Master',
      'Sake Pairing Experiences',
      'Valet & Private Concierge'
    ],
    specs: [
      { label: 'Indoor Space', value: '4,200 sq ft' },
      { label: 'Outdoor Grounds', value: '8 Acres Forest' },
      { label: 'Suites', value: '26 Guest Pavilions' },
      { label: 'Noise Limit', value: 'Low Decibel Eco-Zone' }
    ],
    featuredReview: {
      author: 'Kenji Takahashi',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
      text: 'To experience a dinner here under the autumn canopy is unforgettable. The architecture melts into the landscape. Absolute serenity, unmatched execution.',
      date: 'May 2026'
    }
  },
  {
    id: 'villa-d-este-como',
    name: 'Villa d’Este',
    tagline: 'Lake Como Renaissance Splendor',
    description: 'Widely regarded as one of the most romantic destinations in the world, Villa d’Este commands an iconic position on the shores of Lake Como. Combining classical European art, manicured formal gardens, and majestic lake views, it is the ultimate destination for luxury affairs.',
    history: 'Constructed in 1568 as a summer residence for Cardinal Tolomeo Gallio, it was converted into a luxury hotel in 1873. It has long been the favored destination of European monarchs, artists, and modern pioneers.',
    location: 'Lake Como, Italy',
    region: 'Europe',
    coordinates: { x: 44, y: 32 },
    price: 32000,
    capacity: 200,
    type: 'wedding',
    rating: 4.97,
    reviewsCount: 55,
    images: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1200&auto=format&fit=crop'
    ],
    amenities: [
      'Floating Lake Pool',
      'Historic Nymphaeum Garden',
      'Private Speedboat Dock',
      'Helipad Access',
      'Michelin-starred Culinary Team',
      '18-Hole Golf Club Nearby',
      'Grand Ballroom Reception'
    ],
    specs: [
      { label: 'Indoor Space', value: '18,000 sq ft' },
      { label: 'Outdoor Grounds', value: '25 Acres Lakefront' },
      { label: 'Rooms', value: '152 Suites' },
      { label: 'Accessibility', value: 'Private Boat/Floatplane' }
    ],
    featuredReview: {
      author: 'Sophia Lauren',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150',
      text: 'Floating on the lake under the stars while listening to a classical orchestra is a memory that will stay with me forever. The service is completely peerless.',
      date: 'April 2026'
    }
  },
  {
    id: 'amangiri-sandstone',
    name: 'Amangiri Sandstone Estate',
    tagline: 'Modernist Canyon Sanctuary',
    description: 'Framed by 600 acres of untouched Utah desert, Amangiri blend seamlessly into the canyon country. Featuring minimalist concrete architecture wrapped around a massive central swimming pool, it offers a stark, dramatic backdrop for retreats and private galas.',
    history: 'Designed by three leading architects to pay homage to the Native American Navajo landscape, the resort is carved directly into the ancient sandstone rock, making it an architectural marvel of modern times.',
    location: 'Canyon Point, Utah',
    region: 'North America',
    coordinates: { x: 18, y: 38 },
    price: 28000,
    capacity: 110,
    type: 'resort',
    rating: 4.96,
    reviewsCount: 19,
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1200&auto=format&fit=crop'
    ],
    amenities: [
      'Desert-View Spa Pavilion',
      'Sandstone Canyon Amphitheater',
      'Stargazing Deck with Telescopes',
      'Guided Via Ferrata Climbing',
      'Infinity Pool Wrapped Around Mesa',
      'Custom Outdoor Fire Pits',
      'Private Chartered Excursions'
    ],
    specs: [
      { label: 'Indoor Space', value: '8,000 sq ft' },
      { label: 'Outdoor Grounds', value: '600 Private Acres' },
      { label: 'Suites', value: '34 Minimalist Suites' },
      { label: 'Drone Policy', value: 'Permitted with Notification' }
    ],
    featuredReview: {
      author: 'Marcus Aurelius',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=150',
      text: 'A brilliant synthesis of modern structural concrete and raw natural earth. The scale is monumental, yet it feels completely intimate and private.',
      date: 'March 2026'
    }
  },
  {
    id: 'glass-canopy-hudson',
    name: 'The Glass House Canopy',
    tagline: 'Modern Architectural Forest Pavilion',
    description: 'An architectural masterwork hidden in the dense woodlands of the Hudson Valley. This structural steel-and-glass pavilion floats above the forest floor, offering 360-degree views of pristine wilderness, perfect for high-profile summits and creative retreats.',
    history: 'Completed in 2022 by an award-winning architectural firm as a private laboratory for biophilic design, this venue seamlessly merges indoor spaces with the surrounding organic environment.',
    location: 'Hudson Valley, New York',
    region: 'North America',
    coordinates: { x: 23, y: 33 },
    price: 15000,
    capacity: 80,
    type: 'outdoor',
    rating: 4.95,
    reviewsCount: 25,
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1200&auto=format&fit=crop'
    ],
    amenities: [
      '360° Structural Glass Walls',
      'Eco-Smart Radiant Heating',
      'Cantilevered Forest Deck',
      'Immersive Ambient Audio System',
      'Private Chef Demonstration Kitchen',
      'Surrounding Treehouse Suites',
      'Tesla Charging Stations'
    ],
    specs: [
      { label: 'Indoor Space', value: '5,500 sq ft' },
      { label: 'Outdoor Grounds', value: '15 Wooded Acres' },
      { label: 'Guest Capacity', value: '80 Seated, 120 Standing' },
      { label: 'Sustainability', value: 'Net-Zero Solar Powered' }
    ],
    featuredReview: {
      author: 'Clara Oswald',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150',
      text: 'A triumph of biophilic architecture. Being inside feels like walking through the tree canopy. The natural acoustics during our acoustic panel session were astounding.',
      date: 'July 2026'
    }
  },
  {
    id: 'soneva-jani-estate',
    name: 'Soneva Jani Overwater Pavilion',
    tagline: 'Infinite Ocean & Sunken Seating',
    description: 'Hovering over a turquoise lagoon in the Noonu Atoll, this vast overwater estate represents the ultimate in sustainable luxury. Featuring slide entries directly into the warm ocean, a retractable bedroom roof, and open-air spaces, it is unmatched for coastal gala events.',
    history: 'Established as a trailblazer in "slow life" eco-tourism, Soneva Jani pairs incredible structural creativity with carbon-neutral operations, crafting a space where indulgence is completely clean.',
    location: 'Noonu Atoll, Maldives',
    region: 'Asia',
    coordinates: { x: 70, y: 55 },
    price: 35000,
    capacity: 50,
    type: 'resort',
    rating: 4.99,
    reviewsCount: 17,
    images: [
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop'
    ],
    amenities: [
      'Retractable Master Skylight',
      'Private Water Slide to Lagoon',
      'Overwater Cinema Paradiso',
      'Eco-Conscious Butler Service',
      'Sunken Dining Deck Lounge',
      'Marine Biologist Guided Tour',
      'Private Observatory Lounge'
    ],
    specs: [
      { label: 'Total Space', value: '14,200 sq ft' },
      { label: 'Ocean Platform', value: '6,000 sq ft' },
      { label: 'Residences', value: '4 Large Family Bungalows' },
      { label: 'Eco Footprint', value: '100% Carbon Neutral offset' }
    ],
    featuredReview: {
      author: 'David Atten',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150',
      text: 'This is not just hospitality; it is an organic extension of the reef. The starry night viewed through the open master roof was awe-inspiring.',
      date: 'April 2026'
    }
  },
  {
    id: 'somerset-industrial-foundry',
    name: 'The Somerset Foundry',
    tagline: 'Raw Heritage & Industrial Elegance',
    description: 'A beautifully preserved 19th-century foundry transformed into a premium industrial venue. With high exposed steel trusses, polished concrete, and towering brick arches, it is the premier choice for luxury fashion shows and corporate galas.',
    history: 'Originally manufacturing steam engines during the industrial revolution, the Foundry was carefully repurposed by preservationists in 2024 to bring historical grandeur to high-end design showcases.',
    location: 'London, United Kingdom',
    region: 'Europe',
    coordinates: { x: 41, y: 28 },
    price: 16500,
    capacity: 250,
    type: 'corporate',
    rating: 4.93,
    reviewsCount: 39,
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1200&auto=format&fit=crop'
    ],
    amenities: [
      'Fully Dynamic Dimmable Truss Lighting',
      'Acoustically Treated Brick Walls',
      'Triple-height Main Atrium',
      'Catering Prep Kitchen Room',
      'VIP Mezzanine Lounge',
      'Secure Valet Courtyard',
      '3-Phase Heavy Power Supply'
    ],
    specs: [
      { label: 'Atrium Area', value: '9,800 sq ft' },
      { label: 'Capacity', value: '250 Seated, 400 Cocktail' },
      { label: 'Ceiling Height', value: '38 ft At Peak' },
      { label: 'Loading', value: 'Drive-in Direct Gate Access' }
    ],
    featuredReview: {
      author: 'Julianne Moore',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150',
      text: 'The raw textures of iron and brick paired with warm candlelighting made our collection debut look otherworldly. Absolutely brilliant acoustics and space layout.',
      date: 'January 2026'
    }
  },
  {
    id: 'rosemount-estate-winery',
    name: 'Rosemount Estate & Vineyards',
    tagline: 'Terraced Valleys & Historic Cellars',
    description: 'Commanding sweeping vistas of rolling hills and manicured rows of vineyards, Rosemount is an iconic winery estate. The limestone pavilion and barrel-vaulted cellars offer a sophisticated backdrop for wedding banquets and corporate wine summits.',
    history: 'Established in 1890, this winery has pioneered organic viticulture. The main pavilion was added in 2023, combining native stone and glass in a beautiful tribute to the surrounding terroir.',
    location: 'Barossa Valley, Australia',
    region: 'Oceania',
    coordinates: { x: 82, y: 78 },
    price: 14000,
    capacity: 180,
    type: 'wedding',
    rating: 4.96,
    reviewsCount: 31,
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1200&auto=format&fit=crop'
    ],
    amenities: [
      'Barrel-Vaulted Grand Cellar',
      'Panoramic Lawn Deck',
      'Organic Vine Tasting Pavilions',
      'Chef-in-Residence Program',
      'Private Sommelier Staff',
      'Luxury Guest Cottages',
      'Outdoor Amphitheater Space'
    ],
    specs: [
      { label: 'Banqueting Hall', value: '7,000 sq ft' },
      { label: 'Gardens & Vineyard', value: '45 Acres' },
      { label: 'Capacity', value: '180 Seated, 300 Standing' },
      { label: 'Wine Access', value: 'Estate Selection Vintage Library' }
    ],
    featuredReview: {
      author: 'Arthur Dent',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150',
      text: 'Dining among the oak casks was intimate and deeply atmospheric. The view of the mist rising off the vines at dawn is worth the trip alone.',
      date: 'March 2026'
    }
  }
];
