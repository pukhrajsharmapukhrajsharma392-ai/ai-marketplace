'use client';

import { Bot, Users, Cpu, ShieldCheck, Heart, Award, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const TIMELINE: TimelineEvent[] = [
  { year: '2024', title: 'Company Inception', description: 'Yuva Tech AI was founded in New Delhi by Pukhraj Sharma with a goal to deliver bespoke ChatGPT integrations for corporate enterprises.' },
  { year: '2025', title: 'Marketplace Release', description: 'Launched our AI automation blueprints shop, allowing scaling businesses to buy and download pre-built Make and Zapier workflows.' },
  { year: '2026', title: 'Enterprise Scaling', description: 'Grown our capabilities to support low-latency voice bots (Vapi/Retell) and complex RAG support chats trained on custom datasets.' }
];

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow space-y-24">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Our Journey</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">About Yuva Tech AI</h1>
        <p className="text-brand-gray text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
          We engineer high-performance AI agents and automations that save operational hours and scale B2B outputs.
        </p>
      </div>

      {/* Grid: Founder Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative group">
          <div className="aspect-square rounded-2xl bg-brand-darkgray/40 border border-white/10 overflow-hidden relative shadow-lg">
            <img 
              src="/owner.jpg" 
              alt="Pukhraj Sharma" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
            {/* Ambient border beam glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/20 via-transparent to-transparent opacity-60 pointer-events-none" />
          </div>
          <div className="absolute -bottom-4 -right-4 bg-brand-primary text-white p-4 rounded-xl shadow-lg border border-brand-primary/40 text-center">
            <span className="text-xs font-black uppercase tracking-widest block">Pukhraj Sharma</span>
            <span className="text-[10px] text-purple-200">Founder & Lead Engineer</span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase bg-brand-darkgray border border-white/5 px-2.5 py-1 rounded-md inline-block">
            Founder Story
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
            Democratizing Enterprise Automation
          </h2>
          <p className="text-xs sm:text-sm text-brand-gray leading-relaxed font-light">
            I founded Yuva Tech AI because I observed a massive efficiency gap: operational teams were wasting dozens of hours weekly copying data between CRMs, qualifying leads manually, and answering repetitive client queries. 
          </p>
          <p className="text-xs sm:text-sm text-brand-gray leading-relaxed font-light">
            We built this marketplace to provide robust, modular automation blueprints. Businesses can download pre-tested configurations, deploy them on standard serverless architectures, and build their own AI workforce in minutes.
          </p>
          <div className="pt-4 flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-2xl font-black text-white">40+ Hrs</span>
              <span className="text-[10px] text-brand-gray uppercase tracking-widest">Average time saved/wk</span>
            </div>
            <div className="w-px h-8 bg-brand-darkgray" />
            <div className="flex flex-col">
              <span className="text-2xl font-black text-brand-accent">100k+</span>
              <span className="text-[10px] text-brand-gray uppercase tracking-widest">Conversations automated</span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values / Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-purple-950/40 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Our Mission</h3>
          <p className="text-xs text-brand-gray leading-relaxed font-light">
            To provide businesses with reliable, plug-and-play AI integrations that eliminate tedious tasks and maximize team creativity.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Our Vision</h3>
          <p className="text-xs text-brand-gray leading-relaxed font-light">
            To establish a unified hub where any manager can instantly purchase, deploy, and scale digital AI workers with zero coding experience.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-950/40 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Our Values</h3>
          <p className="text-xs text-brand-gray leading-relaxed font-light">
            Security first, high operational transparency, modular code design, and robust compliance with data privacy standards.
          </p>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="space-y-12">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Company Milestones</h2>
          <p className="text-xs text-brand-gray mt-1 font-light">How we grew from a consulting practice into a full-scale AI hub.</p>
        </div>

        <div className="relative border-l border-brand-darkgray max-w-3xl mx-auto pl-6 sm:pl-10 space-y-10">
          {TIMELINE.map((evt) => (
            <div key={evt.year} className="relative group">
              {/* Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4.5 h-4.5 rounded-full bg-brand-bg border-4 border-brand-primary group-hover:scale-110 transition-transform" />
              
              <div className="glass-card rounded-xl p-5 border border-white/5">
                <span className="text-xs font-black text-brand-accent">{evt.year}</span>
                <h4 className="font-bold text-white text-sm mt-1">{evt.title}</h4>
                <p className="text-xs text-brand-gray leading-relaxed font-light mt-1">{evt.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA consulting page */}
      <section className="bg-brand-bg/50 border border-brand-darkgray rounded-2xl p-6 sm:p-10 text-center max-w-3xl mx-auto space-y-4">
        <h3 className="font-bold text-white text-lg">Interested in working with us?</h3>
        <p className="text-xs text-brand-gray max-w-sm mx-auto font-light">Let us draft your automation roadmap. Schedule a discovery call.</p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider py-2.5 px-6 rounded-lg transition-colors cursor-pointer"
        >
          Book Discovery Call <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>

    </div>
  );
}
