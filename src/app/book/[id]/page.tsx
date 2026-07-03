'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { venues } from '@/data/venues';
import { useStore } from '@/store/useStore';
import confetti from 'canvas-confetti';
import { ArrowLeft, CreditCard, Lock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export default function BookingCheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = React.use(params);
  
  // Zustand Store
  const bookingDetails = useStore((state) => state.bookingDetails);
  const addLead = useStore((state) => state.addLead);

  const venue = venues.find((v) => v.id === id);

  // Form States
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [notes, setNotes] = useState('');

  // Stripe Card States
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardName, setCardName] = useState('');

  // Flow State Control
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  // Fallback defaults if they bypassed the detail page booking widget
  const selectedDate = bookingDetails?.date || '2026-09-15';
  const guestsCount = bookingDetails?.guests || 50;
  const hasCatering = bookingDetails?.catering || false;
  const hasFloral = bookingDetails?.floral || false;
  const hasCinema = bookingDetails?.cinematography || false;
  const finalPrice = bookingDetails?.totalPrice || (venue ? venue.price : 15000);

  useEffect(() => {
    if (!venue) {
      router.push('/venues');
    }
  }, [venue, router]);

  if (!venue) return null;

  // Format Card Input Helper
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').substring(0, 16);
    const parts = [];
    for (let i = 0; i < val.length; i += 4) {
      parts.push(val.substring(i, i + 4));
    }
    setCardNumber(parts.length > 0 ? parts.join(' ') : '');
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 2) {
      setCardExpiry(`${val.substring(0, 2)}/${val.substring(2, 4)}`);
    } else {
      setCardExpiry(val);
    }
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardCvc(e.target.value.replace(/\D/g, '').substring(0, 3));
  };

  // Simulated Processing Step Titles
  const processingSteps = [
    'Initializing secure Stripe payment gateway...',
    'Performing 3D Secure authorization...',
    'Validating reservation contract matching...',
    'Finalizing escrow contract placement...',
    'Finalizing transaction receipt generation...'
  ];

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setProcessingStep(0);

    // Stepper timer
    const interval = setInterval(() => {
      setProcessingStep((prev) => {
        if (prev >= processingSteps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            setTransactionId(`tx_stripe_${Math.random().toString(36).substring(2, 10).toUpperCase()}`);
            
            // Shower of confetti
            confetti({
              particleCount: 140,
              spread: 80,
              origin: { y: 0.6 },
              colors: ['#C5A880', '#1E2A22', '#F5F4EE']
            });

            // Log booking to Kanban Leads list
            addLead({
              venueId: venue.id,
              venueName: venue.name,
              clientName: clientName || 'Julianne Moore',
              clientEmail: clientEmail || 'julianne@moore-arts.com',
              phone: clientPhone || '+1 (555) 304-9834',
              date: selectedDate,
              guests: guestsCount,
              budget: finalPrice,
              status: 'booked',
              notes: `Fully paid deposit booking for ${venue.name} via Stripe. Notes: ${notes || 'None'}`
            });

          }, 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  return (
    <div className="pt-24 pb-20 bg-bg-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* PAYMENT SUCCESS CARD */}
        {isSuccess ? (
          <div className="max-w-xl mx-auto bg-bg-primary border border-brand-gold/25 p-8 rounded-sm shadow-2xl text-center space-y-6 animate-fade-in relative overflow-hidden animate-fade-in">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-green" />
            
            <CheckCircle2 className="w-14 h-14 text-brand-green mx-auto" />
            
            <div className="space-y-2">
              <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold block">TRANSACTION COMPLETE</span>
              <h2 className="font-serif text-2xl md:text-3xl text-brand-green">Booking Secured</h2>
              <p className="text-xs text-text-muted leading-relaxed max-w-sm mx-auto">
                Your deposit is captured and held in escrow. Your luxury registry calendar slots for **{venue.name}** are locked.
              </p>
            </div>

            {/* Receipt metrics */}
            <div className="bg-bg-secondary p-4 rounded-sm border border-brand-gold/10 text-xs text-left space-y-2.5">
              <div className="flex justify-between">
                <span className="text-text-light font-medium">Registry Property</span>
                <span className="font-semibold text-brand-green">{venue.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-light font-medium">Event Date</span>
                <span className="font-semibold text-brand-green">{selectedDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-light font-medium">Guests Count</span>
                <span className="font-semibold text-brand-green">{guestsCount} heads</span>
              </div>
              <div className="flex justify-between border-t border-brand-gold/10 pt-2.5">
                <span className="text-text-light font-medium">Receipt Code</span>
                <span className="font-mono text-brand-gold font-semibold uppercase">{transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-light font-medium">Stripe ID</span>
                <span className="font-mono text-brand-gold font-semibold uppercase">ch_dep_908332</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-light font-medium">Amount Paid (50% Deposit)</span>
                <span className="font-bold text-brand-green">${(finalPrice / 2).toLocaleString()} USD</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href="/dashboard"
                className="w-full bg-brand-green text-bg-primary hover:bg-brand-olive text-xs uppercase tracking-widest font-semibold py-3.5 rounded-sm transition-colors flex items-center justify-center space-x-2"
              >
                <span>Open Host CRM Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/venues"
                className="block text-xs uppercase tracking-widest text-brand-gold hover:text-brand-green font-bold transition-colors"
              >
                Explore More Registry Estates
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Back link */}
            <Link
              href={`/venues/${venue.id}`}
              className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-widest text-text-light font-semibold hover:text-brand-gold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Property Details</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* LEFT COLUMN: Client Forms & Stripe Card Inputs (col-span-8) */}
              <div className="lg:col-span-7 space-y-8">
                
                <div className="space-y-2">
                  <h1 className="font-serif text-3xl text-brand-green font-light tracking-tight">
                    Secure Registry Placement
                  </h1>
                  <p className="text-xs text-text-muted">
                    Finalize your event parameters. Verification deposit is securely processed via Stripe.
                  </p>
                </div>

                <form onSubmit={handlePaySubmit} className="space-y-6">
                  
                  {/* CLIENT DOSSIER SECTION */}
                  <div className="space-y-4">
                    <h3 className="text-[10px] uppercase tracking-widest text-brand-gold font-bold border-b border-brand-gold/10 pb-2">
                      01. Client Dossier
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-text-light font-semibold">Contact Full Name</label>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Julianne Moore"
                          className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-text-light font-semibold">Contact Email</label>
                        <input
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="e.g. julianne@moore-arts.com"
                          className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-text-light font-semibold">Contact Phone</label>
                        <input
                          type="text"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="e.g. +1 (555) 304-9834"
                          className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-text-light font-semibold">Hosting Agency / Company</label>
                        <input
                          type="text"
                          value={clientCompany}
                          onChange={(e) => setClientCompany(e.target.value)}
                          placeholder="e.g. Moore-Arts Inc."
                          className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col space-y-1">
                      <label className="text-[9px] uppercase tracking-widest text-text-light font-semibold">Bespoke Instructions / Helicopter Requests</label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Detail any transport, site accessibility, or setup requests for the host."
                        className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* CREDIT CARD DETAILS SECTION */}
                  <div className="space-y-4">
                    <h3 className="text-[10px] uppercase tracking-widest text-brand-gold font-bold border-b border-brand-gold/10 pb-2">
                      02. Stripe Card Details
                    </h3>

                    {/* Faux Handcrafted Credit Card Graphic */}
                    <div className="relative w-full max-w-sm aspect-[1.58/1] rounded-lg bg-brand-green p-6 text-bg-primary shadow-xl border border-brand-gold/25 overflow-hidden flex flex-col justify-between self-center mx-auto">
                      {/* Ambient light overlay */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-brand-green via-brand-olive/30 to-brand-green pointer-events-none" />
                      
                      <div className="flex justify-between items-start z-10">
                        <span className="font-serif text-sm tracking-[0.2em] font-light">VICORA</span>
                        <CreditCard className="w-8 h-8 text-brand-gold/60" />
                      </div>

                      <div className="space-y-4 z-10">
                        {/* Card Number display */}
                        <div className="font-mono text-base md:text-lg tracking-widest text-brand-gold font-bold">
                          {cardNumber || '•••• •••• •••• ••••'}
                        </div>

                        <div className="flex justify-between items-end">
                          <div>
                            <span className="text-[7px] uppercase tracking-wider text-text-light font-bold">Card Holder</span>
                            <div className="text-xs uppercase font-serif tracking-widest truncate max-w-40 font-medium">
                              {cardName || 'Julianne Moore'}
                            </div>
                          </div>
                          <div className="flex space-x-6">
                            <div>
                              <span className="text-[7px] uppercase tracking-wider text-text-light font-bold">Expires</span>
                              <div className="text-xs font-mono font-medium">{cardExpiry || 'MM/YY'}</div>
                            </div>
                            <div>
                              <span className="text-[7px] uppercase tracking-wider text-text-light font-bold">CVC</span>
                              <div className="text-xs font-mono font-medium">{cardCvc || '•••'}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="flex flex-col space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-text-light font-semibold">Cardholder Name</label>
                        <input
                          type="text"
                          required
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="e.g. Julianne Moore"
                          className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-text-light font-semibold">Credit Card Number</label>
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="4242 4242 4242 4242"
                          className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-text-light font-semibold">Expiration Date</label>
                        <input
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          placeholder="MM/YY"
                          className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label className="text-[9px] uppercase tracking-widest text-text-light font-semibold">Security Code (CVC)</label>
                        <input
                          type="password"
                          required
                          value={cardCvc}
                          onChange={handleCvcChange}
                          placeholder="•••"
                          className="bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm w-full focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit pay button */}
                  <button
                    type="submit"
                    className="w-full bg-brand-green text-bg-primary hover:bg-brand-olive text-xs uppercase tracking-widest font-semibold py-4 rounded-sm transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                  >
                    <Lock className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Pay Securely ${(finalPrice / 2).toLocaleString()} USD (50% Deposit)</span>
                  </button>
                </form>
              </div>

              {/* RIGHT COLUMN: Order Summary breakdown (col-span-5) */}
              <div className="lg:col-span-5 bg-bg-secondary border border-brand-gold/15 p-6 rounded-sm shadow-md space-y-6">
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-brand-gold font-bold">RESERVATION</span>
                  <h3 className="font-serif text-lg text-brand-green font-medium">Bespoke Summary</h3>
                </div>

                <div className="flex items-center space-x-4 pb-4 border-b border-brand-gold/10">
                  <img
                    src={venue.images[0]}
                    alt={venue.name}
                    className="w-16 h-16 object-cover rounded-sm border border-brand-gold/10"
                  />
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-text-light font-bold">{venue.location}</span>
                    <h4 className="font-serif text-xs font-semibold text-brand-green mt-0.5">{venue.name}</h4>
                    <p className="text-[10px] text-brand-gold font-semibold mt-0.5">{selectedDate}</p>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-text-charcoal border-b border-brand-gold/10 pb-4">
                  <div className="flex justify-between font-light">
                    <span>Base Venue Rental</span>
                    <span>${venue.price.toLocaleString()}</span>
                  </div>
                  {hasCatering && (
                    <div className="flex justify-between font-light">
                      <span>Maison Gustave Catering ({guestsCount} heads)</span>
                      <span>${(guestsCount * 180).toLocaleString()}</span>
                    </div>
                  )}
                  {hasFloral && (
                    <div className="flex justify-between font-light">
                      <span>Atelier de Fleurs Florals</span>
                      <span>$8,500</span>
                    </div>
                  )}
                  {hasCinema && (
                    <div className="flex justify-between font-light">
                      <span>Lumière Studios Cinema</span>
                      <span>$6,500</span>
                    </div>
                  )}
                  <div className="flex justify-between font-semibold text-brand-green pt-2.5 border-t border-brand-gold/5 text-sm">
                    <span>Contract Total</span>
                    <span>${finalPrice.toLocaleString()} USD</span>
                  </div>
                </div>

                {/* Due Details split */}
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold text-brand-green">
                    <span>Stripe Capture (50% Deposit)</span>
                    <span>${(finalPrice / 2).toLocaleString()} USD</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-text-light font-medium">
                    <span>Remaining Balance (Due 30 days prior)</span>
                    <span>${(finalPrice / 2).toLocaleString()} USD</span>
                  </div>
                </div>

                {/* Secure Trust details */}
                <div className="pt-2 flex items-start space-x-3 text-[10px] text-text-muted leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                  <p className="font-light">
                    Your payments are protected under **VICORA escrow protocols**. Funds are only released to hosts after event execution audits are finalized.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* STRIPE PROCESSING INTERSTITIAL MODAL OVERLAY */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-bg-primary/95 backdrop-blur-sm p-6 text-center">
          <div className="relative mb-8">
            <div className="w-12 h-12 rounded-full border-2 border-brand-gold/15 border-t-brand-green animate-spin" />
            <CreditCard className="w-5 h-5 text-brand-gold absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          
          <h3 className="font-serif text-lg text-brand-green mb-2 tracking-wide font-medium">Securely Processing</h3>
          <div className="w-64 bg-bg-secondary h-[1px] relative overflow-hidden rounded-full mb-3 border border-brand-gold/5">
            <div className="h-full bg-brand-gold w-1/3 absolute animate-pulse left-0" />
          </div>
          <p className="text-[10px] text-brand-gold font-mono tracking-widest uppercase">
            {processingSteps[processingStep]}
          </p>
        </div>
      )}

    </div>
  );
}
