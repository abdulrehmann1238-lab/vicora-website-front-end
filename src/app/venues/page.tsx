'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { venues } from '@/data/venues';
import { useStore } from '@/store/useStore';
import InteractiveMap from '@/components/InteractiveMap';
import { Compass, Filter, Heart, SlidersHorizontal, Star, Users, Grid, List, Map } from 'lucide-react';

function VenuesSearchContent() {
  const searchParams = useSearchParams();
  const initialLocation = searchParams.get('location') || '';
  const initialType = searchParams.get('type') || '';

  // Filter States
  const [selectedLocation, setSelectedLocation] = useState(initialLocation);
  const [selectedType, setSelectedType] = useState(initialType);
  const [maxPrice, setMaxPrice] = useState<number>(40000);
  const [minCapacity, setMinCapacity] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Layout Views
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMapOnMobile, setShowMapOnMobile] = useState(false);

  // Sync state between Card and Map hover
  const [hoveredVenueId, setHoveredVenueId] = useState<string | null>(null);
  const [selectedVenueId, setSelectedVenueId] = useState<string | null>(null);

  // Sync filters if URL search params change
  useEffect(() => {
    setSelectedLocation(searchParams.get('location') || '');
    setSelectedType(searchParams.get('type') || '');
  }, [searchParams]);

  // Zustand state management
  const favorites = useStore((state) => state.favorites);
  const toggleFavorite = useStore((state) => state.toggleFavorite);

  // Filter Logic
  const filteredVenues = useMemo(() => {
    return venues.filter((venue) => {
      const matchLocation = selectedLocation ? venue.location.toLowerCase().includes(selectedLocation.toLowerCase()) : true;
      const matchType = selectedType ? venue.type === selectedType : true;
      const matchPrice = venue.price <= maxPrice;
      const matchCapacity = venue.capacity >= minCapacity;
      
      const matchSearch = searchQuery 
        ? venue.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          venue.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          venue.tagline.toLowerCase().includes(searchQuery.toLowerCase())
        : true;

      // If clicked node on map, isolate that card
      const matchMapSelection = selectedVenueId ? venue.id === selectedVenueId : true;

      return matchLocation && matchType && matchPrice && matchCapacity && matchSearch && matchMapSelection;
    });
  }, [selectedLocation, selectedType, maxPrice, minCapacity, searchQuery, selectedVenueId]);

  return (
    <div className="pt-24 pb-16 px-6 lg:px-12 bg-bg-primary min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col space-y-8">
        
        {/* Editorial Heading */}
        <div className="space-y-2">
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-bold block">
            REGISTRY SEARCH
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-brand-green font-light tracking-tight">
            Discover Exceptional Spaces
          </h1>
          <p className="text-xs text-text-muted max-w-xl">
            Browse our curated collection of architectural masterpieces. Filter by capacity, region, or price, and use the interactive vector registry map below to locate properties.
          </p>
        </div>

        {/* Filters & Control Bar */}
        <div className="bg-bg-secondary border border-brand-gold/15 p-4 rounded-sm shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          
          {/* Text Search input */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-[9px] uppercase tracking-widest text-text-light font-bold">Search Keywords</label>
            <input
              type="text"
              placeholder="e.g. Chateau, Kyoto, Forest..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-bg-primary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm focus:outline-none focus:border-brand-gold w-full"
            />
          </div>

          {/* Region selector */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-[9px] uppercase tracking-widest text-text-light font-bold">Destination Region</label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bg-bg-primary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm focus:outline-none focus:border-brand-gold w-full cursor-pointer"
            >
              <option value="">All Destinations</option>
              <option value="Provence">Provence, France</option>
              <option value="Kyoto">Kyoto, Japan</option>
              <option value="Como">Lake Como, Italy</option>
              <option value="Utah">Canyon Point, Utah</option>
              <option value="London">London, UK</option>
              <option value="Hudson">Hudson Valley, NY</option>
              <option value="Maldives">Maldives</option>
              <option value="Australia">Barossa Valley, Australia</option>
            </select>
          </div>

          {/* Category tabs */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-[9px] uppercase tracking-widest text-text-light font-bold">Gather Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-bg-primary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm focus:outline-none focus:border-brand-gold w-full cursor-pointer"
            >
              <option value="">All Categories</option>
              <option value="wedding">Wedding Editorials</option>
              <option value="corporate">Corporate Summits</option>
              <option value="resort">Luxury Buyouts</option>
              <option value="outdoor">Nature Canopies</option>
            </select>
          </div>

          {/* Capacity Slider & View Toggle */}
          <div className="grid grid-cols-2 gap-4 items-center">
            <div className="flex flex-col space-y-1.5">
              <label className="text-[9px] uppercase tracking-widest text-text-light font-bold">Guests Capacity</label>
              <select
                value={minCapacity}
                onChange={(e) => setMinCapacity(Number(e.target.value))}
                className="bg-bg-primary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm focus:outline-none focus:border-brand-gold w-full cursor-pointer"
              >
                <option value="0">Any Capacity</option>
                <option value="50">50+ Guests</option>
                <option value="100">100+ Guests</option>
                <option value="150">150+ Guests</option>
                <option value="200">200+ Guests</option>
              </select>
            </div>
            
            <div className="flex flex-col space-y-1.5">
              <label className="text-[9px] uppercase tracking-widest text-text-light font-bold self-end md:self-auto">View Modes</label>
              <div className="flex space-x-2 border border-brand-gold/10 rounded-sm bg-bg-primary p-0.5 self-end md:self-auto">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-sm transition-colors ${viewMode === 'grid' ? 'bg-brand-green text-bg-primary' : 'text-text-charcoal/60 hover:text-brand-green'}`}
                  aria-label="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-sm transition-colors ${viewMode === 'list' ? 'bg-brand-green text-bg-primary' : 'text-text-charcoal/60 hover:text-brand-green'}`}
                  aria-label="List View"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setShowMapOnMobile(!showMapOnMobile)}
                  className={`p-1.5 rounded-sm lg:hidden transition-colors ${showMapOnMobile ? 'bg-brand-gold text-bg-primary' : 'text-text-charcoal/60 hover:text-brand-gold'}`}
                  aria-label="Toggle Mobile Map"
                >
                  <Map className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clear Map Selection Alert if active */}
        {selectedVenueId && (
          <div className="bg-brand-gold/10 border border-brand-gold/30 px-4 py-2.5 rounded-sm flex items-center justify-between text-xs text-brand-green">
            <span>Isolating venue selection from active map coordinates.</span>
            <button
              onClick={() => setSelectedVenueId(null)}
              className="underline uppercase font-bold tracking-widest text-[10px]"
            >
              Show all pins
            </button>
          </div>
        )}

        {/* Main Columns Content split-screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Venue List cards (col-span-7) */}
          <div className={`space-y-6 ${showMapOnMobile ? 'hidden lg:block' : 'block'} lg:col-span-7`}>
            
            {filteredVenues.length === 0 ? (
              <div className="bg-bg-secondary border border-brand-gold/10 p-12 text-center rounded-sm space-y-4">
                <Compass className="w-8 h-8 text-brand-gold mx-auto opacity-70" />
                <h4 className="font-serif text-lg text-brand-green">No Venues Found</h4>
                <p className="text-xs text-text-muted max-w-sm mx-auto">
                  We could not find matching spaces. Try resetting your search filters or capacity criteria.
                </p>
                <button
                  onClick={() => {
                    setSelectedLocation('');
                    setSelectedType('');
                    setMaxPrice(40000);
                    setMinCapacity(0);
                    setSearchQuery('');
                    setSelectedVenueId(null);
                  }}
                  className="bg-brand-green text-bg-primary text-[10px] uppercase tracking-widest font-semibold px-6 py-2.5 rounded-sm hover:bg-brand-olive transition-colors cursor-pointer"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-6'}>
                {filteredVenues.map((venue) => {
                  const isFavorited = favorites.includes(venue.id);
                  const isHovered = hoveredVenueId === venue.id;
                  
                  return (
                    <div
                      key={venue.id}
                      onMouseEnter={() => setHoveredVenueId(venue.id)}
                      onMouseLeave={() => setHoveredVenueId(null)}
                      className={`luxury-card flex flex-col rounded-sm overflow-hidden p-3 border ${
                        isHovered ? 'border-brand-gold' : 'border-brand-gold/15'
                      } ${viewMode === 'list' ? 'md:flex-row gap-6 md:p-4' : ''}`}
                    >
                      {/* Image Frame */}
                      <div className={`relative overflow-hidden rounded-sm ${viewMode === 'list' ? 'w-full md:w-56 md:h-44 aspect-[4/3] flex-shrink-0' : 'aspect-[4/3] w-full'}`}>
                        <img
                          src={venue.images[0]}
                          alt={venue.name}
                          className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                        />
                        
                        {/* Heart Favorite Toggle Button */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(venue.id);
                          }}
                          className="absolute top-3 right-3 bg-bg-primary/90 p-2 rounded-full border border-brand-gold/10 hover:bg-bg-primary text-text-charcoal hover:text-brand-gold shadow-sm transition-colors cursor-pointer z-10"
                          aria-label="Favorite Venue"
                        >
                          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-brand-gold text-brand-gold' : ''}`} />
                        </button>
                        
                        <span className="absolute bottom-3 left-3 bg-bg-primary/95 px-2.5 py-1 text-[8px] uppercase tracking-widest font-semibold border border-brand-gold/10 text-brand-green rounded-sm">
                          {venue.type.toUpperCase()}
                        </span>
                      </div>

                      {/* Content details */}
                      <div className="flex-grow flex flex-col justify-between pt-4 pb-2 md:py-1">
                        <div className="space-y-1">
                          <div className="flex justify-between items-start">
                            <span className="text-[9px] uppercase tracking-widest text-text-light font-bold">{venue.location}</span>
                            <span className="flex items-center text-[10px] font-bold text-brand-green">
                              <Star className="w-3 h-3 fill-brand-gold text-brand-gold mr-0.5" />
                              {venue.rating}
                            </span>
                          </div>
                          <Link href={`/venues/${venue.id}`} className="block">
                            <h3 className="font-serif text-lg text-brand-green hover:text-brand-gold transition-colors duration-300 font-medium leading-tight">
                              {venue.name}
                            </h3>
                          </Link>
                          <p className="text-[11px] text-text-muted leading-relaxed font-light line-clamp-2">
                            {venue.tagline}
                          </p>
                        </div>

                        {/* Specs & Footer */}
                        <div className="mt-4 border-t border-brand-gold/10 pt-3 flex items-center justify-between">
                          <div className="flex items-center space-x-1.5 text-text-muted text-[10px]">
                            <Users className="w-3.5 h-3.5 text-brand-gold" />
                            <span>Up to {venue.capacity} guests</span>
                          </div>
                          
                          <div className="text-right">
                            <span className="text-text-muted text-[8px] uppercase block tracking-wider font-bold">Rates from</span>
                            <span className="text-brand-green font-semibold text-sm">
                              ${venue.price.toLocaleString()}
                              <span className="text-text-muted text-[10px] font-light"> / day</span>
                            </span>
                          </div>
                        </div>

                        {/* Direct Link CTA */}
                        <div className="mt-3 flex space-x-2">
                          <Link
                            href={`/venues/${venue.id}`}
                            className="bg-bg-primary text-brand-green hover:bg-bg-secondary text-[9px] uppercase tracking-widest font-semibold border border-brand-gold/25 py-2 px-4 rounded-sm flex-1 text-center transition-colors"
                          >
                            Explore Registry
                          </Link>
                          <Link
                            href={`/book/${venue.id}`}
                            className="bg-brand-green text-bg-primary hover:bg-brand-olive text-[9px] uppercase tracking-widest font-semibold py-2 px-4 rounded-sm flex-1 text-center transition-colors"
                          >
                            Book Venue
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: Vector Interactive Map (col-span-5) - Sticky */}
          <div className={`lg:col-span-5 lg:sticky lg:top-24 ${showMapOnMobile ? 'block' : 'hidden lg:block'}`}>
            <InteractiveMap
              venues={filteredVenues}
              hoveredVenueId={hoveredVenueId}
              setHoveredVenueId={setHoveredVenueId}
              selectedVenueId={selectedVenueId}
              setSelectedVenueId={setSelectedVenueId}
            />
            {showMapOnMobile && (
              <button
                onClick={() => setShowMapOnMobile(false)}
                className="mt-4 w-full bg-brand-green text-bg-primary text-[10px] uppercase tracking-widest font-semibold py-3.5 rounded-sm hover:bg-brand-olive transition-colors text-center lg:hidden"
              >
                Return to cards
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

export default function VenuesSearchPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-20 text-center bg-bg-primary min-h-screen flex flex-col justify-center items-center">
        <div className="w-8 h-8 rounded-full border-2 border-brand-gold/15 border-t-brand-green animate-spin" />
        <p className="text-xs text-text-muted mt-4">Loading registry directory...</p>
      </div>
    }>
      <VenuesSearchContent />
    </Suspense>
  );
}
