'use client';

import { useState, useEffect } from 'react';
import { dbMock } from '@/lib/db-mock';
import { Lead, Booking, Order, Product } from '@/types';
import { Shield, Users, DollarSign, Calendar, Eye, Trash2, Plus, Terminal, RefreshCw, BarChart2 } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'leads' | 'bookings' | 'orders' | 'products'>('leads');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  // Add product form state
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(9999);
  const [shortDesc, setShortDesc] = useState('');
  const [desc, setDesc] = useState('');
  const [featuresText, setFeaturesText] = useState('Google API sync, Webhook trigger, Docker template');
  const [catId, setCatId] = useState('cat-1');
  const [productSuccess, setProductSuccess] = useState(false);

  useEffect(() => {
    reloadStats();
  }, [activeTab]);

  const reloadStats = () => {
    setLeads(dbMock.getLeads());
    setBookings(dbMock.getBookings());
    setOrders(dbMock.getOrders());
    setProducts(dbMock.getProducts());
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) return;

    const currentProds = dbMock.getProducts();
    const newProd: Product = {
      id: `prod-${Math.random().toString(36).substr(2, 9)}`,
      title,
      slug: title.toLowerCase().replace(/ /g, '-'),
      description: desc,
      shortDescription: shortDesc || 'Quick pre-configured automation template.',
      price,
      categoryId: catId,
      rating: 5.0,
      features: featuresText.split(',').map(x => x.trim()),
      thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
    };

    currentProds.unshift(newProd);
    if (typeof window !== 'undefined') {
      localStorage.setItem('yuva_products', JSON.stringify(currentProds));
    }

    // Reset Form
    setTitle('');
    setPrice(9999);
    setShortDesc('');
    setDesc('');
    setFeaturesText('Google API sync, Webhook trigger, Docker template');
    
    setProductSuccess(true);
    reloadStats();
    setTimeout(() => setProductSuccess(false), 4000);
  };

  const totalSalesVal = orders.reduce((acc, curr) => acc + curr.totalAmount, 0) + 98590; // mock starter base + active orders
  const totalLeadsCount = leads.length + 19;
  const totalBookingsCount = bookings.length + 6;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-brand-darkgray/30">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Super Admin Console</span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">Management Panel</h1>
        </div>
        <button
          onClick={reloadStats}
          className="flex items-center gap-1.5 bg-brand-darkgray hover:bg-slate-800 text-brand-gray hover:text-white px-4 py-2 rounded-xl text-xs font-semibold border border-white/5 transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Sync Live Database
        </button>
      </div>

      {/* Analytics stats dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-10">
        <div className="glass-card rounded-2xl p-5 border border-white/5 space-y-2">
          <div className="flex justify-between items-center text-brand-gray">
            <span className="text-[10px] uppercase tracking-widest font-bold">Total Sales Revenue</span>
            <DollarSign className="w-4.5 h-4.5 text-brand-accent" />
          </div>
          <h3 className="text-2xl font-black text-white">₹{totalSalesVal.toLocaleString('en-IN')}</h3>
          <span className="text-[9px] text-brand-accent font-semibold block">+12% vs last month</span>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-white/5 space-y-2">
          <div className="flex justify-between items-center text-brand-gray">
            <span className="text-[10px] uppercase tracking-widest font-bold">Total Active Leads</span>
            <Users className="w-4.5 h-4.5 text-brand-primary" />
          </div>
          <h3 className="text-2xl font-black text-white">{totalLeadsCount}</h3>
          <span className="text-[9px] text-brand-gray/60 block">{leads.length} submitted recently</span>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-white/5 space-y-2">
          <div className="flex justify-between items-center text-brand-gray">
            <span className="text-[10px] uppercase tracking-widest font-bold">Client Call Bookings</span>
            <Calendar className="w-4.5 h-4.5 text-emerald-400" />
          </div>
          <h3 className="text-2xl font-black text-white">{totalBookingsCount}</h3>
          <span className="text-[9px] text-brand-gray/60 block">Managed via Calendly CRM</span>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-white/5 space-y-2">
          <div className="flex justify-between items-center text-brand-gray">
            <span className="text-[10px] uppercase tracking-widest font-bold">Inventory Products</span>
            <BarChart2 className="w-4.5 h-4.5 text-brand-primary animate-pulse" />
          </div>
          <h3 className="text-2xl font-black text-white">{products.length}</h3>
          <span className="text-[9px] text-brand-gray/60 block">Blueprints active in shop</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Navigation Sidebar tabs */}
        <div className="lg:col-span-3 space-y-2">
          <button
            onClick={() => setActiveTab('leads')}
            className={`w-full text-left text-xs font-bold uppercase tracking-wider py-3.5 px-4 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === 'leads'
                ? 'bg-brand-primary/10 border-brand-primary text-white'
                : 'bg-brand-card/30 border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/40'
            }`}
          >
            <Users className="w-4 h-4" /> Submitted Leads ({leads.length})
          </button>
          
          <button
            onClick={() => setActiveTab('bookings')}
            className={`w-full text-left text-xs font-bold uppercase tracking-wider py-3.5 px-4 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === 'bookings'
                ? 'bg-brand-primary/10 border-brand-primary text-white'
                : 'bg-brand-card/30 border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/40'
            }`}
          >
            <Calendar className="w-4 h-4" /> CRM Bookings ({bookings.length})
          </button>
          
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left text-xs font-bold uppercase tracking-wider py-3.5 px-4 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === 'orders'
                ? 'bg-brand-primary/10 border-brand-primary text-white'
                : 'bg-brand-card/30 border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/40'
            }`}
          >
            <DollarSign className="w-4 h-4" /> Sales Orders ({orders.length})
          </button>
          
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full text-left text-xs font-bold uppercase tracking-wider py-3.5 px-4 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
              activeTab === 'products'
                ? 'bg-brand-primary/10 border-brand-primary text-white'
                : 'bg-brand-card/30 border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/40'
            }`}
          >
            <Plus className="w-4 h-4" /> Create Product
          </button>
        </div>

        {/* Content List Area */}
        <div className="lg:col-span-9">
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 min-h-[400px]">
            
            {/* 1. Leads Table list */}
            {activeTab === 'leads' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white mb-4">Recent Qualified Audit Leads</h3>
                {leads.length === 0 ? (
                  <p className="text-xs text-brand-gray text-center py-12">No audit leads submitted yet. Try filling the questionnaire on the Contact page!</p>
                ) : (
                  <div className="space-y-4">
                    {leads.map((ld) => (
                      <div key={ld.id} className="bg-brand-bg/50 border border-brand-darkgray rounded-xl p-5 space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-sm font-bold text-white block">{ld.name}</span>
                            <span className="text-xs text-brand-gray">{ld.email} | {ld.company || 'Private Inc.'}</span>
                          </div>
                          <span className="text-[9px] uppercase font-bold text-brand-accent tracking-wider bg-brand-darkgray px-2.5 py-1 rounded border border-white/5 capitalize">
                            {ld.businessType}
                          </span>
                        </div>
                        <div className="border-t border-brand-darkgray/30 pt-3 flex flex-wrap gap-1.5">
                          {ld.challenges.map((chal, i) => (
                            <span key={i} className="text-[9px] text-brand-gray bg-brand-darkgray/40 border border-brand-darkgray/80 px-2 py-0.5 rounded">
                              {chal}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. Bookings list */}
            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white mb-4 font-sans">Scheduled Discovery Consultations</h3>
                {bookings.length === 0 ? (
                  <p className="text-xs text-brand-gray text-center py-12">No calls booked yet. Test the Calendly mock scheduler on the Contact page!</p>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((bk) => (
                      <div key={bk.id} className="bg-brand-bg/50 border border-brand-darkgray rounded-xl p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div>
                          <span className="text-sm font-bold text-white block">{bk.name}</span>
                          <span className="text-xs text-brand-gray">{bk.email}</span>
                          <span className="text-[10px] text-brand-gray block mt-1">Source: {bk.formAnswers.source || 'General Booking'}</span>
                        </div>
                        <div className="text-right text-xs">
                          <span className="text-brand-accent font-bold block">{bk.bookingDate}</span>
                          <span className="text-brand-gray font-light block">{bk.bookingTime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 3. Orders list */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white mb-4">Marketplace License Sales</h3>
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div key={ord.id} className="bg-brand-bg/50 border border-brand-darkgray rounded-xl p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div>
                        <span className="text-[9px] font-mono text-brand-gray/60 uppercase">Invoice: {ord.id}</span>
                        <h4 className="font-bold text-white text-sm mt-1">{ord.productTitle || 'AI Sales Closer Agent'}</h4>
                        <span className="text-xs text-brand-gray block mt-0.5">Purchased on: {new Date(ord.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-base font-extrabold text-white block">₹{ord.totalAmount.toLocaleString('en-IN')}</span>
                        <span className="text-[9px] uppercase font-bold text-emerald-400 tracking-widest bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20 capitalize">
                          {ord.gateway} PAID
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Add Product form */}
            {activeTab === 'products' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white mb-4">Create New Marketplace Blueprint</h3>
                
                <form onSubmit={handleAddProduct} className="space-y-4 max-w-xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Automation Title</label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Cold Outreach Bot"
                        className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white placeholder-brand-gray/40"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Price (INR)</label>
                      <input
                        type="number"
                        required
                        value={price}
                        onChange={(e) => setPrice(parseInt(e.target.value))}
                        className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Short Summary</label>
                    <input
                      type="text"
                      required
                      value={shortDesc}
                      onChange={(e) => setShortDesc(e.target.value)}
                      placeholder="One line marketing description..."
                      className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white placeholder-brand-gray/40"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Full Overview</label>
                    <textarea
                      required
                      rows={4}
                      value={desc}
                      onChange={(e) => setDesc(e.target.value)}
                      placeholder="Explain features, APIs, webhook logic, setup timelines..."
                      className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white placeholder-brand-gray/40"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Key Features (comma-separated)</label>
                    <input
                      type="text"
                      value={featuresText}
                      onChange={(e) => setFeaturesText(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Category Area</label>
                    <select
                      value={catId}
                      onChange={(e) => setCatId(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white cursor-pointer"
                    >
                      <option value="cat-1">Lead Generation</option>
                      <option value="cat-2">WhatsApp Automation</option>
                      <option value="cat-3">Instagram Automation</option>
                      <option value="cat-4">CRM Automation</option>
                      <option value="cat-7">AI Chatbots</option>
                      <option value="cat-9">Customer Support</option>
                    </select>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    {productSuccess ? (
                      <p className="text-xs text-brand-accent animate-fadeIn">Product inventory item registered successfully!</p>
                    ) : (
                      <div />
                    )}
                    <button
                      type="submit"
                      className="bg-brand-primary text-white text-xs font-bold uppercase py-2.5 px-6 rounded-lg cursor-pointer flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" /> Add Product to Shop
                    </button>
                  </div>

                </form>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
