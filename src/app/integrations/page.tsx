'use client';

import { useState, useMemo, useEffect } from 'react';
import { dbMock } from '@/lib/db-mock';
import { Integration } from '@/types';
import { Bot, Link2, Search, Sparkles, Filter, Code } from 'lucide-react';

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    setIntegrations(dbMock.getIntegrations());
  }, []);

  const categories = useMemo(() => {
    return ['all', ...Array.from(new Set(integrations.map(i => i.category)))];
  }, [integrations]);

  const filteredIntegrations = useMemo(() => {
    return integrations.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                            (item.description || '').toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeTab === 'all' || item.category === activeTab;
      return matchesSearch && matchesCategory;
    });
  }, [integrations, search, activeTab]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">API Ecosystem</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">Supported Integrations</h1>
        <p className="text-brand-gray text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
          We connect AI agents and workflows directly into your current tech stacks. Sync pipelines, trigger events, and manage documents seamlessly.
        </p>
      </div>

      {/* Control panel (Search & filter pills) */}
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === cat
                    ? 'bg-brand-primary/10 border-brand-primary text-white'
                    : 'bg-brand-card/40 border-brand-darkgray text-brand-gray hover:text-white hover:bg-brand-darkgray/30'
                }`}
              >
                {cat === 'all' ? 'All Integrations' : cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-brand-card/85 border border-brand-darkgray focus:border-brand-primary rounded-xl py-2.5 pl-9 pr-4 text-xs text-white placeholder-brand-gray/50 focus:outline-none transition-colors"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-brand-gray/50" />
          </div>
        </div>
      </div>

      {/* Grid List */}
      {filteredIntegrations.length === 0 ? (
        <div className="glass-card rounded-2xl p-16 text-center max-w-lg mx-auto border border-white/5 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-brand-darkgray/60 border border-brand-darkgray flex items-center justify-center mx-auto text-brand-gray">
            <Link2 className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-lg">No Integrations Match</h3>
          <p className="text-xs text-brand-gray max-w-sm mx-auto">
            Try resetting your search query or choosing another category category tag.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {filteredIntegrations.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl p-5 border border-white/5 space-y-4 relative overflow-hidden group hover:scale-[1.02] hover:border-brand-primary/40 transition-all duration-300"
            >
              {/* Background gradient corner */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-brand-primary/5 blur-lg rounded-full pointer-events-none group-hover:bg-brand-accent/10 transition-colors" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Glowing dot representing connector */}
                  <div className="w-8 h-8 rounded-lg bg-brand-darkgray/40 border border-white/10 flex items-center justify-center text-brand-accent group-hover:text-white transition-colors">
                    <Code className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-white text-sm group-hover:text-brand-accent transition-colors">{item.name}</h3>
                </div>
                <span className="text-[8px] font-bold uppercase tracking-widest text-brand-gray/60 px-2 py-0.5 bg-brand-darkgray rounded-md border border-white/5">
                  {item.category}
                </span>
              </div>

              <p className="text-xs text-brand-gray leading-relaxed font-light">{item.description}</p>
              
              <div className="border-t border-brand-darkgray/30 pt-3 flex items-center gap-1.5 text-[10px] text-brand-gray group-hover:text-brand-accent transition-colors">
                <Link2 className="w-3.5 h-3.5" />
                <span>Standard Webhook API</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer support prompt */}
      <section className="bg-brand-bg/50 border border-brand-darkgray rounded-2xl p-6 sm:p-8 text-center max-w-3xl mx-auto">
        <span className="text-xs text-brand-gray">
          Do not see your custom software CRM listed? No worries. We build custom API connectors for proprietary ERP and database architectures.
          <a href="/contact" className="text-brand-accent font-semibold ml-1 hover:underline">Request Custom Connector</a>
        </span>
      </section>

    </div>
  );
}
