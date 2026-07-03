'use client';

import React from 'react';
import Link from 'next/link';
import { vendors } from '@/data/vendors';
import { venues } from '@/data/venues';
import { Star, CheckCircle, Mail, MapPin, Calendar, ArrowLeft } from 'lucide-react';

export default function VendorDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const vendor = vendors.find((v) => v.id === id);

  if (!vendor) {
    return (
      <div className="pt-32 pb-20 text-center bg-bg-primary min-h-screen flex flex-col justify-center items-center">
        <h2 className="font-serif text-3xl text-brand-green mb-4">Registry Partner Not Found</h2>
        <p className="text-xs text-text-muted mb-6">The requested partner artisan could not be located in our registry.</p>
        <Link href="/venues" className="bg-brand-green text-bg-primary text-xs font-semibold px-6 py-2.5 rounded-sm">
          Return to Registry
        </Link>
      </div>
    );
  }

  // Cross-reference venues this vendor works at
  const worksAtVenues = venues.filter((v) => vendor.worksAt.includes(v.id));

  return (
    <div className="pt-24 pb-20 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
        
        {/* Back Link */}
        <Link
          href="/venues"
          className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-widest text-text-light font-semibold hover:text-brand-gold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Registry</span>
        </Link>

        {/* Vendor Header */}
        <div className="border-b border-brand-gold/15 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-bold block">
              {vendor.category}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-brand-green font-light tracking-tight">
              {vendor.name}
            </h1>
            <p className="font-serif italic text-lg text-text-muted leading-relaxed">
              {vendor.tagline}
            </p>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-xs text-text-muted">
              <MapPin className="w-4 h-4 text-brand-gold" />
              <span>{vendor.location}</span>
            </div>
            <div className="flex items-center space-x-1 text-xs text-brand-green font-semibold">
              <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
              <span>{vendor.rating} Registry Rating</span>
            </div>
          </div>
        </div>

        {/* Gallery & Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Gallery & Story (col-span-8) */}
          <div className="lg:col-span-8 space-y-10">
            {/* Gallery */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vendor.images.map((img, idx) => (
                <div key={idx} className="aspect-[4/3] rounded-sm overflow-hidden border border-brand-gold/10 relative group">
                  <img
                    src={img}
                    alt={`${vendor.name} showcase ${idx}`}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1200ms]"
                  />
                </div>
              ))}
            </div>

            {/* Biography */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-brand-green tracking-wide">Artist Biography</h3>
              <p className="text-xs md:text-sm text-text-muted leading-relaxed font-light">
                {vendor.description}
              </p>
              <p className="text-xs md:text-sm text-text-muted leading-relaxed font-light italic pl-4 border-l-2 border-brand-gold/25 bg-bg-secondary/30 py-3 pr-3 rounded-r-sm">
                {vendor.story}
              </p>
            </div>

            {/* Specifications */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-brand-green tracking-wide">Operational Profile</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vendor.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between items-center py-2.5 border-b border-brand-gold/10">
                    <span className="text-xs text-text-muted">{spec.label}</span>
                    <span className="text-xs font-medium text-brand-green">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Partnering Venues & Inquiry (col-span-4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            
            {/* Preferred Venues Link cards list */}
            <div className="bg-bg-secondary border border-brand-gold/15 p-5 rounded-sm shadow-sm space-y-4">
              <div>
                <span className="text-[8px] uppercase tracking-widest text-brand-gold font-bold">REGISTRY INTEGRATION</span>
                <h4 className="font-serif text-sm text-brand-green font-medium">Preferred Properties</h4>
                <p className="text-[10px] text-text-light mt-0.5">Properties where this vendor has direct access.</p>
              </div>

              <div className="space-y-3">
                {worksAtVenues.map((ven) => (
                  <Link
                    key={ven.id}
                    href={`/venues/${ven.id}`}
                    className="flex items-center space-x-3 p-2 bg-bg-primary rounded-sm border border-brand-gold/5 hover:border-brand-gold/25 transition-colors group"
                  >
                    <img
                      src={ven.images[0]}
                      alt={ven.name}
                      className="w-10 h-10 object-cover rounded-sm border border-brand-gold/10"
                    />
                    <div className="flex-grow min-w-0">
                      <h5 className="text-[11px] font-bold text-brand-green truncate group-hover:text-brand-gold transition-colors">
                        {ven.name}
                      </h5>
                      <p className="text-[9px] text-text-muted truncate">{ven.location}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Bespoke Inquiry Panel */}
            <div className="bg-bg-primary border border-brand-gold/25 rounded-sm p-5 shadow-lg space-y-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-gold" />
              <div>
                <h4 className="font-serif text-sm text-brand-green font-medium">Commission Artisan</h4>
                <p className="text-[10px] text-text-muted leading-relaxed mt-0.5">
                  Book directly alongside your venue contract. Total fees will merge in your dashboard workspace billing.
                </p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent directly to partner collective.'); }} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none"
                  required
                />
                <textarea
                  placeholder="Tell us about your event timeline and creative direction."
                  rows={3}
                  className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none"
                  required
                />
                
                <button
                  type="submit"
                  className="w-full bg-brand-green text-bg-primary hover:bg-brand-olive text-[10px] uppercase tracking-widest font-semibold py-3 rounded-sm transition-colors flex items-center justify-center space-x-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Request Commission</span>
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
