'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Compass, Users, MapPin, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
        
        {/* Editorial Brand Intro */}
        <div className="max-w-3xl space-y-6">
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-bold block">
            OUR MANIFESTO
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-brand-green font-light tracking-tight leading-[1.1]">
            Curating Spaces of <br />
            <span className="italic font-normal text-brand-gold">Architectural Integrity.</span>
          </h1>
          <p className="text-xs md:text-sm text-text-muted leading-relaxed font-light">
            Founded in 2026, VICORA was established to bridge the gap between architectural preservation and luxury hospitality operations. We believe that extraordinary events require extraordinary backdrops. Our platform connects discerning creators with a hand-selected registry of the world’s most significant estates, pavilions, and castles.
          </p>
        </div>

        {/* Big Editorial Photograph Banner */}
        <div className="aspect-[21/9] w-full overflow-hidden rounded-sm border border-brand-gold/10 relative group">
          <div className="absolute inset-0 bg-brand-green/5 group-hover:bg-transparent transition-colors z-10" />
          <img
            src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1600"
            alt="Luxury Resort Grounds"
            className="w-full h-full object-cover transform scale-100 group-hover:scale-102 transition-transform duration-[2000ms] ease-out"
          />
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          <div className="space-y-4 p-5 bg-bg-secondary rounded-sm border border-brand-gold/10">
            <Compass className="w-6 h-6 text-brand-gold" />
            <h3 className="font-serif text-lg text-brand-green">Rigorous Curation</h3>
            <p className="text-xs text-text-muted leading-relaxed font-light">
              Less than 3% of submitted properties clear our curation audits. We verify acoustic properties, load grids, helicopter access clearances, and historical integrity.
            </p>
          </div>

          <div className="space-y-4 p-5 bg-bg-secondary rounded-sm border border-brand-gold/10">
            <Users className="w-6 h-6 text-brand-gold" />
            <h3 className="font-serif text-lg text-brand-green">Elite Partner Network</h3>
            <p className="text-xs text-text-muted leading-relaxed font-light">
              We integrate directly with high-end culinary collectives, structural floral architects, and analogue film cinematographers to deliver seamless execution.
            </p>
          </div>

          <div className="space-y-4 p-5 bg-bg-secondary rounded-sm border border-brand-gold/10">
            <Award className="w-6 h-6 text-brand-gold" />
            <h3 className="font-serif text-lg text-brand-green">Escrow Security</h3>
            <p className="text-xs text-text-muted leading-relaxed font-light">
              Our bespoke billing workspace handles transactions via Stripe, holding booking deposits securely in escrow until post-event audits are approved.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="border-t border-brand-gold/15 pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-serif text-xl text-brand-green font-medium">List Your Architectural Property</h4>
            <p className="text-xs text-text-light mt-1">Join our exclusive registry of global hosts.</p>
          </div>
          <Link
            href="/dashboard"
            className="bg-brand-green text-bg-primary text-[10px] uppercase tracking-widest font-semibold px-8 py-3.5 rounded-sm hover:bg-brand-olive transition-colors cursor-pointer"
          >
            Become a Partner Host
          </Link>
        </div>

      </div>
    </div>
  );
}
