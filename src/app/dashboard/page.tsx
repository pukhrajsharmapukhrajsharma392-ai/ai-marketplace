'use client';

import { useState, useEffect } from 'react';
import { dbMock } from '@/lib/db-mock';
import { Order, SupportTicket, Subscription } from '@/types';
import { Shield, BookOpen, Download, CreditCard, HelpCircle, User, LogOut, Check, ArrowRight, MessageSquare, Send, Calendar, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState<'downloads' | 'subscriptions' | 'support' | 'profile'>('downloads');
  const [orders, setOrders] = useState<Order[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [activePlan, setActivePlan] = useState('starter');
  
  // New ticket state
  const [newSubject, setNewSubject] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [newMessage, setNewMessage] = useState('');
  const [ticketSuccess, setTicketSuccess] = useState(false);

  // Ticket chat state
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [chatReplyText, setChatReplyText] = useState('');

  // Alerts
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  useEffect(() => {
    setOrders(dbMock.getOrders());
    setTickets(dbMock.getSupportTickets());
    setActivePlan(dbMock.getSubscriptionPlan());

    // Listen for url alerts
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('payment_success') === 'true') {
        setAlertMsg('Payment successful! Your order has been registered, and files are available below.');
        // Clear param
        window.history.replaceState({}, document.title, window.location.pathname);
      }
      if (urlParams.get('plan_update')) {
        setAlertMsg(`Subscription updated successfully to the ${urlParams.get('plan_update')} tier.`);
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }, [activeTab]);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim() || !newMessage.trim()) return;

    dbMock.addTicket(newSubject, newPriority, newMessage);
    setTickets(dbMock.getSupportTickets());
    
    setNewSubject('');
    setNewMessage('');
    setTicketSuccess(true);
    setTimeout(() => setTicketSuccess(false), 4000);
  };

  const handleSendChatReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketId || !chatReplyText.trim()) return;

    dbMock.replyToTicket(selectedTicketId, chatReplyText, 'user');
    setChatReplyText('');
    
    // Refresh tickets list
    setTickets(dbMock.getSupportTickets());

    // Wait 3.5 seconds to mock agent reply reload
    setTimeout(() => {
      setTickets(dbMock.getSupportTickets());
    }, 3500);
  };

  const activeTicket = tickets.find(t => t.id === selectedTicketId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow">
      
      {/* Alert Bar */}
      {alertMsg && (
        <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-4 mb-8 flex items-center gap-3 text-xs sm:text-sm text-emerald-400 animate-fadeIn">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{alertMsg}</span>
          <button onClick={() => setAlertMsg(null)} className="ml-auto text-xs opacity-60 hover:opacity-100">Dismiss</button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-brand-darkgray/30">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Client Panel</span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">User Dashboard</h1>
        </div>
        <div className="flex items-center gap-3 bg-brand-darkgray/40 border border-white/5 px-4 py-2.5 rounded-xl text-xs text-brand-gray">
          <User className="w-4 h-4 text-brand-accent" />
          <span>hello@company.com</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Navigation */}
        <div className="lg:col-span-3 space-y-2">
          <button
            onClick={() => { setActiveTab('downloads'); setSelectedTicketId(null); }}
            className={`w-full text-left text-xs font-bold uppercase tracking-wider py-3.5 px-4 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === 'downloads'
                ? 'bg-brand-primary/10 border-brand-primary text-white'
                : 'bg-brand-card/30 border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/40'
            }`}
          >
            <Download className="w-4 h-4" /> Purchased Items
          </button>
          
          <button
            onClick={() => { setActiveTab('subscriptions'); setSelectedTicketId(null); }}
            className={`w-full text-left text-xs font-bold uppercase tracking-wider py-3.5 px-4 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === 'subscriptions'
                ? 'bg-brand-primary/10 border-brand-primary text-white'
                : 'bg-brand-card/30 border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/40'
            }`}
          >
            <CreditCard className="w-4 h-4" /> Subscriptions
          </button>
          
          <button
            onClick={() => { setActiveTab('support'); setSelectedTicketId(null); }}
            className={`w-full text-left text-xs font-bold uppercase tracking-wider py-3.5 px-4 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === 'support'
                ? 'bg-brand-primary/10 border-brand-primary text-white'
                : 'bg-brand-card/30 border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/40'
            }`}
          >
            <HelpCircle className="w-4 h-4" /> Support Tickets
          </button>
          
          <button
            onClick={() => { setActiveTab('profile'); setSelectedTicketId(null); }}
            className={`w-full text-left text-xs font-bold uppercase tracking-wider py-3.5 px-4 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === 'profile'
                ? 'bg-brand-primary/10 border-brand-primary text-white'
                : 'bg-brand-card/30 border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/40'
            }`}
          >
            <User className="w-4 h-4" /> Profile settings
          </button>
        </div>

        {/* Content Panel Area */}
        <div className="lg:col-span-9">
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 min-h-[400px]">
            
            {/* 1. Purchased / Orders Tab */}
            {activeTab === 'downloads' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white mb-4">Purchased Blueprints & Licenses</h3>
                
                {orders.length === 0 ? (
                  <div className="text-center py-12 text-brand-gray space-y-4">
                    <p className="text-xs">You have not purchased any automation blueprints yet.</p>
                    <Link
                      href="/marketplace"
                      className="inline-flex items-center gap-1 text-xs text-brand-accent hover:underline font-bold"
                    >
                      Visit Marketplace <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((ord) => (
                      <div key={ord.id} className="bg-brand-bg/50 border border-brand-darkgray rounded-xl p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div>
                          <span className="text-[9px] font-mono text-brand-gray/60 uppercase tracking-widest block">Order ID: {ord.id}</span>
                          <h4 className="font-bold text-white text-sm mt-1">{ord.productTitle || 'AI Sales Closer Agent'}</h4>
                          <span className="text-xs text-brand-gray block mt-0.5">Purchased on: {new Date(ord.createdAt).toLocaleDateString()}</span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              alert('Downloading zip bundle: yuva-tech-automation.zip');
                            }}
                            className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold py-2.5 px-4 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" /> Download Blueprint (.zip)
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. Subscriptions Tab */}
            {activeTab === 'subscriptions' && (
              <div className="space-y-8">
                <h3 className="text-lg font-bold text-white">License Subscriptions</h3>
                
                {/* Active Plan Card */}
                <div className="bg-gradient-to-r from-brand-primary/10 to-brand-secondary/5 border border-brand-primary/30 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between sm:items-center gap-6">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-brand-accent tracking-widest block">Active License Plan</span>
                    <h4 className="text-2xl font-black text-white capitalize mt-1">{activePlan} plan</h4>
                    <p className="text-xs text-brand-gray mt-1 leading-relaxed max-w-sm">
                      {activePlan === 'starter' 
                        ? 'Ideal for basic spreadsheet and WhatsApp auto-replies.'
                        : activePlan === 'growth'
                        ? 'Qualifies leads, schedules phone calling systems and syncs pipelines.'
                        : 'Unlock agency branding and visual node builders.'}
                    </p>
                  </div>
                  
                  <Link
                    href="/pricing"
                    className="bg-white hover:bg-slate-100 text-brand-bg text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-xl transition-all inline-flex items-center gap-1.5 shrink-0 shadow-lg shadow-white/5"
                  >
                    Change Tier Plan <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Renewal details */}
                <div className="border border-brand-darkgray/60 rounded-xl p-5 text-xs text-brand-gray space-y-2 leading-relaxed">
                  <div className="flex justify-between border-b border-brand-darkgray/30 pb-2">
                    <span>Renewal Date</span>
                    <span className="text-white font-semibold">July 11, 2026</span>
                  </div>
                  <div className="flex justify-between border-b border-brand-darkgray/30 pb-2">
                    <span>Billing Cycle</span>
                    <span className="text-white font-semibold capitalize">Monthly</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Status</span>
                    <span className="text-brand-accent font-bold">Authorized (Stripe)</span>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Support Tickets Tab */}
            {activeTab === 'support' && (
              <div className="space-y-6">
                {!selectedTicketId ? (
                  <>
                    <div className="flex justify-between items-center pb-4 border-b border-brand-darkgray/40">
                      <h3 className="text-lg font-bold text-white">Support Tickets Helpdesk</h3>
                      <button
                        onClick={() => {
                          setSelectedTicketId('new');
                        }}
                        className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
                      >
                        Create New Ticket
                      </button>
                    </div>

                    <div className="space-y-3">
                      {tickets.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setSelectedTicketId(t.id)}
                          className="w-full text-left bg-brand-bg/50 hover:bg-brand-darkgray/30 border border-brand-darkgray rounded-xl p-4 flex items-center justify-between gap-4 transition-colors cursor-pointer group"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white text-xs sm:text-sm group-hover:text-brand-primary transition-colors">{t.subject}</span>
                              <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                                t.status === 'open' 
                                  ? 'bg-amber-950/40 text-amber-400 border-amber-500/20'
                                  : 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20'
                              }`}>
                                {t.status}
                              </span>
                            </div>
                            <span className="text-[10px] text-brand-gray/60 mt-1 block">Created on: {new Date(t.createdAt).toLocaleDateString()}</span>
                          </div>
                          
                          <ArrowRight className="w-4 h-4 text-brand-gray group-hover:translate-x-1 transition-transform" />
                        </button>
                      ))}
                    </div>
                  </>
                ) : selectedTicketId === 'new' ? (
                  /* New Ticket Form */
                  <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-brand-darkgray/40 pb-4">
                      <h3 className="text-lg font-bold text-white">Open Support Ticket</h3>
                      <button onClick={() => setSelectedTicketId(null)} className="text-xs text-brand-gray hover:text-white">Cancel</button>
                    </div>

                    <form onSubmit={handleCreateTicket} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Subject</label>
                        <input
                          type="text"
                          required
                          value={newSubject}
                          onChange={(e) => setNewSubject(e.target.value)}
                          placeholder="Configuration help..."
                          className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2.5 px-3 text-xs text-white"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Priority</label>
                        <select
                          value={newPriority}
                          onChange={(e) => setNewPriority(e.target.value as any)}
                          className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2.5 px-3 text-xs text-white"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Describe your issue</label>
                        <textarea
                          required
                          rows={4}
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Provide details on the issue..."
                          className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2.5 px-3 text-xs text-white"
                        />
                      </div>

                      <div className="flex justify-between items-center">
                        {ticketSuccess ? (
                          <p className="text-xs text-brand-accent animate-fadeIn">Ticket created successfully!</p>
                        ) : (
                          <div />
                        )}
                        <button
                          type="submit"
                          className="bg-brand-primary text-white text-xs font-bold uppercase py-2.5 px-5 rounded-lg cursor-pointer"
                        >
                          Submit Ticket
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  /* Chat Box inside Ticket */
                  <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-brand-darkgray/40 pb-4">
                      <div>
                        <h4 className="font-bold text-white text-sm">{activeTicket?.subject}</h4>
                        <span className="text-[9px] text-brand-gray">Status: {activeTicket?.status}</span>
                      </div>
                      <button onClick={() => setSelectedTicketId(null)} className="text-xs text-brand-gray hover:text-white">Back to List</button>
                    </div>

                    {/* Messages thread */}
                    <div className="bg-brand-bg/50 border border-brand-darkgray rounded-2xl p-4 h-[250px] overflow-y-auto space-y-3">
                      {activeTicket?.messages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`max-w-[80%] rounded-xl p-3 text-xs leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-brand-primary/10 border border-brand-primary/25 ml-auto text-white'
                              : 'bg-brand-darkgray border border-white/5 mr-auto text-brand-gray'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <span className="text-[8px] text-brand-gray/40 block mt-1 text-right">
                            {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Chat reply form */}
                    <form onSubmit={handleSendChatReply} className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={chatReplyText}
                        onChange={(e) => setChatReplyText(e.target.value)}
                        placeholder="Type your message reply..."
                        className="flex-grow bg-brand-bg border border-brand-darkgray rounded-xl px-4 py-2.5 text-xs text-white placeholder-brand-gray/50 focus:outline-none focus:border-brand-primary"
                      />
                      <button
                        type="submit"
                        className="bg-brand-primary hover:bg-brand-secondary text-white p-2.5 rounded-xl transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* 4. Profile Settings Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white">Profile Settings</h3>
                
                <form onSubmit={(e) => { e.preventDefault(); alert('Settings saved.'); }} className="space-y-4 max-w-md">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Admin / User Account"
                      className="w-full bg-brand-bg border border-brand-darkgray rounded-lg py-2 px-3 text-xs text-white"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Email Address</label>
                    <input
                      type="email"
                      readOnly
                      defaultValue="hello@company.com"
                      className="w-full bg-brand-bg/50 border border-brand-darkgray rounded-lg py-2 px-3 text-xs text-brand-gray/60 cursor-not-allowed"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Company Name</label>
                    <input
                      type="text"
                      defaultValue="Acme Corporate Labs"
                      className="w-full bg-brand-bg border border-brand-darkgray rounded-lg py-2 px-3 text-xs text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-brand-accent text-brand-bg text-xs font-bold uppercase py-2.5 px-6 rounded-lg transition-colors cursor-pointer"
                  >
                    Save Settings
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
