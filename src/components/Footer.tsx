'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-brand-gold/10 pt-20 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16">
          {/* Logo & Manifesto Column */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-serif text-2xl tracking-[0.3em] text-brand-green font-light">
              VICORA
            </h3>
            <p className="text-xs text-text-muted leading-relaxed max-w-sm">
              We curate the world’s most architecturally significant venues, providing elite planners and creators with a seamless workspace to discover, compare, and secure extraordinary destinations.
            </p>
            <div className="pt-2">
              <span className="text-[10px] uppercase tracking-widest text-brand-gold font-semibold">
                ESTABLISHED 2026
              </span>
            </div>
          </div>

          {/* Quick Links 1 */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-green">
              Destinations
            </h4>
            <ul className="space-y-2.5 text-xs text-text-muted">
              <li>
                <Link href="/venues?type=wedding" className="hover:text-brand-gold transition-colors duration-300">
                  Historic Châteaux
                </Link>
              </li>
              <li>
                <Link href="/venues?type=resort" className="hover:text-brand-gold transition-colors duration-300">
                  Minimalist Desert Estates
                </Link>
              </li>
              <li>
                <Link href="/venues?type=outdoor" className="hover:text-brand-gold transition-colors duration-300">
                  Woodland Glass Pavilions
                </Link>
              </li>
              <li>
                <Link href="/venues?type=corporate" className="hover:text-brand-gold transition-colors duration-300">
                  Industrial Foundries
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links 2 */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-green">
              Workspace Portal
            </h4>
            <ul className="space-y-2.5 text-xs text-text-muted">
              <li>
                <Link href="/dashboard?tab=leads" className="hover:text-brand-gold transition-colors duration-300">
                  CRM Kanban Board
                </Link>
              </li>
              <li>
                <Link href="/dashboard?tab=analytics" className="hover:text-brand-gold transition-colors duration-300">
                  Host Analytics
                </Link>
              </li>
              <li>
                <Link href="/dashboard?tab=messages" className="hover:text-brand-gold transition-colors duration-300">
                  WhatsApp Messaging
                </Link>
              </li>
              <li>
                <Link href="/dashboard?tab=calendar" className="hover:text-brand-gold transition-colors duration-300">
                  Live Calendars
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-green">
              The Journal
            </h4>
            <p className="text-xs text-text-muted leading-relaxed">
              Subscribe to receive private editorials detailing newly added architectural venues.
            </p>
            <form className="pt-2 flex flex-col space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter email address"
                className="bg-transparent border-b border-brand-gold/20 pb-1.5 text-xs text-text-charcoal placeholder-text-light/50 focus:outline-none focus:border-brand-gold transition-colors w-full"
              />
              <button
                type="submit"
                className="text-left text-[9px] uppercase tracking-widest text-brand-gold font-semibold hover:text-brand-green transition-colors mt-2"
              >
                REQUEST INVITATION
              </button>
            </form>
          </div>
        </div>

        {/* Footer Base */}
        <div className="border-t border-brand-gold/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-text-light tracking-wider">
            &copy; {new Date().getFullYear()} VICORA Technologies Inc. All rights reserved.
          </p>
          <div className="flex space-x-8 text-[10px] text-text-light tracking-wider">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              PRIVACY POLICY
            </Link>
            <Link href="/" className="hover:text-brand-gold transition-colors">
              TERMS OF SERVICE
            </Link>
            <Link href="/" className="hover:text-brand-gold transition-colors">
              SUPABASE DESIGN SCHEMA
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
