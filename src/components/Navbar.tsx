'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { venues } from '@/data/venues';
import { Heart, Compass, User, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showFavoritesDropdown, setShowFavoritesDropdown] = useState(false);
  
  // Connect to Zustand store
  const favorites = useStore((state) => state.favorites);
  const favoritedVenues = venues.filter((v) => favorites.includes(v.id));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setShowFavoritesDropdown(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Discover', href: '/venues' },
    { label: 'Compare', href: '/compare' },
    { label: 'Workspace CRM', href: '/dashboard' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.8 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? 'bg-bg-primary/90 backdrop-blur-md border-b border-brand-gold/10 py-4 shadow-sm' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center space-x-2">
            <span className="font-serif text-2xl tracking-[0.3em] text-brand-green font-light group-hover:text-brand-gold transition-colors duration-300">
              VICORA
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 hover:text-brand-gold relative py-1 hover-underline-gold ${
                    isActive ? 'text-brand-gold font-semibold' : 'text-text-charcoal/80'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Utilities (Favorites, Profile / Dashboard trigger) */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Favorites Icon Button with Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowFavoritesDropdown(!showFavoritesDropdown)}
                className="relative p-2 text-text-charcoal/80 hover:text-brand-gold transition-colors duration-300"
                aria-label="View Favorites"
              >
                <Heart className={`w-5 h-5 ${favorites.length > 0 ? 'fill-brand-gold text-brand-gold' : ''}`} />
                {favorites.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-brand-green text-bg-primary text-[8px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-bg-primary"
                  >
                    {favorites.length}
                  </motion.span>
                )}
              </button>

              {/* Favorites Dropdown */}
              <AnimatePresence>
                {showFavoritesDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-3 w-80 bg-bg-primary border border-brand-gold/20 shadow-xl rounded-sm p-4 overflow-hidden"
                  >
                    <h3 className="font-serif text-sm text-brand-green border-b border-brand-gold/10 pb-2 mb-3 tracking-widest uppercase">
                      Saved Venues ({favorites.length})
                    </h3>
                    
                    {favoritedVenues.length === 0 ? (
                      <p className="text-xs text-text-muted py-4 text-center">
                        Your favorites list is currently empty.
                      </p>
                    ) : (
                      <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                        {favoritedVenues.map((venue) => (
                          <Link
                            key={venue.id}
                            href={`/venues/${venue.id}`}
                            className="flex items-center space-x-3 p-1.5 hover:bg-bg-secondary rounded-sm transition-colors duration-300 group"
                          >
                            <img
                              src={venue.images[0]}
                              alt={venue.name}
                              className="w-12 h-12 object-cover rounded-sm border border-brand-gold/10"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-medium text-text-charcoal truncate group-hover:text-brand-gold transition-colors duration-300">
                                {venue.name}
                              </h4>
                              <p className="text-[10px] text-text-muted truncate">
                                {venue.location}
                              </p>
                              <p className="text-[10px] font-semibold text-brand-green mt-0.5">
                                ${venue.price.toLocaleString()} / day
                              </p>
                            </div>
                            <ArrowUpRight className="w-3.5 h-3.5 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </Link>
                        ))}
                      </div>
                    )}
                    {favoritedVenues.length > 0 && (
                      <Link
                        href="/venues"
                        className="block text-center text-[10px] uppercase tracking-widest text-brand-gold hover:text-brand-green font-semibold border-t border-brand-gold/10 pt-3 mt-3 transition-colors duration-300"
                      >
                        Explore More Venues
                      </Link>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Portal Action CTA */}
            <Link
              href="/dashboard"
              className="bg-brand-green text-bg-primary text-[10px] uppercase tracking-[0.2em] font-medium px-5 py-2.5 rounded-sm hover:bg-brand-olive transition-colors duration-300 border border-brand-green flex items-center space-x-2"
            >
              <User className="w-3.5 h-3.5" />
              <span>Partner Workspace</span>
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex md:hidden items-center space-x-4">
            <Link href="/venues" className="p-2 text-text-charcoal/80">
              <Compass className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-text-charcoal/80 hover:text-brand-gold transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[73px] left-0 right-0 z-30 bg-bg-primary border-b border-brand-gold/20 shadow-lg md:hidden overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm uppercase tracking-widest font-medium text-text-charcoal/80 hover:text-brand-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-brand-gold/10 pt-6 flex flex-col space-y-4">
                <Link
                  href="/venues"
                  className="text-sm uppercase tracking-widest font-medium text-text-charcoal/80 hover:text-brand-gold transition-colors flex items-center space-x-2"
                >
                  <Heart className="w-4 h-4 text-brand-gold fill-brand-gold/10" />
                  <span>Favorites ({favorites.length})</span>
                </Link>
                <Link
                  href="/dashboard"
                  className="bg-brand-green text-bg-primary text-center text-xs uppercase tracking-widest font-semibold py-3.5 rounded-sm hover:bg-brand-olive transition-colors flex items-center justify-center space-x-2"
                >
                  <User className="w-4 h-4" />
                  <span>Partner Workspace</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
