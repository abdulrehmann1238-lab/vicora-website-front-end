export interface Vendor {
  id: string;
  name: string;
  category: 'Floral Artistry' | 'Gastronomy' | 'Cinematography' | 'Planning & Design' | 'Ambient Design';
  tagline: string;
  description: string;
  rating: number;
  location: string;
  images: string[];
  worksAt: string[]; // venue ids
  story: string;
  specs: { label: string; value: string }[];
}

export const vendors: Vendor[] = [
  {
    id: 'atelier-fleurs',
    name: 'Atelier de Fleurs',
    category: 'Floral Artistry',
    tagline: 'Sculptural Botanical Architecture',
    description: 'Specializing in grand-scale, editorial floral installations that respond directly to the architecture of the space. Atelier de Fleurs sources rare, seasonal blooms globally to build living poetry.',
    rating: 4.99,
    location: 'Paris, France',
    images: [
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=1200&auto=format&fit=crop'
    ],
    worksAt: ['chateau-de-tourreau', 'villa-d-este-como'],
    story: 'Founded by horticultural artist Jean-Luc Marcelle, the atelier approaches floral design as temporary architecture. Their signature is the structural integration of branches, roots, and blooms directly into historical walls.',
    specs: [
      { label: 'Founded', value: '2015' },
      { label: 'Booking Lead Time', value: '6–9 Months' },
      { label: 'Specialty', value: 'Hanging Installations' }
    ]
  },
  {
    id: 'maison-gustave',
    name: 'Maison Gustave',
    category: 'Gastronomy',
    tagline: 'Modern Interpretations of Classical Cuisine',
    description: 'An elite culinary collective offering tailored dining experiences. Maison Gustave focuses on biodynamic sourcing, micro-seasonal menus, and multi-sensory plating styled like fine art.',
    rating: 4.98,
    location: 'Milan, Italy',
    images: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1200&auto=format&fit=crop'
    ],
    worksAt: ['villa-d-este-como', 'aman-kyoto-oasis', 'soneva-jani-estate'],
    story: 'Led by double Michelin-starred Chef Beatrice Rossi, Maison Gustave does not create banquet food; they build custom culinary narratives where each course is designed to complement the architectural layout of the venue.',
    specs: [
      { label: 'Service', value: 'Plated, Up to 250 guests' },
      { label: 'Ingredients', value: '100% Organic & Biodynamic' },
      { label: 'Pairing', value: 'Sommelier Curated Cellar Access' }
    ]
  },
  {
    id: 'lumiere-studios',
    name: 'Lumière Studios',
    category: 'Cinematography',
    tagline: 'Editorial 35mm & Cinematic Storytelling',
    description: 'A boutique visual studio capturing luxury events on analogue film and digital cinema formats. Lumière creates atmospheric, emotional editorial films for clients worldwide.',
    rating: 4.96,
    location: 'New York, USA',
    images: [
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop'
    ],
    worksAt: ['amangiri-sandstone', 'glass-canopy-hudson', 'chateau-de-tourreau'],
    story: 'Lumière was born from a desire to move away from standard wedding videography. We use medium-format film, vintage lenses, and a documentary style to capture the authentic spirit of high-end events.',
    specs: [
      { label: 'Mediums', value: '35mm Film, Super 8, 8K Digital' },
      { label: 'Deliverables', value: 'Feature Documentary, Highlights, Fine Art Prints' },
      { label: 'Travel', value: 'Worldwide Included' }
    ]
  }
];
