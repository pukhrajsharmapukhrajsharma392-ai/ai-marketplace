'use client';

import Link from 'next/link';
import { Bot, ArrowRight, Zap, Shield, Cpu, Sparkles, Star, Users, CheckCircle } from 'lucide-react';
import RoiCalculator from '@/components/roi-calculator';
import WorkflowBuilder from '@/components/workflow-builder';
import { dbMock } from '@/lib/db-mock';
import { useEffect, useState } from 'react';
import { Product } from '@/types';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Get top 3 rated products
    const prods = dbMock.getProducts().slice(0, 3);
    setFeaturedProducts(prods);
  }, []);

  const logos = [
    { name: 'OpenAI', tech: 'GPT-4o' },
    { name: 'Anthropic', tech: 'Claude' },
    { name: 'Google', tech: 'Gemini' },
    { name: 'Meta', tech: 'Llama 3' },
    { name: 'Microsoft', tech: 'Azure' },
    { name: 'Notion', tech: 'Sync' },
    { name: 'Slack', tech: 'Alerts' },
    { name: 'HubSpot', tech: 'CRM' },
    { name: 'Zapier', tech: 'Flow' },
    { name: 'Make', tech: 'Automation' }
  ];

  return (
    <div className="relative flex flex-col w-full overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 md:py-32 grid-bg flex flex-col items-center justify-center text-center px-4">
        {/* Ambient radial highlight */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[400px] bg-brand-primary/15 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-8 z-10">
          <div className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/30 rounded-full px-4 py-1.5 text-xs text-brand-primary font-semibold tracking-wider uppercase animate-float">
            <Sparkles className="w-3.5 h-3.5" /> Yuva Tech AI Ecosystem
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.15]">
            Build Your <br className="sm:hidden" />
            <span className="text-gradient">AI Workforce</span>
          </h1>
          
          <p className="text-base md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed font-light">
            Deploy autonomous AI Agents, business process automations, and intelligent workflows that operate 24/7. Save hours, cut overheads, and scale output.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link
              href="/marketplace"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-emerald-400 hover:to-teal-500 px-8 py-4 rounded-xl shadow-xl shadow-emerald-950/50 glow-btn"
            >
              Explore Automations <Zap className="w-4 h-4 fill-current" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-gray hover:text-white bg-brand-darkgray/60 hover:bg-brand-darkgray border border-brand-darkgray/80 hover:border-brand-gray/30 px-8 py-4 rounded-xl transition-all"
            >
              Book Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trusted By / Logos Section */}
      <section className="py-12 border-y border-brand-darkgray/30 bg-[#03050c]/80 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-widest text-brand-gray/60 font-bold mb-8">
            Powering integrations across your favorite tech stacks
          </p>
          
          {/* Logo marquee wrap */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 opacity-65 hover:opacity-90 transition-opacity">
            {logos.map((logo) => (
              <div 
                key={logo.name} 
                className="bg-brand-card/40 border border-brand-darkgray/40 rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse" />
                <span className="text-xs font-semibold tracking-wider text-white">{logo.name}</span>
                <span className="text-[9px] text-brand-gray uppercase">{logo.tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Visual Builder Demo Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Visual Workflow <span className="text-brand-accent">Canvas</span>
          </h2>
          <p className="text-base text-brand-gray leading-relaxed font-light">
            Design multi-step node systems visually. Hook triggers to LLM reasoners, scraping loops, and delivery APIs. Try running the simulation below.
          </p>
        </div>
        
        <WorkflowBuilder />
      </section>

      {/* Featured Automations Section */}
      <section className="py-20 bg-[#030612]/60 dot-bg border-y border-brand-darkgray/30 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white">
                Featured Marketplace <span className="text-gradient">Blueprints</span>
              </h2>
              <p className="text-sm text-brand-gray mt-1 max-w-xl">
                Ready-to-deploy automated agents. Install on your hosting, edit configurations, and begin running campaigns in minutes.
              </p>
            </div>
            <Link 
              href="/marketplace"
              className="text-xs font-bold uppercase tracking-wider text-brand-accent hover:text-white flex items-center gap-1 shrink-0"
            >
              Browse All Automations <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((p) => (
              <div 
                key={p.id}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between group h-full border border-white/5 relative overflow-hidden"
              >
                {/* Glow border overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                <div>
                  <div className="aspect-video rounded-xl bg-brand-darkgray/40 overflow-hidden mb-5 border border-white/5 relative">
                    <img
                      src={p.thumbnailUrl}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-brand-bg/90 backdrop-blur border border-white/10 rounded-lg px-2.5 py-1 text-xs text-amber-400 font-semibold flex items-center gap-1 shadow-md">
                      ★ {p.rating}
                    </div>
                  </div>
                  
                  <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase bg-brand-darkgray border border-white/5 px-2.5 py-1 rounded-md inline-block mb-3.5">
                    {p.categoryName}
                  </span>
                  
                  <h3 className="text-lg font-bold text-white group-hover:text-brand-accent transition-colors mb-2">
                    {p.title}
                  </h3>
                  
                  <p className="text-xs text-brand-gray leading-relaxed mb-6 font-light">
                    {p.shortDescription}
                  </p>
                </div>

                <div className="border-t border-brand-darkgray/40 pt-5 mt-auto flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-brand-gray uppercase tracking-widest">Blueprint Price</span>
                    <span className="text-lg font-extrabold text-white">₹{p.price.toLocaleString('en-IN')}</span>
                  </div>
                  <Link
                    href={`/marketplace/${p.id}`}
                    className="inline-flex items-center justify-center p-2.5 bg-brand-primary group-hover:bg-brand-secondary text-white rounded-lg transition-colors cursor-pointer shadow-md shadow-emerald-950/10"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Calculate Your <span className="text-gradient">ROI Savings</span>
          </h2>
          <p className="text-base text-brand-gray leading-relaxed font-light">
            Slide the controls to calculate manual operational hours wasted, project savings, and estimated payback periods using AI integrations.
          </p>
        </div>
        
        <RoiCalculator />
      </section>

      {/* Core Ecosystem Pillars */}
      <section className="py-20 bg-[#030612]/60 grid-bg border-t border-brand-darkgray/30 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-white">Engineered For High Enterprise Performance</h2>
            <p className="text-sm text-brand-gray mt-2 font-light">Robust, secure architectures ready to match compliance standards.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card rounded-2xl p-6 space-y-4 border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-emerald-950/40 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Row Level RLS Security</h3>
              <p className="text-xs text-brand-gray leading-relaxed font-light">
                Supabase PostgreSQL RLS policies guarantee tenant workspace data isolation. Zero leak risk.
              </p>
            </div>
            
            <div className="glass-card rounded-2xl p-6 space-y-4 border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-teal-950/40 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Next.js 15 Server Actions</h3>
              <p className="text-xs text-brand-gray leading-relaxed font-light">
                No external servers needed. Direct connection to database, lighting-fast API routes and 60fps animations.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4 border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-emerald-950/40 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Full-Stack Stripe Sync</h3>
              <p className="text-xs text-brand-gray leading-relaxed font-light">
                One-click buy checkout pages. Seamlessly manage client licenses, cancellations and receipts on Stripe dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Conversion Banner */}
      <section className="py-24 px-4 text-center relative z-10 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-brand-primary/20 via-brand-secondary/10 to-brand-bg border border-brand-primary/30 rounded-3xl py-16 px-6 sm:px-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-grid opacity-15 pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
              Ready to automate your operations?
            </h2>
            <p className="text-sm md:text-base text-brand-gray max-w-lg mx-auto font-light leading-relaxed">
              Book a free 30-minute discovery call. We will review your bottlenecks, calculate savings, and draft your custom AI Roadmap.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="bg-white hover:bg-slate-100 text-brand-bg text-xs uppercase tracking-widest font-bold px-8 py-4 rounded-xl transition-all inline-flex items-center justify-center gap-1.5 shadow-md shadow-white/5"
              >
                Schedule Free Call <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/marketplace"
                className="bg-brand-darkgray hover:bg-slate-800 text-brand-gray hover:text-white border border-brand-darkgray/80 hover:border-brand-gray/30 text-xs uppercase tracking-widest font-bold px-8 py-4 rounded-xl transition-all"
              >
                View Automations
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
