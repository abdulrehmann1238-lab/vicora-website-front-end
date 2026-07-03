'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useStore, CRMLead, Message } from '@/store/useStore';
import { venues } from '@/data/venues';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  LayoutDashboard, Kanban, MessageSquare, Calendar as CalendarIcon, 
  FileText, Settings, UserCheck, Shield, ChevronRight, Play, 
  Send, Sparkles, MessageCircle, DollarSign, Users, Award, 
  TrendingUp, Star, Phone, Mail, ArrowUpRight, ArrowLeft, X
} from 'lucide-react';

// Hydration guard data for Recharts
const monthlyRevenueData = [
  { name: 'Jan', Revenue: 45000 },
  { name: 'Feb', Revenue: 58000 },
  { name: 'Mar', Revenue: 72000 },
  { name: 'Apr', Revenue: 95000 },
  { name: 'May', Revenue: 125000 },
  { name: 'Jun', Revenue: 185000 },
  { name: 'Jul', Revenue: 248500 },
];

export default function WorkspaceDashboard() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'crm' | 'messages' | 'calendar' | 'invoices' | 'admin'>('overview');

  // Zustand Store
  const leads = useStore((state) => state.leads);
  const updateLeadStatus = useStore((state) => state.updateLeadStatus);
  const addLeadActivity = useStore((state) => state.addLeadActivity);
  const messages = useStore((state) => state.messages);
  const addMessage = useStore((state) => state.addMessage);

  // CRM Detail Modal State
  const [selectedLead, setSelectedLead] = useState<CRMLead | null>(null);
  const [newActivityText, setNewActivityText] = useState('');

  // Chat/WhatsApp Input States
  const [chatMessageText, setChatMessageText] = useState('');
  const [activeChatChannel, setActiveChatChannel] = useState<'ai-assistant' | 'whatsapp'>('whatsapp');
  
  // Host availability calendar slots status
  const calendarBookedDays = [5, 12, 13, 15, 19, 20, 26, 27, 28];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter messages by channel
  const activeMessages = useMemo(() => {
    return messages.filter((m) => m.channel === activeChatChannel);
  }, [messages, activeChatChannel]);

  if (!mounted) return null;

  // CRM lead status columns
  const crmColumns: { label: string; status: CRMLead['status'] }[] = [
    { label: 'Inquiries', status: 'inquiry' },
    { label: 'Site Visits', status: 'visit' },
    { label: 'Proposals', status: 'proposal' },
    { label: 'Contracts', status: 'contract' },
    { label: 'Booked', status: 'booked' }
  ];

  // Calculations for Overview metrics
  const totalRevenue = leads
    .filter((l) => l.status === 'booked')
    .reduce((acc, curr) => acc + curr.budget, 0);

  const activeInquiriesCount = leads.filter((l) => l.status === 'inquiry').length;

  const handleAdvanceLead = (leadId: string, currentStatus: CRMLead['status']) => {
    const statusOrder: CRMLead['status'][] = ['inquiry', 'visit', 'proposal', 'contract', 'booked'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    if (currentIndex < statusOrder.length - 1) {
      const nextStatus = statusOrder[currentIndex + 1];
      updateLeadStatus(leadId, nextStatus);
      if (selectedLead && selectedLead.id === leadId) {
        // Sync open modal details
        const updated = leads.find((l) => l.id === leadId);
        if (updated) setSelectedLead({ ...updated, status: nextStatus });
      }
    }
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivityText.trim() || !selectedLead) return;
    addLeadActivity(selectedLead.id, newActivityText);
    
    // Refresh modal info
    const updated = leads.find((l) => l.id === selectedLead.id);
    if (updated) {
      setSelectedLead(updated);
    }
    setNewActivityText('');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessageText.trim()) return;

    // Add user message
    addMessage({
      sender: 'user',
      channel: activeChatChannel,
      text: chatMessageText
    });

    const userQuery = chatMessageText;
    setChatMessageText('');

    // Simulate Agent or AI response after a short delay
    setTimeout(() => {
      let reply = '';
      if (activeChatChannel === 'ai-assistant') {
        if (userQuery.toLowerCase().includes('compare') || userQuery.toLowerCase().includes('versus')) {
          reply = 'Château de Tourreau has a higher capacity (150) and private chapel compared to Aman Kyoto (60) which focuses on outdoor forest ryokans. However, Aman Kyoto has native thermal hot springs.';
        } else if (userQuery.toLowerCase().includes('contract') || userQuery.toLowerCase().includes('legal')) {
          reply = 'Our standard registry contract holds a 50% deposit in escrow, with cancellation insurance options. Would you like me to draft a custom contract clause?';
        } else {
          reply = 'Understood. I have access to structural specs and availability coordinates. How would you like me to structure our event parameters?';
        }
      } else {
        reply = 'Hi Alexander, I have attached the helicopter landing clearances and flight coordinates for Château de Tourreau to your dossier files. Let me know if your pilot requires custom frequencies.';
      }

      addMessage({
        sender: activeChatChannel === 'ai-assistant' ? 'assistant' : 'agent',
        channel: activeChatChannel,
        text: reply
      });
    }, 1200);
  };

  return (
    <div className="pt-20 bg-bg-primary min-h-screen flex">
      
      {/* SIDEBAR NAVIGATION PANEL */}
      <aside className="w-64 bg-bg-secondary border-r border-brand-gold/15 hidden md:flex flex-col justify-between py-6">
        <div className="space-y-8 px-4">
          <div className="px-2">
            <span className="text-[8px] uppercase tracking-widest text-brand-gold font-bold">Workspace Workspace</span>
            <h2 className="font-serif text-base text-brand-green font-medium mt-0.5">VICORA Host</h2>
          </div>

          <nav className="space-y-1.5">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-sm text-xs tracking-wider transition-colors cursor-pointer ${
                activeTab === 'overview' ? 'bg-brand-green text-bg-primary font-bold' : 'text-text-charcoal/80 hover:bg-brand-gold/10'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>
            <button
              onClick={() => setActiveTab('crm')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-sm text-xs tracking-wider transition-colors cursor-pointer ${
                activeTab === 'crm' ? 'bg-brand-green text-bg-primary font-bold' : 'text-text-charcoal/80 hover:bg-brand-gold/10'
              }`}
            >
              <Kanban className="w-4 h-4" />
              <span>CRM Leads Pipeline</span>
            </button>
            <button
              onClick={() => { setActiveTab('messages'); setActiveChatChannel('whatsapp'); }}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-sm text-xs tracking-wider transition-colors cursor-pointer ${
                activeTab === 'messages' && activeChatChannel === 'whatsapp' ? 'bg-brand-green text-bg-primary font-bold' : 'text-text-charcoal/80 hover:bg-brand-gold/10'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Integration</span>
            </button>
            <button
              onClick={() => { setActiveTab('messages'); setActiveChatChannel('ai-assistant'); }}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-sm text-xs tracking-wider transition-colors cursor-pointer ${
                activeTab === 'messages' && activeChatChannel === 'ai-assistant' ? 'bg-brand-green text-bg-primary font-bold' : 'text-text-charcoal/80 hover:bg-brand-gold/10'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Chat Assistant</span>
            </button>
            <button
              onClick={() => setActiveTab('calendar')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-sm text-xs tracking-wider transition-colors cursor-pointer ${
                activeTab === 'calendar' ? 'bg-brand-green text-bg-primary font-bold' : 'text-text-charcoal/80 hover:bg-brand-gold/10'
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              <span>Host Calendar</span>
            </button>
            <button
              onClick={() => setActiveTab('invoices')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-sm text-xs tracking-wider transition-colors cursor-pointer ${
                activeTab === 'invoices' ? 'bg-brand-green text-bg-primary font-bold' : 'text-text-charcoal/80 hover:bg-brand-gold/10'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Escrow Invoices</span>
            </button>
          </nav>
        </div>

        <div className="px-4 border-t border-brand-gold/10 pt-4 space-y-3">
          <button
            onClick={() => setActiveTab('admin')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-sm text-[10px] uppercase font-bold tracking-widest transition-colors cursor-pointer ${
              activeTab === 'admin' ? 'bg-brand-gold text-bg-primary font-bold' : 'text-brand-gold hover:bg-brand-gold/10'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Super Admin</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT VIEWPORT */}
      <main className="flex-grow p-6 lg:p-10 overflow-y-auto max-w-7xl">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            {/* Greetings header */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">PERFORMANCE STATS</span>
                <h1 className="font-serif text-2xl md:text-3xl text-brand-green font-medium mt-0.5">Workspace Overview</h1>
              </div>
              <span className="text-xs text-text-light">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</span>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              
              <div className="bg-bg-primary border border-brand-gold/15 p-5 rounded-sm shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] uppercase tracking-widest text-text-light font-bold">Gross Revenue</span>
                  <DollarSign className="w-4 h-4 text-brand-gold" />
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-serif text-brand-green font-medium">${(totalRevenue + 85000).toLocaleString()}</span>
                  <p className="text-[9px] text-brand-gold mt-1 font-semibold flex items-center">
                    <TrendingUp className="w-3.5 h-3.5 mr-1" />
                    +18.4% vs last month
                  </p>
                </div>
              </div>

              <div className="bg-bg-primary border border-brand-gold/15 p-5 rounded-sm shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] uppercase tracking-widest text-text-light font-bold">Booked Events</span>
                  <Award className="w-4 h-4 text-brand-gold" />
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-serif text-brand-green font-medium">
                    {leads.filter((l) => l.status === 'booked').length} Active
                  </span>
                  <p className="text-[9px] text-text-light mt-1 font-semibold">100% deposit cleared</p>
                </div>
              </div>

              <div className="bg-bg-primary border border-brand-gold/15 p-5 rounded-sm shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] uppercase tracking-widest text-text-light font-bold">Active Inquiries</span>
                  <Users className="w-4 h-4 text-brand-gold" />
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-serif text-brand-green font-medium">{activeInquiriesCount} Leads</span>
                  <p className="text-[9px] text-brand-gold mt-1 font-semibold">Avg. Response Time 4m</p>
                </div>
              </div>

              <div className="bg-bg-primary border border-brand-gold/15 p-5 rounded-sm shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] uppercase tracking-widest text-text-light font-bold">Registry Rating</span>
                  <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-serif text-brand-green font-medium">4.97 Score</span>
                  <p className="text-[9px] text-text-light mt-1 font-semibold">Ranked Top 5% Globally</p>
                </div>
              </div>

            </div>

            {/* Recharts Area Projection */}
            <div className="bg-bg-primary border border-brand-gold/15 p-5 rounded-sm shadow-sm space-y-4">
              <div>
                <h3 className="font-serif text-base text-brand-green font-medium">Monthly Escrow Projections</h3>
                <p className="text-[10px] text-text-light">Escrow deposit revenue tracked dynamically over standard quarters.</p>
              </div>
              <div className="w-full h-[250px] pr-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyRevenueData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#C5A880" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#C5A880" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(197, 168, 128, 0.1)"/>
                    <XAxis dataKey="name" stroke="#6C6C68" fontSize={9} tickLine={false}/>
                    <YAxis stroke="#6C6C68" fontSize={9} tickLine={false}/>
                    <Tooltip contentStyle={{ backgroundColor: '#FAF9F6', borderColor: '#C5A880', fontSize: '10px' }}/>
                    <Area type="monotone" dataKey="Revenue" stroke="#C5A880" strokeWidth={1.5} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Leads Activity log list */}
            <div className="bg-bg-secondary/40 border border-brand-gold/15 p-5 rounded-sm shadow-sm space-y-4">
              <h3 className="font-serif text-base text-brand-green font-medium border-b border-brand-gold/10 pb-2">Recent Workspace Actions</h3>
              <div className="space-y-3.5 max-h-56 overflow-y-auto pr-1">
                {leads.flatMap((lead) => 
                  lead.activities.map((act, idx) => ({
                    client: lead.clientName,
                    venue: lead.venueName,
                    time: act.time,
                    text: act.text,
                    key: `${lead.id}-${idx}`
                  }))
                ).slice(0, 5).map((action) => (
                  <div key={action.key} className="flex justify-between items-start text-xs border-b border-brand-gold/5 pb-2.5">
                    <div>
                      <span className="font-bold text-brand-green">{action.client}</span>
                      <span className="text-text-muted"> ({action.venue}): </span>
                      <span className="text-text-charcoal font-light">{action.text}</span>
                    </div>
                    <span className="text-[10px] text-text-light font-mono whitespace-nowrap">{action.time}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* CRM KANBAN TAB */}
        {activeTab === 'crm' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">SALES WORKFLOW</span>
                <h1 className="font-serif text-2xl md:text-3xl text-brand-green font-medium mt-0.5">Leads Kanban Workspace</h1>
              </div>
              <span className="text-xs text-text-light font-medium uppercase tracking-wider">{leads.length} Leads Registered</span>
            </div>

            {/* Kanban Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 overflow-x-auto min-h-[500px]">
              {crmColumns.map((col) => {
                const colLeads = leads.filter((lead) => lead.status === col.status);
                
                return (
                  <div key={col.status} className="bg-bg-secondary p-3.5 rounded-sm border border-brand-gold/10 flex flex-col space-y-3 min-w-[200px]">
                    <div className="flex justify-between items-center pb-2 border-b border-brand-gold/15">
                      <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest">{col.label}</span>
                      <span className="bg-brand-green text-bg-primary text-[8px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                        {colLeads.length}
                      </span>
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto max-h-[450px]">
                      {colLeads.map((lead) => (
                        <div
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className="bg-bg-primary border border-brand-gold/10 p-3 rounded-sm shadow-sm hover:border-brand-gold/30 cursor-pointer space-y-2.5 transition-all hover:translate-y-[-2px]"
                        >
                          <div>
                            <span className="text-[8px] font-mono text-brand-gold uppercase tracking-wider block">VIC-{lead.id.slice(0, 5)}</span>
                            <h4 className="text-xs font-bold text-text-charcoal mt-0.5 truncate">{lead.clientName}</h4>
                            <p className="text-[10px] text-brand-green font-medium truncate mt-0.5">{lead.venueName}</p>
                          </div>
                          
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-text-light font-mono">{lead.date}</span>
                            <span className="font-bold text-brand-green">${lead.budget.toLocaleString()}</span>
                          </div>

                          {col.status !== 'booked' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAdvanceLead(lead.id, lead.status);
                              }}
                              className="w-full bg-bg-secondary hover:bg-brand-gold/15 text-[8px] uppercase tracking-widest font-semibold py-1.5 border border-brand-gold/10 rounded-sm text-center transition-colors block text-brand-green"
                            >
                              Advance Stage
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CRM Lead details dialog modal popup */}
            {selectedLead && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-text-charcoal/40 backdrop-blur-sm animate-fade-in">
                <div className="bg-bg-primary border border-brand-gold/25 w-full max-w-2xl rounded-sm p-6 shadow-2xl relative overflow-hidden">
                  <button
                    onClick={() => setSelectedLead(null)}
                    className="absolute top-4 right-4 p-1 hover:bg-bg-secondary rounded-full text-text-light hover:text-brand-green transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="space-y-6">
                    {/* Header */}
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">Lead Details — {selectedLead.status.toUpperCase()}</span>
                      <h3 className="font-serif text-2xl text-brand-green font-medium mt-0.5">{selectedLead.clientName}</h3>
                      <p className="text-[11px] text-text-light font-mono truncate">{selectedLead.clientEmail} • {selectedLead.phone}</p>
                    </div>

                    {/* Columns grid parameters */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-3 bg-bg-secondary rounded-sm text-xs">
                      <div>
                        <span className="text-[8.5px] uppercase tracking-wider text-text-light block font-bold">Venue Registry</span>
                        <span className="font-semibold text-brand-green block mt-0.5 truncate">{selectedLead.venueName}</span>
                      </div>
                      <div>
                        <span className="text-[8.5px] uppercase tracking-wider text-text-light block font-bold">Event Date</span>
                        <span className="font-semibold text-brand-green block mt-0.5">{selectedLead.date}</span>
                      </div>
                      <div>
                        <span className="text-[8.5px] uppercase tracking-wider text-text-light block font-bold">Guests Count</span>
                        <span className="font-semibold text-brand-green block mt-0.5">{selectedLead.guests} heads</span>
                      </div>
                      <div>
                        <span className="text-[8.5px] uppercase tracking-wider text-text-light block font-bold">Est. Budget</span>
                        <span className="font-bold text-brand-gold block mt-0.5">${selectedLead.budget.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Client request notes */}
                    <div className="space-y-1.5 text-xs">
                      <h4 className="font-semibold text-brand-green uppercase tracking-wider">Client Narrative</h4>
                      <p className="text-text-muted leading-relaxed font-light p-3 bg-bg-secondary/40 border border-brand-gold/5 rounded-sm">
                        {selectedLead.notes}
                      </p>
                    </div>

                    {/* Activity Timeline & Add Activities */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-brand-gold/15">
                      
                      {/* Timeline */}
                      <div className="space-y-3">
                        <h4 className="font-semibold text-brand-green uppercase tracking-wider text-xs">Activity Timeline</h4>
                        <div className="space-y-3 max-h-40 overflow-y-auto pr-1">
                          {selectedLead.activities.map((act, index) => (
                            <div key={index} className="flex justify-between items-start text-xs border-b border-brand-gold/5 pb-2">
                              <span className="text-text-charcoal font-light">{act.text}</span>
                              <span className="text-[9px] text-text-light font-mono">{act.time}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Log Action form */}
                      <form onSubmit={handleAddActivity} className="space-y-3">
                        <h4 className="font-semibold text-brand-green uppercase tracking-wider text-xs">Log Action</h4>
                        <textarea
                          placeholder="e.g. Completed initial phone call, scheduled layout check..."
                          rows={2}
                          required
                          value={newActivityText}
                          onChange={(e) => setNewActivityText(e.target.value)}
                          className="w-full bg-bg-secondary border border-brand-gold/10 px-3 py-2 text-xs text-text-charcoal rounded-sm focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="w-full bg-brand-green text-bg-primary hover:bg-brand-olive text-[10px] uppercase tracking-widest font-semibold py-2 rounded-sm transition-colors cursor-pointer"
                        >
                          Log Workspace Action
                        </button>
                      </form>

                    </div>

                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MESSAGES / CHAT TAB */}
        {activeTab === 'messages' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">
                  {activeChatChannel === 'whatsapp' ? 'EXTERNAL CUSTOMER CRM' : 'INTERNAL AI COPILOT'}
                </span>
                <h1 className="font-serif text-2xl md:text-3xl text-brand-green font-medium mt-0.5">
                  {activeChatChannel === 'whatsapp' ? 'WhatsApp Integration' : 'AI Assistant Concierge'}
                </h1>
              </div>
              
              {/* Channel Selector */}
              <div className="flex space-x-2 border border-brand-gold/15 bg-bg-secondary p-1 rounded-sm text-xs">
                <button
                  onClick={() => setActiveChatChannel('whatsapp')}
                  className={`px-3 py-1.5 rounded-sm transition-all cursor-pointer flex items-center space-x-2 ${
                    activeChatChannel === 'whatsapp' ? 'bg-brand-green text-bg-primary font-bold shadow-sm' : 'text-text-charcoal/80'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp client chat</span>
                </button>
                <button
                  onClick={() => setActiveChatChannel('ai-assistant')}
                  className={`px-3 py-1.5 rounded-sm transition-all cursor-pointer flex items-center space-x-2 ${
                    activeChatChannel === 'ai-assistant' ? 'bg-brand-green text-bg-primary font-bold shadow-sm' : 'text-text-charcoal/80'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>AI Copilots</span>
                </button>
              </div>
            </div>

            {/* Chat Area Box */}
            <div className="bg-bg-primary border border-brand-gold/25 rounded-sm shadow-xl h-[500px] flex flex-col justify-between overflow-hidden relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-gold" />
              
              {/* Active channel profile header */}
              <div className="bg-bg-secondary border-b border-brand-gold/10 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-brand-green/5 border border-brand-gold/20 flex items-center justify-center font-bold text-brand-green">
                    {activeChatChannel === 'whatsapp' ? <MessageCircle className="w-5 h-5 text-brand-green" /> : <Sparkles className="w-5 h-5 text-brand-gold" />}
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-semibold text-brand-green">
                      {activeChatChannel === 'whatsapp' ? 'WhatsApp — Alexander Mercer' : 'VICORA Copilot Agent'}
                    </h3>
                    <span className="text-[10px] text-text-light font-mono flex items-center">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse" />
                      Active Secure Connection
                    </span>
                  </div>
                </div>
                <span className="text-[10px] text-text-light font-mono">channel: {activeChatChannel}</span>
              </div>

              {/* Chat View Scrollable messages */}
              <div className="flex-grow p-6 overflow-y-auto space-y-4 bg-bg-secondary/15 flex flex-col">
                {activeMessages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col max-w-[70%] space-y-1.5 ${isUser ? 'self-end items-end' : 'self-start items-start'}`}
                    >
                      <span className="text-[8px] uppercase tracking-widest text-text-light font-bold">
                        {msg.sender === 'user' ? 'You' : msg.sender === 'assistant' ? 'AI Assistant' : 'Registry Agent'}
                      </span>
                      <div
                        className={`p-3.5 rounded-sm text-xs leading-relaxed ${
                          isUser
                            ? 'bg-brand-green text-bg-primary shadow-md'
                            : 'bg-bg-primary text-text-charcoal border border-brand-gold/15'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[8.5px] text-text-light font-mono">{msg.timestamp}</span>
                    </div>
                  );
                })}
              </div>

              {/* Message inputs box footer */}
              <form onSubmit={handleSendMessage} className="bg-bg-primary border-t border-brand-gold/15 p-4 flex gap-4 items-center">
                <input
                  type="text"
                  placeholder={
                    activeChatChannel === 'whatsapp'
                      ? 'Type WhatsApp reply...'
                      : 'Ask VICORA AI: Compare Chateau vs Aman, draft contract parameters...'
                  }
                  value={chatMessageText}
                  onChange={(e) => setChatMessageText(e.target.value)}
                  className="flex-grow bg-bg-secondary border border-brand-gold/10 px-4 py-3 text-xs text-text-charcoal rounded-sm focus:outline-none w-full"
                  required
                />
                <button
                  type="submit"
                  className="bg-brand-green text-bg-primary hover:bg-brand-olive p-3 rounded-sm transition-colors cursor-pointer flex-shrink-0"
                  aria-label="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          </div>
        )}

        {/* CALENDAR TAB */}
        {activeTab === 'calendar' && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">HOSTING STATUS</span>
              <h1 className="font-serif text-2xl md:text-3xl text-brand-green font-medium mt-0.5">Availability Calendar</h1>
            </div>

            <div className="bg-bg-primary border border-brand-gold/15 p-6 rounded-sm shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Calendar grid (col-span-8) */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-brand-gold/10">
                  <h3 className="font-serif text-base text-brand-green font-medium">September 2026</h3>
                  <span className="text-xs text-text-light font-mono">9 days booked / 21 days free</span>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center text-[10px] uppercase font-bold text-text-light tracking-wider mb-2">
                  <span>Sun</span>
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                </div>

                <div className="grid grid-cols-7 gap-2 aspect-[16/10]">
                  {/* September 2026 start offset is 2 */}
                  {Array.from({ length: 2 }).map((_, i) => (
                    <div key={`offset-${i}`} className="bg-bg-secondary/10 rounded-sm" />
                  ))}

                  {Array.from({ length: 30 }).map((_, i) => {
                    const day = i + 1;
                    const isBooked = calendarBookedDays.includes(day);
                    
                    return (
                      <div
                        key={`day-${day}`}
                        className={`border border-brand-gold/5 p-2 rounded-sm flex flex-col justify-between aspect-square transition-all ${
                          isBooked 
                            ? 'bg-brand-gold/5 border-l-2 border-brand-gold text-brand-green font-semibold' 
                            : 'bg-bg-secondary/20 hover:bg-bg-secondary text-text-charcoal'
                        }`}
                      >
                        <span className="text-xs font-mono">{day}</span>
                        {isBooked && (
                          <span className="text-[7.5px] uppercase font-mono tracking-tighter text-brand-gold block truncate">
                            {day === 15 ? 'Julianne Moore' : 'Secured Booking'}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sidebar scheduling details (col-span-4) */}
              <div className="lg:col-span-4 bg-bg-secondary p-5 rounded-sm border border-brand-gold/10 space-y-5">
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-brand-gold font-bold">SCHEDULE LOGS</span>
                  <h4 className="font-serif text-sm text-brand-green font-medium">Site Visits & Events</h4>
                </div>

                <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1 text-xs">
                  
                  <div className="bg-bg-primary border border-brand-gold/5 p-3 rounded-sm border-l-2 border-brand-gold space-y-1">
                    <span className="text-[8px] font-mono text-brand-gold uppercase font-bold">September 12, 2026</span>
                    <h5 className="font-semibold text-brand-green">Alexander Mercer Wedding</h5>
                    <p className="text-[10px] text-text-light">Château de Tourreau • 120 guests</p>
                  </div>

                  <div className="bg-bg-primary border border-brand-gold/5 p-3 rounded-sm border-l-2 border-brand-gold space-y-1">
                    <span className="text-[8px] font-mono text-brand-gold uppercase font-bold">September 15, 2026</span>
                    <h5 className="font-semibold text-brand-green">Julianne Moore Gala</h5>
                    <p className="text-[10px] text-text-light">Villa d’Este • 50 guests</p>
                  </div>

                  <div className="bg-bg-primary border border-brand-gold/5 p-3 rounded-sm border-l-2 border-brand-gold space-y-1 opacity-70">
                    <span className="text-[8px] font-mono text-brand-gold uppercase font-bold">September 20, 2026</span>
                    <h5 className="font-semibold text-brand-green">Corporate Summit Buyout</h5>
                    <p className="text-[10px] text-text-light">Amangiri Canyon • 75 guests</p>
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

        {/* INVOICES TAB */}
        {activeTab === 'invoices' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">ESCROW INVOICING</span>
                <h1 className="font-serif text-2xl md:text-3xl text-brand-green font-medium mt-0.5">Billing Statements</h1>
              </div>
            </div>

            <div className="bg-bg-primary border border-brand-gold/15 rounded-sm shadow-md overflow-hidden">
              <table className="w-full text-left text-xs divide-y divide-brand-gold/10">
                <thead className="bg-bg-secondary/60 text-[9px] uppercase tracking-widest text-text-light font-bold">
                  <tr>
                    <th className="p-4">Invoice ID</th>
                    <th className="p-4">Client</th>
                    <th className="p-4">Venue</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Amount Due</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gold/10 font-light text-text-charcoal">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-bg-secondary/20 transition-colors">
                      <td className="p-4 font-mono text-brand-gold font-semibold uppercase">VIC-{lead.id.slice(5, 10).toUpperCase() || 'E2A01'}</td>
                      <td className="p-4 font-semibold">{lead.clientName}</td>
                      <td className="p-4 text-brand-green font-medium">{lead.venueName}</td>
                      <td className="p-4 font-mono">{lead.date}</td>
                      <td className="p-4 font-bold">${(lead.budget / 2).toLocaleString()} USD</td>
                      <td className="p-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-sm text-[8px] font-bold uppercase tracking-wider ${
                          lead.status === 'booked' 
                            ? 'bg-green-100 text-green-800 border border-green-200' 
                            : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                        }`}>
                          {lead.status === 'booked' ? 'Paid (Escrow)' : 'Deposit Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ADMIN TAB */}
        {activeTab === 'admin' && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <span className="text-[9px] uppercase tracking-widest text-red-500 font-bold block">RESTRICTED SUPER-ADMIN PANEL</span>
              <h1 className="font-serif text-2xl md:text-3xl text-brand-green font-medium mt-0.5">VICORA Operations Registry</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Approvals */}
              <div className="bg-bg-primary border border-brand-gold/15 p-5 rounded-sm shadow-sm space-y-4">
                <h3 className="font-serif text-base text-brand-green font-medium border-b border-brand-gold/10 pb-2">Pending Venue Approvals</h3>
                <div className="space-y-3.5">
                  <div className="flex justify-between items-center text-xs p-3 bg-bg-secondary rounded-sm">
                    <div>
                      <h4 className="font-bold text-brand-green">Château de Chenonceau</h4>
                      <p className="text-[9px] text-text-light">Loire Valley, France • Requested by Host Count de Valois</p>
                    </div>
                    <button className="bg-brand-green text-bg-primary text-[8px] uppercase tracking-widest font-semibold px-4 py-2 rounded-sm hover:bg-brand-olive transition-colors">
                      Audit Registry
                    </button>
                  </div>
                  <div className="flex justify-between items-center text-xs p-3 bg-bg-secondary rounded-sm opacity-60">
                    <div>
                      <h4 className="font-bold text-brand-green">Amalfi Cliffside Pavilion</h4>
                      <p className="text-[9px] text-text-light">Positano, Italy • Requested by Amalfi Host Collective</p>
                    </div>
                    <span className="text-[8px] text-brand-gold font-bold uppercase tracking-widest">Awaiting Escrow verification</span>
                  </div>
                </div>
              </div>

              {/* Supabase migration keys */}
              <div className="bg-bg-primary border border-brand-gold/15 p-5 rounded-sm shadow-sm space-y-4">
                <h3 className="font-serif text-base text-brand-green font-medium border-b border-brand-gold/10 pb-2">Supabase Architecture Integration</h3>
                <p className="text-[11px] text-text-muted leading-relaxed font-light">
                  VICORA database is structured in mocked JSON datasets. Run migration configurations to sync states instantly with Supabase postgres schemas.
                </p>
                <div className="bg-bg-secondary p-3.5 rounded-sm border border-brand-gold/10">
                  <code className="text-[9.5px] text-brand-gold font-mono block overflow-x-auto whitespace-pre">
                    {`-- SQL Registry Schema Migration
CREATE TABLE venues (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  price NUMERIC NOT NULL,
  capacity INTEGER NOT NULL
);`}
                  </code>
                </div>
                <button
                  onClick={() => alert('Supabase schema copied to clipboard.')}
                  className="w-full bg-brand-green text-bg-primary text-[9px] uppercase tracking-widest font-semibold py-2.5 rounded-sm hover:bg-brand-olive transition-colors"
                >
                  Copy Supabase Schema SQL
                </button>
              </div>

            </div>
          </div>
        )}

      </main>

    </div>
  );
}
