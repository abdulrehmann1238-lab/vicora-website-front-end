'use client';

import { useState } from 'react';
import Link from 'next/link';
import { venues } from '@/data/venues';
import { useStore } from '@/store/useStore';
import { Star, X, Check, ArrowRight, HelpCircle } from 'lucide-react';

export default function CompareVenuesPage() {
  const favorites = useStore((state) => state.favorites);
  
  // Set default comparison columns: either favorites or the first 3 venues
  const defaultSelection = favorites.length > 0 ? favorites : [venues[0].id, venues[1].id, venues[2].id];
  const [selectedIds, setSelectedIds] = useState<string[]>(defaultSelection);

  // Sync state helpers
  const selectedVenues = venues.filter((v) => selectedIds.includes(v.id));
  const availableVenues = venues.filter((v) => !selectedIds.includes(v.id));

  const handleAddColumn = (id: string) => {
    if (selectedIds.length >= 4) {
      alert('You can compare a maximum of 4 venues simultaneously.');
      return;
    }
    setSelectedIds([...selectedIds, id]);
  };

  const handleRemoveColumn = (id: string) => {
    if (selectedIds.length <= 1) {
      alert('You must display at least 1 venue for comparison.');
      return;
    }
    setSelectedIds(selectedIds.filter((x) => x !== id));
  };

  // Extract all unique amenities across all selected venues to compare
  const allAmenities = Array.from(
    new Set(selectedVenues.flatMap((v) => v.amenities))
  ).slice(0, 10); // Limit to top 10 for clean layout

  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
        
        {/* Header Title block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-bold block">
              REGISTRY COMPARISON
            </span>
            <h1 className="font-serif text-3xl md:text-5xl text-brand-green font-light tracking-tight">
              Compare Specifications
            </h1>
            <p className="text-xs text-text-muted max-w-xl">
              Examine rates, guest capacities, design metrics, and exclusive amenities side-by-side to find the ideal backdrop for your gathering.
            </p>
          </div>

          {/* Add columns selector dropdown if columns are less than 4 */}
          {availableVenues.length > 0 && selectedIds.length < 4 && (
            <div className="flex items-center space-x-3 bg-bg-secondary p-2 rounded-sm border border-brand-gold/10">
              <span className="text-[10px] uppercase tracking-wider text-brand-green font-semibold">Add to Compare:</span>
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    handleAddColumn(e.target.value);
                    e.target.value = '';
                  }
                }}
                className="bg-bg-primary border border-brand-gold/10 px-2 py-1 text-xs text-text-charcoal rounded-sm focus:outline-none cursor-pointer"
              >
                <option value="">Select Property...</option>
                {availableVenues.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Comparative Editorial Grid */}
        <div className="overflow-x-auto border border-brand-gold/15 rounded-sm shadow-lg">
          <table className="w-full border-collapse bg-bg-primary min-w-[800px] text-left table-fixed">
            
            {/* Headers row (Images, Names, Controls) */}
            <thead>
              <tr className="bg-bg-secondary/40 border-b border-brand-gold/15">
                <th className="p-4 w-56 border-r border-brand-gold/15 bg-bg-secondary/60">
                  <span className="text-[10px] uppercase tracking-widest text-text-light font-bold">Properties</span>
                </th>
                {selectedVenues.map((venue) => (
                  <th key={venue.id} className="p-4 border-r border-brand-gold/15 relative group">
                    
                    {/* Remove column button */}
                    <button
                      onClick={() => handleRemoveColumn(venue.id)}
                      className="absolute top-2 right-2 p-1 text-text-light hover:text-red-500 hover:bg-bg-secondary rounded-full transition-all cursor-pointer z-10"
                      aria-label="Remove from compare"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="space-y-3">
                      <div className="aspect-[16/10] overflow-hidden rounded-sm border border-brand-gold/10">
                        <img
                          src={venue.images[0]}
                          alt={venue.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-[8px] uppercase tracking-widest text-brand-gold font-bold block">{venue.location}</span>
                        <h4 className="font-serif text-sm font-semibold text-brand-green mt-1 truncate">
                          {venue.name}
                        </h4>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Specifications Rows */}
            <tbody className="divide-y divide-brand-gold/10 text-xs text-text-charcoal">
              
              {/* Rate Row */}
              <tr>
                <td className="p-4 font-semibold border-r border-brand-gold/15 bg-bg-secondary/20">Daily Rate</td>
                {selectedVenues.map((venue) => (
                  <td key={venue.id} className="p-4 border-r border-brand-gold/15 font-bold text-brand-green">
                    ${venue.price.toLocaleString()} USD
                  </td>
                ))}
              </tr>

              {/* Capacity Row */}
              <tr>
                <td className="p-4 font-semibold border-r border-brand-gold/15 bg-bg-secondary/20">Capacity</td>
                {selectedVenues.map((venue) => (
                  <td key={venue.id} className="p-4 border-r border-brand-gold/15">
                    Up to {venue.capacity} guests
                  </td>
                ))}
              </tr>

              {/* Registry rating Row */}
              <tr>
                <td className="p-4 font-semibold border-r border-brand-gold/15 bg-bg-secondary/20">Registry Rating</td>
                {selectedVenues.map((venue) => (
                  <td key={venue.id} className="p-4 border-r border-brand-gold/15 flex items-center space-x-1 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                    <span>{venue.rating}</span>
                    <span className="text-[10px] text-text-light">({venue.reviewsCount})</span>
                  </td>
                ))}
              </tr>

              {/* Categorization Type */}
              <tr>
                <td className="p-4 font-semibold border-r border-brand-gold/15 bg-bg-secondary/20">Categorization</td>
                {selectedVenues.map((venue) => (
                  <td key={venue.id} className="p-4 border-r border-brand-gold/15 capitalize">
                    {venue.type}
                  </td>
                ))}
              </tr>

              {/* Size metrics mapping dynamic check */}
              <tr>
                <td className="p-4 font-semibold border-r border-brand-gold/15 bg-bg-secondary/20">Indoor Space Size</td>
                {selectedVenues.map((venue) => {
                  const spec = venue.specs.find((s) => s.label.toLowerCase().includes('indoor'));
                  return (
                    <td key={venue.id} className="p-4 border-r border-brand-gold/15">
                      {spec ? spec.value : 'N/A'}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-4 font-semibold border-r border-brand-gold/15 bg-bg-secondary/20">Outdoor Grounds</td>
                {selectedVenues.map((venue) => {
                  const spec = venue.specs.find((s) => s.label.toLowerCase().includes('grounds') || s.label.toLowerCase().includes('outdoor'));
                  return (
                    <td key={venue.id} className="p-4 border-r border-brand-gold/15">
                      {spec ? spec.value : 'N/A'}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-4 font-semibold border-r border-brand-gold/15 bg-bg-secondary/20">Accommodations</td>
                {selectedVenues.map((venue) => {
                  const spec = venue.specs.find((s) => s.label.toLowerCase().includes('suites') || s.label.toLowerCase().includes('rooms'));
                  return (
                    <td key={venue.id} className="p-4 border-r border-brand-gold/15">
                      {spec ? spec.value : 'N/A'}
                    </td>
                  );
                })}
              </tr>

              {/* Amenities Comparisons */}
              {allAmenities.map((amenity) => (
                <tr key={amenity}>
                  <td className="p-4 border-r border-brand-gold/15 bg-bg-secondary/20 truncate text-[11px] font-light max-w-56" title={amenity}>
                    {amenity}
                  </td>
                  {selectedVenues.map((venue) => {
                    const hasAmenity = venue.amenities.includes(amenity);
                    return (
                      <td key={venue.id} className="p-4 border-r border-brand-gold/15">
                        {hasAmenity ? (
                          <Check className="w-4 h-4 text-brand-green" />
                        ) : (
                          <span className="text-text-light/35">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}

              {/* Bottom Actions rows */}
              <tr>
                <td className="p-4 border-r border-brand-gold/15 bg-bg-secondary/20"></td>
                {selectedVenues.map((venue) => (
                  <td key={venue.id} className="p-4 border-r border-brand-gold/15 space-y-2">
                    <Link
                      href={`/venues/${venue.id}`}
                      className="block text-center bg-bg-primary text-brand-green hover:bg-bg-secondary border border-brand-gold/25 py-2 text-[10px] uppercase tracking-widest font-semibold rounded-sm transition-colors"
                    >
                      Registry Details
                    </Link>
                    <Link
                      href={`/book/${venue.id}`}
                      className="block text-center bg-brand-green text-bg-primary hover:bg-brand-olive py-2.5 text-[10px] uppercase tracking-widest font-semibold rounded-sm transition-all flex items-center justify-center space-x-1"
                    >
                      <span>Checkout</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>

        {/* Small FAQ card info */}
        <div className="bg-bg-secondary/60 border border-brand-gold/10 p-5 rounded-sm flex items-start space-x-4 text-xs text-text-muted leading-relaxed">
          <HelpCircle className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-brand-green uppercase tracking-wide">Registry Verification</h4>
            <p className="mt-1 font-light">
              All listed specs are audited by VICORA operations. Floor plans, structural safety clearances, and electrical load grids are archived in host registries, accessible during proposal stages.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
