'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { venues } from '@/data/venues';
import { vendors } from '@/data/vendors';
import { useStore } from '@/store/useStore';
import InteractiveCalendar from '@/components/InteractiveCalendar';
import { Heart, Calendar, Users, Star, CheckCircle, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export default function VenueDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  
  // Resolve parameters under Next.js 15 guidelines
  const { id } = React.use(params);
  const venue = venues.find((v) => v.id === id);

  // Zustand Store
  const favorites = useStore((state) => state.favorites);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const addLead = useStore((state) => state.addLead);
  const setBookingDetails = useStore((state) => state.setBookingDetails);

  // Booking Calculator States
  const [selectedDate, setSelectedDate] = useState('2026-09-15');
  const [guestsCount, setGuestsCount] = useState(50);
  const [hasCatering, setHasCatering] = useState(false);
  const [hasFloral, setHasFloral] = useState(false);
  const [hasCinema, setHasCinema] = useState(false);
  const [showInquirySuccess, setShowInquirySuccess] = useState(false);

  // Cross-reference vendors who work at this specific venue
  const partnerVendors = useMemo(() => {
    return vendors.filter((v) => v.worksAt.includes(id));
  }, [id]);

  if (!venue) {
    return (
      <div className="pt-32 pb-20 text-center bg-bg-primary min-h-screen flex flex-col justify-center items-center">
        <h2 className="font-serif text-3xl text-brand-green mb-4">Registry Property Not Found</h2>
        <p className="text-xs text-text-muted mb-6">The requested luxury venue could not be located in our portfolio.</p>
        <Link href="/venues" className="bg-brand-green text-bg-primary text-xs font-semibold px-6 py-2.5 rounded-sm">
          Return to Registry
        </Link>
      </div>
    );
  }

  const isFavorited = favorites.includes(venue.id);

  // Calculations
  const basePrice = venue.price;
  const cateringCost = hasCatering ? guestsCount * 180 : 0; // $180 per head
  const floralCost = hasFloral ? 8500 : 0;                  // $8,500 flat
  const cinemaCost = hasCinema ? 6500 : 0;                  // $6,500 flat
  const totalPrice = basePrice + cateringCost + floralCost + cinemaCost;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Log lead in CRM Zustand Store
    addLead({
      venueId: venue.id,
      venueName: venue.name,
      clientName: 'Julianne Moore (Simulated)',
      clientEmail: 'julianne@moore-arts.com',
      phone: '+1 (555) 304-9834',
      date: selectedDate,
      guests: guestsCount,
      budget: totalPrice,
      status: 'inquiry',
      notes: `Inquiry submitted for ${venue.name}. Selections: Catering (${hasCatering ? 'Yes' : 'No'}), Floral (${hasFloral ? 'Yes' : 'No'}), Cinema (${hasCinema ? 'Yes' : 'No'}).`,
    });

    setShowInquirySuccess(true);
    setTimeout(() => {
      setShowInquirySuccess(false);
    }, 4500);
  };

  const handleBookingSubmit = () => {
    // Save booking variables to Zustand store
    setBookingDetails({
      venueId: venue.id,
      date: selectedDate,
      guests: guestsCount,
      catering: hasCatering,
      floral: hasFloral,
      cinematography: hasCinema,
      totalPrice,
    });

    // Send planner directly to Stripe simulated payments
    router.push(`/book/${venue.id}`);
  };

  return (
    <div className="pt-24 pb-20 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
        
        {/* Breadcrumbs & Favorites Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-text-light font-semibold">
            <Link href="/venues" className="hover:text-brand-gold transition-colors">Registry</Link>
            <span>/</span>
            <span className="text-brand-green">{venue.name}</span>
          </div>
          <button
            onClick={() => toggleFavorite(venue.id)}
            className="flex items-center space-x-2 border border-brand-gold/25 px-4 py-2 rounded-sm text-xs hover:bg-bg-secondary transition-colors cursor-pointer text-text-charcoal"
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-brand-gold text-brand-gold' : ''}`} />
            <span>{isFavorited ? 'Saved to Favorites' : 'Add to Favorites'}</span>
          </button>
        </div>

        {/* Massive Editorial Media Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 aspect-[16/10] overflow-hidden rounded-sm border border-brand-gold/10 relative group">
            <div className="absolute inset-0 bg-brand-green/5 group-hover:bg-transparent transition-colors z-10" />
            <img
              src={venue.images[0]}
              alt={venue.name}
              className="w-full h-full object-cover transform scale-100 group-hover:scale-103 transition-transform duration-[1800ms]"
            />
          </div>
          <div className="flex flex-col gap-4">
            <div className="aspect-[4/3] overflow-hidden rounded-sm border border-brand-gold/10 relative group">
              <img
                src={venue.images[1]}
                alt={venue.name}
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1800ms]"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-sm border border-brand-gold/10 relative group">
              <img
                src={venue.images[2]}
                alt={venue.name}
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1800ms]"
              />
            </div>
          </div>
        </div>

        {/* Primary Page Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Editorial Details (col-span-8) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Header Title block */}
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-bold block">
                {venue.location}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-brand-green font-light tracking-tight">
                {venue.name}
              </h2>
              <p className="font-serif italic text-lg text-text-muted font-light leading-relaxed">
                {venue.tagline}
              </p>
            </div>

            {/* Spec stats table grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-brand-gold/15 bg-bg-secondary/40 px-4 rounded-sm">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-text-light block font-bold">Capacity</span>
                <span className="text-xs font-semibold text-brand-green mt-1 block">Up to {venue.capacity} guests</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-text-light block font-bold">Daily Rate</span>
                <span className="text-xs font-semibold text-brand-green mt-1 block">${venue.price.toLocaleString()} USD</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-text-light block font-bold">Reviews Score</span>
                <span className="text-xs font-semibold text-brand-green mt-1 block flex items-center">
                  <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold mr-1" />
                  {venue.rating} ({venue.reviewsCount} reviews)
                </span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-text-light block font-bold">Registry Code</span>
                <span className="text-xs font-mono text-brand-gold mt-1 block uppercase">VIC-{venue.id.slice(0, 5)}</span>
              </div>
            </div>

            {/* History Editorial */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-brand-green tracking-wide">Heritage & Narrative</h3>
              <p className="text-xs md:text-sm text-text-muted leading-relaxed font-light">
                {venue.description}
              </p>
              <p className="text-xs md:text-sm text-text-muted leading-relaxed font-light italic pl-4 border-l-2 border-brand-gold/30">
                {venue.history}
              </p>
            </div>

            {/* Layout specifications detail list */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-brand-green tracking-wide">Property Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {venue.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between items-center py-2.5 border-b border-brand-gold/10">
                    <span className="text-xs text-text-muted">{spec.label}</span>
                    <span className="text-xs font-medium text-brand-green">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities Grid */}
            <div className="space-y-6">
              <h3 className="font-serif text-xl text-brand-green tracking-wide">Bespoke Amenities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {venue.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-3 p-3 bg-bg-secondary rounded-sm border border-brand-gold/5">
                    <CheckCircle className="w-4 h-4 text-brand-gold flex-shrink-0" />
                    <span className="text-xs text-text-charcoal font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cross-Referenced High-End Partner Vendors */}
            {partnerVendors.length > 0 && (
              <div className="space-y-6 pt-6 border-t border-brand-gold/15">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">BESPOKE SERVICES</span>
                  <h3 className="font-serif text-xl text-brand-green tracking-wide">Recommended Registry Partners</h3>
                  <p className="text-xs text-text-muted">
                    These elite artisans frequently work at {venue.name} and understand its acoustics, layout, and lighting grid.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {partnerVendors.map((vendor) => (
                    <Link
                      key={vendor.id}
                      href={`/vendors/${vendor.id}`}
                      className="group bg-bg-secondary border border-brand-gold/10 rounded-sm overflow-hidden p-3 hover:border-brand-gold/30 hover:shadow-md transition-all duration-300"
                    >
                      <div className="aspect-[4/3] rounded-sm overflow-hidden mb-3">
                        <img
                          src={vendor.images[0]}
                          alt={vendor.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <span className="text-[8px] uppercase tracking-widest text-brand-gold font-bold block">{vendor.category}</span>
                      <h4 className="font-serif text-xs font-semibold text-brand-green mt-1 group-hover:text-brand-gold transition-colors truncate">
                        {vendor.name}
                      </h4>
                      <p className="text-[10px] text-text-light mt-1 truncate">{vendor.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews Section */}
            {venue.featuredReview && (
              <div className="bg-bg-secondary border border-brand-gold/15 p-6 rounded-sm space-y-4">
                <h3 className="font-serif text-lg text-brand-green uppercase tracking-wider">Host Recommendation</h3>
                <div className="flex items-center space-x-4">
                  <img
                    src={venue.featuredReview.avatar}
                    alt={venue.featuredReview.author}
                    className="w-12 h-12 rounded-full object-cover border border-brand-gold/25"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-brand-green">{venue.featuredReview.author}</h4>
                    <p className="text-[10px] text-text-light">{venue.featuredReview.date}</p>
                  </div>
                </div>
                <p className="text-xs text-text-muted leading-relaxed italic font-light pl-4 border-l-2 border-brand-gold/25">
                  "{venue.featuredReview.text}"
                </p>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN: Sticky Booking Widget (col-span-4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            
            {/* Main Booking Card */}
            <div className="bg-bg-primary border border-brand-gold/25 rounded-sm p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-green" />
              
              <div className="pb-4 border-b border-brand-gold/10 mb-4 flex justify-between items-end">
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-text-light block font-bold">Daily Rate</span>
                  <span className="text-2xl font-serif text-brand-green font-light">${basePrice.toLocaleString()}</span>
                </div>
                <span className="text-xs text-text-muted font-light">USD / day</span>
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                
                {/* Embedded Calendar selector */}
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-widest text-text-light font-bold flex items-center">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold mr-1.5" />
                    Event Date Selection
                  </label>
                  <InteractiveCalendar
                    selectedDate={selectedDate}
                    onDateSelect={(d) => setSelectedDate(d)}
                  />
                </div>

                {/* Guest counter */}
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-widest text-text-light font-bold flex items-center">
                    <Users className="w-3.5 h-3.5 text-brand-gold mr-1.5" />
                    Guest Count ({guestsCount})
                  </label>
                  <input
                    type="range"
                    min="10"
                    max={venue.capacity}
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full accent-brand-green cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-text-light uppercase tracking-widest">
                    <span>10 guests</span>
                    <span>Max {venue.capacity} guests</span>
                  </div>
                </div>

                {/* Registry Partner Add-ons */}
                <div className="space-y-2.5 pt-2 border-t border-brand-gold/10">
                  <label className="text-[9px] uppercase tracking-widest text-text-light font-bold block">
                    Registry Service Add-Ons
                  </label>
                  
                  {/* Catering Addon */}
                  <label className="flex items-start space-x-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={hasCatering}
                      onChange={(e) => setHasCatering(e.target.checked)}
                      className="mt-0.5 accent-brand-green"
                    />
                    <div className="text-left">
                      <span className="text-xs font-medium text-brand-green group-hover:text-brand-gold transition-colors block leading-tight">
                        Maison Gustave Catering
                      </span>
                      <span className="text-[9px] text-text-muted leading-none">
                        +$180 per head (plated fine dining)
                      </span>
                    </div>
                  </label>

                  {/* Floral Addon */}
                  <label className="flex items-start space-x-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={hasFloral}
                      onChange={(e) => setHasFloral(e.target.checked)}
                      className="mt-0.5 accent-brand-green"
                    />
                    <div className="text-left">
                      <span className="text-xs font-medium text-brand-green group-hover:text-brand-gold transition-colors block leading-tight">
                        Atelier de Fleurs Floral Design
                      </span>
                      <span className="text-[9px] text-text-muted leading-none">
                        +$8,500 flat (custom full installations)
                      </span>
                    </div>
                  </label>

                  {/* Cinema Addon */}
                  <label className="flex items-start space-x-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={hasCinema}
                      onChange={(e) => setHasCinema(e.target.checked)}
                      className="mt-0.5 accent-brand-green"
                    />
                    <div className="text-left">
                      <span className="text-xs font-medium text-brand-green group-hover:text-brand-gold transition-colors block leading-tight">
                        Lumière Studios Cinematography
                      </span>
                      <span className="text-[9px] text-text-muted leading-none">
                        +$6,500 flat (35mm editorial film reel)
                      </span>
                    </div>
                  </label>
                </div>

                {/* Recalculated Quote */}
                <div className="bg-bg-secondary p-3.5 rounded-sm border border-brand-gold/10 space-y-1.5">
                  <div className="flex justify-between text-xs text-text-muted font-light">
                    <span>Base Venue Rental</span>
                    <span>${basePrice.toLocaleString()}</span>
                  </div>
                  {hasCatering && (
                    <div className="flex justify-between text-xs text-text-muted font-light">
                      <span>Catering Menu ({guestsCount} heads)</span>
                      <span>${cateringCost.toLocaleString()}</span>
                    </div>
                  )}
                  {hasFloral && (
                    <div className="flex justify-between text-xs text-text-muted font-light">
                      <span>Floral Architecture</span>
                      <span>${floralCost.toLocaleString()}</span>
                    </div>
                  )}
                  {hasCinema && (
                    <div className="flex justify-between text-xs text-text-muted font-light">
                      <span>Analogue Cinematography</span>
                      <span>${cinemaCost.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs font-bold text-brand-green pt-2 border-t border-brand-gold/10">
                    <span>Estimated Total</span>
                    <span>${totalPrice.toLocaleString()} USD</span>
                  </div>
                </div>

                {/* Submissions buttons */}
                <div className="space-y-2 pt-2">
                  <button
                    type="button"
                    onClick={handleBookingSubmit}
                    className="w-full bg-brand-green text-bg-primary hover:bg-brand-olive text-xs uppercase tracking-widest font-semibold py-3.5 rounded-sm transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                  >
                    <span>Reserve Event Dates</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="submit"
                    className="w-full bg-bg-primary text-brand-green hover:bg-bg-secondary text-xs uppercase tracking-widest font-semibold py-3 border border-brand-gold/25 rounded-sm transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Submit Host Inquiry</span>
                  </button>
                </div>
              </form>

              {/* Inquiry Success Overlay */}
              {showInquirySuccess && (
                <div className="absolute inset-0 bg-bg-primary/95 flex flex-col justify-center items-center p-6 text-center animate-fade-in z-20">
                  <ShieldCheck className="w-10 h-10 text-brand-green mb-3" />
                  <h4 className="font-serif text-base text-brand-green font-medium">Inquiry Submitted</h4>
                  <p className="text-[11px] text-text-muted mt-2 leading-relaxed max-w-[200px]">
                    Your dossier has been cataloged. Lead profile generated in the **Workspace CRM**.
                  </p>
                  <button
                    onClick={() => setShowInquirySuccess(false)}
                    className="text-[9px] uppercase tracking-widest font-bold text-brand-gold mt-4 hover:text-brand-green"
                  >
                    Return to Quote
                  </button>
                </div>
              )}
            </div>

            {/* Small FAQ card info */}
            <div className="bg-bg-secondary/60 border border-brand-gold/10 p-4 rounded-sm flex items-start space-x-3 text-[11px] text-text-muted leading-relaxed">
              <HelpCircle className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-brand-green">Booking Policy</p>
                <p className="mt-0.5 font-light">VICORA registry bookings require a 50% secure deposit via Stripe. Host approvals typically finalize within 48 hours.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
