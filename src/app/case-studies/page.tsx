'use client';

import { useState, useEffect } from 'react';
import { dbMock } from '@/lib/db-mock';
import { CaseStudy } from '@/types';
import { TrendingUp, Clock, Sparkles, CheckCircle2, ChevronRight, Video, Target, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CaseStudiesPage() {
  const [cases, setCases] = useState<CaseStudy[]>([]);

  useEffect(() => {
    setCases(dbMock.getCaseStudies());
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Success Stories</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">Client Case Studies</h1>
        <p className="text-brand-gray text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
          Real results achieved by businesses using our AI blueprints and custom developer integrations.
        </p>
      </div>

      {/* Case studies list cards */}
      <div className="space-y-16">
        {cases.map((cs, idx) => (
          <div 
            key={cs.id}
            className={`glass-card rounded-2xl p-6 sm:p-10 border border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden`}
          >
            {/* Background glowing blob */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 blur-3xl rounded-full pointer-events-none" />

            {/* Left/Right swapping grid alignment */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase bg-brand-darkgray border border-white/5 px-2.5 py-1 rounded-md inline-block">
                Client Success Profile
              </span>
              
              <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                {cs.title}
              </h2>
              
              {/* Metrics Badge Box */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-brand-bg/60 border border-brand-darkgray rounded-xl p-3">
                  <span className="text-[9px] text-brand-gray/60 uppercase block">Growth Increase</span>
                  <span className="text-lg font-black text-brand-accent">{cs.metrics.revenueGrowth}</span>
                </div>
                <div className="bg-brand-bg/60 border border-brand-darkgray rounded-xl p-3">
                  <span className="text-[9px] text-brand-gray/60 uppercase block">Weekly Time Saved</span>
                  <span className="text-lg font-black text-white">{cs.metrics.timeSaved}</span>
                </div>
                <div className="bg-brand-bg/60 border border-brand-darkgray rounded-xl p-3">
                  <span className="text-[9px] text-brand-gray/60 uppercase block">Leads Enriched</span>
                  <span className="text-lg font-black text-white">{cs.metrics.leadsGenerated}</span>
                </div>
                <div className="bg-brand-bg/60 border border-brand-darkgray rounded-xl p-3">
                  <span className="text-[9px] text-brand-gray/60 uppercase block">ROI Multiplier</span>
                  <span className="text-lg font-black text-brand-primary">{cs.metrics.roi}</span>
                </div>
              </div>
            </div>

            {/* Right before/after column detail */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Before Box */}
                <div className="bg-red-950/10 border border-red-500/10 rounded-2xl p-5 space-y-3">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-red-400 bg-red-950/40 border border-red-500/20 px-2 py-0.5 rounded">
                    1. Before Integration
                  </span>
                  <p className="text-xs text-brand-gray leading-relaxed font-light">
                    {cs.beforeText}
                  </p>
                </div>

                {/* After Box */}
                <div className="bg-emerald-950/10 border border-emerald-500/10 rounded-2xl p-5 space-y-3">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded">
                    2. AI Optimized State
                  </span>
                  <p className="text-xs text-brand-gray leading-relaxed font-light">
                    {cs.afterText}
                  </p>
                </div>

              </div>

              {/* Demo presentation video */}
              {cs.videoUrl && (
                <div className="space-y-2 pt-2">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-brand-gray flex items-center gap-1">
                    <Video className="w-3.5 h-3.5" /> Client Video Testimonial
                  </span>
                  <div className="aspect-video max-w-sm rounded-xl overflow-hidden bg-black border border-white/10 relative">
                    <video src={cs.videoUrl} controls className="w-full h-full object-cover" />
                  </div>
                </div>
              )}
            </div>

          </div>
        ))}
      </div>

      {/* CTA Box */}
      <section className="bg-gradient-to-br from-brand-primary/15 to-brand-bg border border-brand-primary/20 rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">Scale your workflow efficiency</h2>
        <p className="text-xs sm:text-sm text-brand-gray max-w-md mx-auto leading-relaxed">
          Let our team analyze your current bottlenecks. We deliver custom blueprints that cut operating overheads and scale leads volume.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all"
        >
          <Target className="w-4 h-4" /> Schedule Custom Workflow Audit <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

    </div>
  );
}
