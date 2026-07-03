'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, HelpCircle } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  const faqs = [
    {
      q: 'How does the deposit escrow contract work?',
      a: 'When you secure dates on VICORA, your 50% deposit is held in a secure Stripe escrow. Funds are only distributed to the host after event completion verification audits.'
    },
    {
      q: 'Can I commission external vendors not listed in your registry?',
      a: 'Yes. While our registry partners are pre-cleared for logistics at each venue, hosts can approve external vendors who submit general liability insurance profiles.'
    },
    {
      q: 'What is the standard site visit protocol?',
      a: 'Planners can request site visits directly through the CRM dashboard. Our concierge will coordinate dates, gate codes, and boat/helicopter landing permissions.'
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
        
        {/* Header Title block */}
        <div className="max-w-2xl space-y-2">
          <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-bold block">
            CONCIERGE COMMUNICATIONS
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-brand-green font-light tracking-tight">
            Connect With Our Concierge
          </h1>
          <p className="text-xs text-text-muted">
            For private inquiries, site visit coordination, or custom contracts, reach out to our global editorial office.
          </p>
        </div>

        {/* Contact form & Information columns split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Contact form (col-span-7) */}
          <div className="lg:col-span-7 bg-bg-secondary border border-brand-gold/15 p-6 md:p-8 rounded-sm shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-green" />
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1">
                  <label className="text-[9px] uppercase tracking-widest text-text-light font-bold">Full Name</label>
                  <input
                    type="text"
                    required
                    className="bg-bg-primary border border-brand-gold/10 px-3 py-2.5 text-xs text-text-charcoal rounded-sm focus:outline-none focus:border-brand-gold"
                    placeholder="e.g. Julianne Moore"
                  />
                </div>
                <div className="flex flex-col space-y-1">
                  <label className="text-[9px] uppercase tracking-widest text-text-light font-bold">Email Address</label>
                  <input
                    type="email"
                    required
                    className="bg-bg-primary border border-brand-gold/10 px-3 py-2.5 text-xs text-text-charcoal rounded-sm focus:outline-none focus:border-brand-gold"
                    placeholder="e.g. julianne@moore-arts.com"
                  />
                </div>
              </div>
              
              <div className="flex flex-col space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-text-light font-bold">Subject</label>
                <input
                  type="text"
                  required
                  className="bg-bg-primary border border-brand-gold/10 px-3 py-2.5 text-xs text-text-charcoal rounded-sm focus:outline-none focus:border-brand-gold"
                  placeholder="e.g. Helicopter permissions at Chateau de Tourreau"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-text-light font-bold">Message Details</label>
                <textarea
                  rows={4}
                  required
                  className="bg-bg-primary border border-brand-gold/10 px-3 py-2.5 text-xs text-text-charcoal rounded-sm focus:outline-none"
                  placeholder="Tell our concierge about your planned event timeline..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-green text-bg-primary hover:bg-brand-olive text-xs uppercase tracking-widest font-semibold py-3.5 rounded-sm transition-colors cursor-pointer"
              >
                Submit Concierge Inquiry
              </button>
            </form>

            {submitted && (
              <div className="absolute inset-0 bg-bg-primary/95 flex flex-col justify-center items-center p-6 text-center animate-fade-in z-10">
                <CheckCircle className="w-12 h-12 text-brand-green mb-3" />
                <h4 className="font-serif text-lg text-brand-green font-medium">Inquiry Cataloged</h4>
                <p className="text-xs text-text-muted mt-2 max-w-sm">
                  Our concierge registry team has received your ticket. A representative will contact you shortly.
                </p>
              </div>
            )}
          </div>

          {/* RIGHT: Office information & FAQs (col-span-5) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Info Cards */}
            <div className="bg-bg-secondary p-5 border border-brand-gold/10 rounded-sm space-y-4">
              <h3 className="font-serif text-base text-brand-green font-medium border-b border-brand-gold/10 pb-2">Editorial Offices</h3>
              
              <div className="space-y-3.5 text-xs text-text-muted">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4.5 h-4.5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-brand-green">London HQ</p>
                    <p className="font-light mt-0.5">38 Bruton Street, Mayfair, London, UK W1J 6QW</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-4.5 h-4.5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-brand-green">Concierge Desk</p>
                    <p className="font-light mt-0.5">+44 (0) 20 7946 0958</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-4.5 h-4.5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-brand-green">Email Inquiries</p>
                    <p className="font-light mt-0.5">concierge@vicora.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Center FAQs */}
            <div className="space-y-4">
              <h3 className="font-serif text-base text-brand-green font-medium">FAQ Highlights</h3>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.q} className="flex items-start space-x-3 text-xs">
                    <HelpCircle className="w-4.5 h-4.5 text-brand-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-brand-green">{faq.q}</p>
                      <p className="text-text-muted leading-relaxed font-light mt-1">{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
