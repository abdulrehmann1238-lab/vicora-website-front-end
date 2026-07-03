'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import IntroLoader from '@/components/IntroLoader';
import { Compass, Calendar, Users, ArrowRight, Star } from 'lucide-react';

const categories = [
  {
    name: 'Wedding Editorials',
    tag: 'wedding',
    desc: 'Grand châteaux and lakeside gardens designed for lifetime vows.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop',
    count: '3 Venues'
  },
  {
    name: 'Corporate Summits',
    tag: 'corporate',
    desc: 'Inspiring industrial hubs and sanctuaries for alignment.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop',
    count: '1 Venue'
  },
  {
    name: 'Luxury Resorts',
    tag: 'resort',
    desc: 'Deep forest reserves and desert estates with complete buyouts.',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop',
    count: '2 Venues'
  },
  {
    name: 'Outdoor Pavilions',
    tag: 'outdoor',
    desc: 'Glass structural canopies immersed in untouched nature.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
    count: '1 Venue'
  }
];

export default function LandingPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    // Parallax depth calculation
    const { clientX, clientY } = e;
    const x = (clientX - window.innerWidth / 2) / 45;
    const y = (clientY - window.innerHeight / 2) / 45;
    setMousePosition({ x, y });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (searchLocation) queryParams.set('location', searchLocation);
    if (searchType) queryParams.set('type', searchType);
    router.push(`/venues?${queryParams.toString()}`);
  };

  // Entrance variants for hero elements
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as any }
    }
  };

  return (
    <>
      <IntroLoader onComplete={() => setIsLoading(false)} />

      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            onMouseMove={handleMouseMove}
            className="relative min-h-screen overflow-hidden"
          >
            {/* HERO SECTION */}
            <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-6 lg:px-12 bg-bg-primary">
              
              {/* Background Luxury Parallax Image */}
              <motion.div 
                className="absolute inset-0 w-full h-full z-0 overflow-hidden"
                style={{
                  x: mousePosition.x * 0.4,
                  y: mousePosition.y * 0.4,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/90 via-bg-primary/40 to-bg-primary z-10" />
                <img
                  src="https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=2000"
                  alt="Lake Como Palace"
                  className="w-full h-full object-cover opacity-35 scale-105"
                />
              </motion.div>

              {/* Floating Decorative Gold Box */}
              <motion.div
                className="absolute right-[10%] top-[25%] w-[300px] h-[400px] border border-brand-gold/15 hidden lg:block rounded-sm pointer-events-none"
                style={{
                  x: mousePosition.x * -0.7,
                  y: mousePosition.y * -0.7,
                  rotate: 2
                }}
              />

              <div className="max-w-7xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Hero Text */}
                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="lg:col-span-7 space-y-8"
                >
                  <motion.div variants={itemVariants} className="space-y-3">
                    <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-semibold block">
                      ARCHITECTURAL VENUES FOR DISCERNING HOSTS
                    </span>
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.08] text-brand-green font-light tracking-tight">
                      Space for <br />
                      <span className="italic font-normal text-brand-gold">Significant</span> <br />
                      Gatherings.
                    </h1>
                  </motion.div>

                  <motion.p variants={itemVariants} className="text-sm md:text-base text-text-muted max-w-lg leading-relaxed font-light">
                    Discover and secure a hand-picked registry of estates, modern forest pavilions, and historic European castles. Refined architecture designed to transform your events into modern legends.
                  </motion.p>

                  {/* Functional Search Widget */}
                  <motion.form
                    variants={itemVariants}
                    onSubmit={handleSearchSubmit}
                    className="bg-bg-primary/90 backdrop-blur-md border border-brand-gold/20 p-2 rounded-sm shadow-xl flex flex-col md:flex-row gap-2 max-w-2xl"
                  >
                    {/* Location Selection */}
                    <div className="flex-1 flex items-center space-x-3 px-4 py-2 border-b md:border-b-0 md:border-r border-brand-gold/10">
                      <Compass className="w-4 h-4 text-brand-gold flex-shrink-0" />
                      <div className="flex-1">
                        <label className="block text-[8px] uppercase tracking-widest text-text-light font-bold">Location</label>
                        <select
                          value={searchLocation}
                          onChange={(e) => setSearchLocation(e.target.value)}
                          className="bg-transparent text-xs text-text-charcoal w-full focus:outline-none cursor-pointer pt-0.5"
                        >
                          <option value="">Global Destinations</option>
                          <option value="Provence">Provence, France</option>
                          <option value="Kyoto">Kyoto, Japan</option>
                          <option value="Como">Lake Como, Italy</option>
                          <option value="Utah">Canyon Point, Utah</option>
                          <option value="London">London, UK</option>
                        </select>
                      </div>
                    </div>

                    {/* Venue Type Selection */}
                    <div className="flex-1 flex items-center space-x-3 px-4 py-2 border-b md:border-b-0 md:border-r border-brand-gold/10">
                      <Calendar className="w-4 h-4 text-brand-gold flex-shrink-0" />
                      <div className="flex-1">
                        <label className="block text-[8px] uppercase tracking-widest text-text-light font-bold">Category</label>
                        <select
                          value={searchType}
                          onChange={(e) => setSearchType(e.target.value)}
                          className="bg-transparent text-xs text-text-charcoal w-full focus:outline-none cursor-pointer pt-0.5"
                        >
                          <option value="">All Categories</option>
                          <option value="wedding">Weddings</option>
                          <option value="corporate">Corporate Retreats</option>
                          <option value="resort">Luxury Buyouts</option>
                          <option value="outdoor">Nature Canopies</option>
                        </select>
                      </div>
                    </div>

                    {/* Button */}
                    <button
                      type="submit"
                      className="bg-brand-green text-bg-primary text-[10px] uppercase tracking-widest font-semibold px-8 py-4 md:py-2.5 rounded-sm hover:bg-brand-olive transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>Search</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.form>
                </motion.div>

                {/* Hero Editorial Framed Media Showcase */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, x: 50 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                  className="lg:col-span-5 relative flex items-center justify-center"
                >
                  <div className="relative w-full max-w-sm aspect-[3/4] overflow-hidden rounded-sm border border-brand-gold/25 p-3 bg-bg-secondary shadow-2xl">
                    <div className="w-full h-full overflow-hidden rounded-sm relative group">
                      <div className="absolute inset-0 bg-brand-green/5 group-hover:bg-transparent transition-colors duration-700 z-10" />
                      <img
                        src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800"
                        alt="Featured Luxury Château"
                        className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[2000ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                    </div>
                    {/* Small overlay banner */}
                    <div className="absolute bottom-6 left-6 right-6 bg-bg-primary/95 backdrop-blur-sm border border-brand-gold/15 p-4 rounded-sm z-20">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">LATEST ADDITION</p>
                          <h4 className="font-serif text-sm text-brand-green mt-0.5 font-medium">Château de Tourreau</h4>
                          <p className="text-[10px] text-text-light mt-0.5">Provence, France</p>
                        </div>
                        <span className="flex items-center text-[10px] font-bold text-brand-green">
                          <Star className="w-3 h-3 fill-brand-gold text-brand-gold mr-1" />
                          4.98
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>

              </div>
            </section>

            {/* CURATED CATEGORIES SECTION */}
            <section className="py-32 px-6 lg:px-12 bg-bg-secondary border-t border-brand-gold/10">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                  <div className="space-y-4">
                    <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-bold block">
                      OUR PORTFOLIO
                    </span>
                    <h2 className="font-serif text-4xl md:text-5xl text-brand-green font-light tracking-tight">
                      Curated Venue Categories
                    </h2>
                  </div>
                  <p className="text-xs text-text-muted max-w-sm mt-4 md:mt-0 leading-relaxed">
                    Filter by curated gather types. Each category matches architectural style with functional luxury workspace specifications.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {categories.map((cat, idx) => (
                    <motion.div
                      key={cat.name}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => router.push(`/venues?type=${cat.tag}`)}
                      className="group cursor-pointer bg-bg-primary border border-brand-gold/10 rounded-sm overflow-hidden p-3 hover:border-brand-gold/30 hover:shadow-lg transition-all duration-500"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-sm mb-4 relative">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                        />
                        <span className="absolute top-3 right-3 bg-bg-primary/95 backdrop-blur-sm text-[9px] uppercase tracking-widest text-brand-green font-semibold px-2.5 py-1 rounded-sm border border-brand-gold/10">
                          {cat.count}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg text-brand-green group-hover:text-brand-gold transition-colors duration-300">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-text-muted mt-2 leading-relaxed font-light">
                        {cat.desc}
                      </p>
                      <div className="mt-4 flex items-center space-x-2 text-[10px] uppercase tracking-wider text-brand-gold font-semibold group-hover:text-brand-green transition-colors duration-300">
                        <span>Explore category</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* INTEGRATED FLOW STORYTELLING SECTION */}
            <section className="py-32 px-6 lg:px-12 bg-bg-primary border-t border-brand-gold/10">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-5 space-y-8">
                  <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-bold block">
                    THE VICORA WORKSPACE
                  </span>
                  <h2 className="font-serif text-4xl md:text-5xl text-brand-green font-light tracking-tight leading-[1.15]">
                    Where Exceptional Venues Meet Modern SaaS.
                  </h2>
                  <p className="text-xs md:text-sm text-text-muted leading-relaxed font-light">
                    For planners, we are a curated discovery engine. For luxury hosts, we are a high-end operating system. VICORA integrates discovery, inquiry workflows, custom vendor partnerships, and Stripe payment processing into a single elegant interface.
                  </p>

                  <div className="space-y-6 pt-4 border-t border-brand-gold/10">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 rounded-full bg-bg-secondary flex items-center justify-center border border-brand-gold/15 text-brand-gold text-xs font-serif flex-shrink-0">
                        01
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-green">EDITORIAL MATCHING</h4>
                        <p className="text-xs text-text-muted mt-1 leading-relaxed">
                          Side-by-side venue comparison based on custom criteria like curfews, helicopter drop-offs, and custom catering rooms.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 rounded-full bg-bg-secondary flex items-center justify-center border border-brand-gold/15 text-brand-gold text-xs font-serif flex-shrink-0">
                        02
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-green">MOCK CONTRACT CRM</h4>
                        <p className="text-xs text-text-muted mt-1 leading-relaxed">
                          Follow your bookings from inquiry to site visit to signed contract directly inside a premium Kanban board pipeline.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 rounded-full bg-bg-secondary flex items-center justify-center border border-brand-gold/15 text-brand-gold text-xs font-serif flex-shrink-0">
                        03
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-green">BESPOKE INTEGRATIONS</h4>
                        <p className="text-xs text-text-muted mt-1 leading-relaxed">
                          Integrates directly with luxury partner vendors and handles payment scheduling securely with simulated Stripe receipts.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-bg-secondary border border-brand-gold/15 rounded-sm p-4 md:p-8 shadow-2xl relative">
                  <div className="absolute -top-3 -right-3 w-16 h-16 border-t border-r border-brand-gold/30 rounded-sm pointer-events-none" />
                  <div className="absolute -bottom-3 -left-3 w-16 h-16 border-b border-l border-brand-gold/30 rounded-sm pointer-events-none" />
                  
                  {/* Mock Workspace Screenshot Panel */}
                  <div className="bg-bg-primary border border-brand-gold/10 rounded-sm shadow-md overflow-hidden">
                    {/* Window Controls */}
                    <div className="bg-bg-secondary px-4 py-3 border-b border-brand-gold/10 flex items-center justify-between">
                      <div className="flex space-x-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400/30" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/30" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-400/30" />
                      </div>
                      <span className="text-[9px] uppercase tracking-widest text-text-light font-medium">
                        VICORA WORKSPACE — CRM PIPELINE
                      </span>
                      <span className="w-4" />
                    </div>
                    {/* Visual Preview */}
                    <div className="p-4 bg-bg-primary space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-brand-gold/10">
                        <span className="text-[10px] font-semibold text-brand-green uppercase tracking-wider">Leads Pipeline</span>
                        <span className="bg-brand-green/5 text-brand-green text-[8px] font-bold px-2 py-0.5 rounded-sm">5 Active</span>
                      </div>
                      
                      {/* Simulating Draggable Kanban Cards */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-bg-secondary border border-brand-gold/10 p-2.5 rounded-sm space-y-2">
                          <span className="text-[8px] uppercase tracking-wider text-text-light font-bold">Inquiry</span>
                          <div className="bg-bg-primary border border-brand-gold/10 p-2 rounded-sm shadow-sm">
                            <h5 className="text-[10px] font-bold text-text-charcoal">Alexander Mercer</h5>
                            <p className="text-[8px] text-brand-gold font-semibold mt-1">Château de Tourreau</p>
                          </div>
                        </div>

                        <div className="bg-bg-secondary border border-brand-gold/10 p-2.5 rounded-sm space-y-2">
                          <span className="text-[8px] uppercase tracking-wider text-text-light font-bold">Site Visit</span>
                          <div className="bg-bg-primary border border-brand-gold/10 p-2 rounded-sm shadow-sm">
                            <h5 className="text-[10px] font-bold text-text-charcoal">Charlotte Sterling</h5>
                            <p className="text-[8px] text-brand-gold font-semibold mt-1">Villa d’Este</p>
                          </div>
                        </div>

                        <div className="bg-bg-secondary border border-brand-gold/10 p-2.5 rounded-sm space-y-2">
                          <span className="text-[8px] uppercase tracking-wider text-text-light font-bold">Booked</span>
                          <div className="bg-bg-primary border border-brand-gold/15 p-2 rounded-sm shadow-sm border-l-2 border-brand-green">
                            <h5 className="text-[10px] font-bold text-text-charcoal">Oliver Sinclair</h5>
                            <p className="text-[8px] text-brand-green font-semibold mt-1">The Glass House Canopy</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-center pt-2">
                        <button
                          onClick={() => router.push('/dashboard')}
                          className="bg-brand-green text-bg-primary text-[9px] uppercase tracking-widest font-semibold px-6 py-2.5 rounded-sm hover:bg-brand-olive transition-colors inline-flex items-center space-x-2 cursor-pointer"
                        >
                          <span>Open Workspace</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
