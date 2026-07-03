import { create } from 'zustand';

export interface LeadActivity {
  time: string;
  text: string;
}

export interface CRMLead {
  id: string;
  venueId: string;
  venueName: string;
  clientName: string;
  clientEmail: string;
  phone: string;
  date: string;
  guests: number;
  budget: number;
  status: 'inquiry' | 'visit' | 'proposal' | 'contract' | 'booked';
  notes: string;
  activities: LeadActivity[];
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant' | 'client' | 'agent';
  channel: 'ai-assistant' | 'whatsapp';
  text: string;
  timestamp: string;
}

export interface BookingDetails {
  venueId: string;
  date: string;
  guests: number;
  catering: boolean;
  floral: boolean;
  cinematography: boolean;
  totalPrice: number;
}

interface AppState {
  favorites: string[];
  toggleFavorite: (venueId: string) => void;
  
  leads: CRMLead[];
  addLead: (lead: Omit<CRMLead, 'id' | 'activities'>) => void;
  updateLeadStatus: (leadId: string, status: CRMLead['status']) => void;
  addLeadActivity: (leadId: string, activityText: string) => void;
  
  messages: Message[];
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  
  bookingDetails: BookingDetails | null;
  setBookingDetails: (details: BookingDetails | null) => void;
}

const initialLeads: CRMLead[] = [
  {
    id: 'lead-1',
    venueId: 'chateau-de-tourreau',
    venueName: 'Château de Tourreau',
    clientName: 'Alexander Mercer',
    clientEmail: 'alexander@mercerholdings.com',
    phone: '+44 7700 900077',
    date: '2026-09-12',
    guests: 120,
    budget: 45000,
    status: 'inquiry',
    notes: 'Requested helicopter transfer options from Nice Airport and wine tasting for the wedding rehearsal.',
    activities: [
      { time: '10:14 AM', text: 'Inquiry received via VICORA marketplace' },
      { time: '11:30 AM', text: 'Automated brochure sent' }
    ]
  },
  {
    id: 'lead-2',
    venueId: 'villa-d-este-como',
    venueName: 'Villa d’Este',
    clientName: 'Charlotte Sterling',
    clientEmail: 'c.sterling@sterlingmedia.co',
    phone: '+1 (555) 019-2834',
    date: '2026-08-20',
    guests: 180,
    budget: 95000,
    status: 'visit',
    notes: 'Site visit scheduled for July 15. Client arriving via private charter boat. Interested in booking the grand ballroom.',
    activities: [
      { time: 'Yesterday', text: 'Site visit confirmed by Villa d’Este Host' },
      { time: '3 days ago', text: 'Virtual presentation completed' }
    ]
  },
  {
    id: 'lead-3',
    venueId: 'amangiri-sandstone',
    venueName: 'Amangiri Sandstone Estate',
    clientName: 'Dr. Evelyn Vance',
    clientEmail: 'evelyn.vance@neurodynamics.io',
    phone: '+1 (555) 234-5678',
    date: '2026-11-05',
    guests: 75,
    budget: 68000,
    status: 'proposal',
    notes: 'Executive corporate retreat proposal delivered. Awaiting CFO sign-off on exclusive resort buyout options.',
    activities: [
      { time: '2 days ago', text: 'Revised proposal with custom charter package sent' },
      { time: '5 days ago', text: 'Initial site visit completed' }
    ]
  },
  {
    id: 'lead-4',
    venueId: 'aman-kyoto-oasis',
    venueName: 'Aman Kyoto Forest',
    clientName: 'Hana Kobayashi',
    clientEmail: 'hana.kobayashi@zenith-art.jp',
    phone: '+81 90-1234-5678',
    date: '2026-10-18',
    guests: 40,
    budget: 38000,
    status: 'contract',
    notes: 'Contract drafted for intimate art gallery debut banquet. Under legal review by the client.',
    activities: [
      { time: '4 days ago', text: 'Contract generated and sent via DocuSign' },
      { time: '1 week ago', text: 'Pricing and dates approved' }
    ]
  },
  {
    id: 'lead-5',
    venueId: 'glass-canopy-hudson',
    venueName: 'The Glass House Canopy',
    clientName: 'Oliver Sinclair',
    clientEmail: 'oliver@sinclair-studios.com',
    phone: '+1 (555) 876-5432',
    date: '2026-07-28',
    guests: 90,
    budget: 28000,
    status: 'booked',
    notes: 'Creative summit booking finalized. Catering and cinematography vendors locked in.',
    activities: [
      { time: '2 weeks ago', text: 'Deposit payment received ($15,000)' },
      { time: '3 weeks ago', text: 'Contract executed by both parties' }
    ]
  }
];

const initialMessages: Message[] = [
  {
    id: 'msg-1',
    sender: 'assistant',
    channel: 'ai-assistant',
    text: 'Welcome to VICORA. I am your concierge. How can I assist you in discovering or securing our exclusive venues today?',
    timestamp: '22:30'
  },
  {
    id: 'msg-2',
    sender: 'client',
    channel: 'whatsapp',
    text: 'Hello, this is Alexander Mercer. We inquired about Château de Tourreau. Is it possible to arrange a helicopter arrival for our guests?',
    timestamp: '10:14 AM'
  },
  {
    id: 'msg-3',
    sender: 'agent',
    channel: 'whatsapp',
    text: 'Hi Alexander, absolutely. Château de Tourreau features a certified private helipad. I will attach our helipad specifications and coordinates to your lead profile in the dashboard.',
    timestamp: '10:18 AM'
  }
];

export const useStore = create<AppState>((set) => ({
  favorites: [],
  toggleFavorite: (venueId) =>
    set((state) => ({
      favorites: state.favorites.includes(venueId)
        ? state.favorites.filter((id) => id !== venueId)
        : [...state.favorites, venueId],
    })),
    
  leads: initialLeads,
  addLead: (lead) =>
    set((state) => {
      const newLead: CRMLead = {
        ...lead,
        id: `lead-${Date.now()}`,
        activities: [
          { time: 'Just now', text: 'Lead created via booking checkout simulation' }
        ]
      };
      return { leads: [newLead, ...state.leads] };
    }),
  updateLeadStatus: (leadId, status) =>
    set((state) => ({
      leads: state.leads.map((lead) => {
        if (lead.id === leadId) {
          const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          return {
            ...lead,
            status,
            activities: [
              { time: timestamp, text: `Stage updated to ${status.charAt(0).toUpperCase() + status.slice(1)}` },
              ...lead.activities
            ]
          };
        }
        return lead;
      })
    })),
  addLeadActivity: (leadId, activityText) =>
    set((state) => ({
      leads: state.leads.map((lead) => {
        if (lead.id === leadId) {
          const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          return {
            ...lead,
            activities: [{ time: timestamp, text: activityText }, ...lead.activities]
          };
        }
        return lead;
      })
    })),
    
  messages: initialMessages,
  addMessage: (msg) =>
    set((state) => {
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const newMsg: Message = {
        ...msg,
        id: `msg-${Date.now()}`,
        timestamp
      };
      return { messages: [...state.messages, newMsg] };
    }),
    
  bookingDetails: null,
  setBookingDetails: (details) => set({ bookingDetails: details }),
}));
