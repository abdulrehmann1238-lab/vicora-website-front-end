'use client';

import { useState } from 'react';
import { Venue } from '@/data/venues';
import { MapPin, Star } from 'lucide-react';

interface InteractiveMapProps {
  venues: Venue[];
  hoveredVenueId: string | null;
  setHoveredVenueId: (id: string | null) => void;
  selectedVenueId: string | null;
  setSelectedVenueId: (id: string | null) => void;
}

export default function InteractiveMap({
  venues,
  hoveredVenueId,
  setHoveredVenueId,
  selectedVenueId,
  setSelectedVenueId
}: InteractiveMapProps) {
  const [activeTooltip, setActiveTooltip] = useState<Venue | null>(null);

  return (
    <div className="relative w-full h-full bg-bg-secondary rounded-sm overflow-hidden border border-brand-gold/10 flex flex-col justify-between p-4">
      {/* Map Header */}
      <div className="flex items-center justify-between pb-3 border-b border-brand-gold/10 z-10 bg-bg-secondary/80 backdrop-blur-sm px-2">
        <div>
          <span className="text-[8px] uppercase tracking-widest text-brand-gold font-bold">Registry Locations</span>
          <h3 className="font-serif text-sm text-brand-green font-medium">Bespoke Vector Map</h3>
        </div>
        <span className="text-[10px] text-text-muted font-mono">{venues.length} pins active</span>
      </div>

      {/* SVG Canvas Map */}
      <div className="relative flex-grow flex items-center justify-center min-h-[350px] lg:min-h-[500px]">
        
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-35 pointer-events-none">
          {Array.from({ length: 36 }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-brand-gold/5" />
          ))}
        </div>

        {/* Abstract luxury world map representation (Minimalist stylized continents) */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full max-h-[450px] opacity-85 select-none"
        >
          {/* North America representation */}
          <path
            d="M 5 25 Q 15 20, 20 28 T 28 35 T 25 50 T 15 45 Z"
            fill="rgba(197, 168, 128, 0.06)"
            stroke="rgba(197, 168, 128, 0.15)"
            strokeWidth="0.5"
          />
          {/* South America representation */}
          <path
            d="M 23 52 Q 28 65, 30 75 T 32 90 T 26 80 T 20 60 Z"
            fill="rgba(197, 168, 128, 0.05)"
            stroke="rgba(197, 168, 128, 0.12)"
            strokeWidth="0.5"
          />
          {/* Europe representation */}
          <path
            d="M 38 28 Q 44 22, 50 25 T 52 35 T 46 45 T 38 35 Z"
            fill="rgba(197, 168, 128, 0.07)"
            stroke="rgba(197, 168, 128, 0.18)"
            strokeWidth="0.5"
          />
          {/* Africa representation */}
          <path
            d="M 40 48 Q 50 48, 55 58 T 58 72 T 48 78 T 42 62 Z"
            fill="rgba(197, 168, 128, 0.05)"
            stroke="rgba(197, 168, 128, 0.12)"
            strokeWidth="0.5"
          />
          {/* Asia representation */}
          <path
            d="M 52 25 Q 70 20, 80 28 T 88 42 T 76 58 T 60 52 Z"
            fill="rgba(197, 168, 128, 0.08)"
            stroke="rgba(197, 168, 128, 0.15)"
            strokeWidth="0.5"
          />
          {/* Australia representation */}
          <path
            d="M 75 68 Q 85 70, 82 78 T 76 82 T 70 76 Z"
            fill="rgba(197, 168, 128, 0.06)"
            stroke="rgba(197, 168, 128, 0.12)"
            strokeWidth="0.5"
          />

          {/* Dotted Flight/Voyage lines connecting venues */}
          <path
            d="M 42 35 Q 30 25, 23 33"
            fill="none"
            stroke="rgba(197, 168, 128, 0.25)"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />
          <path
            d="M 42 35 Q 60 40, 78 48"
            fill="none"
            stroke="rgba(197, 168, 128, 0.25)"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />
          <path
            d="M 44 32 Q 55 45, 70 55"
            fill="none"
            stroke="rgba(197, 168, 128, 0.25)"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />

          {/* Venue Node Circles */}
          {venues.map((venue) => {
            const isHovered = hoveredVenueId === venue.id;
            const isSelected = selectedVenueId === venue.id;
            
            return (
              <g
                key={venue.id}
                className="cursor-pointer"
                onMouseEnter={() => {
                  setHoveredVenueId(venue.id);
                  setActiveTooltip(venue);
                }}
                onMouseLeave={() => {
                  setHoveredVenueId(null);
                  setActiveTooltip(null);
                }}
                onClick={() => {
                  setSelectedVenueId(venue.id === selectedVenueId ? null : venue.id);
                }}
              >
                {/* Ping ring */}
                <circle
                  cx={venue.coordinates.x}
                  cy={venue.coordinates.y}
                  r={isHovered || isSelected ? 4.5 : 2}
                  fill="none"
                  stroke={isHovered || isSelected ? '#C5A880' : '#1E2A22'}
                  strokeWidth="0.5"
                  className={isHovered ? 'animate-ping' : ''}
                  style={{ transformOrigin: `${venue.coordinates.x}% ${venue.coordinates.y}%` }}
                />
                {/* Main Node */}
                <circle
                  cx={venue.coordinates.x}
                  cy={venue.coordinates.y}
                  r={isHovered || isSelected ? 2.5 : 1.5}
                  fill={isHovered || isSelected ? '#C5A880' : '#1E2A22'}
                  stroke="#FAF9F6"
                  strokeWidth="0.4"
                />
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip Popup Overlay */}
        {activeTooltip && (
          <div
            className="absolute z-20 bg-bg-primary border border-brand-gold/25 p-2 rounded-sm shadow-xl flex items-center space-x-3 w-56 animate-fade-in pointer-events-none"
            style={{
              left: `${activeTooltip.coordinates.x}%`,
              top: `${activeTooltip.coordinates.y - 12}%`,
              transform: 'translate(-50%, -100%)'
            }}
          >
            {/* Arrow */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-bg-primary border-b-0" />
            
            <img
              src={activeTooltip.images[0]}
              alt={activeTooltip.name}
              className="w-10 h-10 object-cover rounded-sm border border-brand-gold/10"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-[10px] font-bold text-brand-green truncate">{activeTooltip.name}</h4>
              <p className="text-[8px] text-text-light truncate">{activeTooltip.location}</p>
              <div className="flex justify-between items-center mt-1">
                <span className="text-[9px] font-bold text-brand-green">${activeTooltip.price.toLocaleString()}</span>
                <span className="flex items-center text-[8px] font-bold text-brand-gold">
                  <Star className="w-2 h-2 fill-brand-gold mr-0.5" />
                  {activeTooltip.rating}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Map Legend */}
      <div className="flex items-center space-x-6 border-t border-brand-gold/10 pt-3 text-[9px] uppercase tracking-wider text-text-light px-2 z-10 bg-bg-secondary/80">
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-brand-green" />
          <span>Active Venue</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-brand-gold" />
          <span>Hovered / Selected</span>
        </div>
      </div>
    </div>
  );
}
