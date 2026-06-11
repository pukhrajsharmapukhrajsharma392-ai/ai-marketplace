'use client';

import RoiCalculator from '@/components/roi-calculator';
import { Bot, Sparkles, TrendingUp, Clock, Check, Calendar, ArrowRight, Video } from 'lucide-react';
import Link from 'next/link';

interface AgentTemplate {
  name: string;
  role: string;
  description: string;
  roi: string;
  capacity: string;
  useCases: string[];
  priceRange: string;
  image: string;
}

const AGENTS: AgentTemplate[] = [
  {
    name: 'AI Sales Agent',
    role: 'Autonomous Pipeline & Closing',
    description: 'Enriches raw business targets, drafts personalized B2B introduction pitches, follows up with prospects via multi-inbox rotations, and schedules demos automatically in sales rep calendars.',
    roi: '340% Pipeline growth',
    capacity: '1,000+ outreach/day',
    useCases: ['Cold email scheduling campaigns', 'HubSpot data syncing', 'Objection handling'],
    priceRange: '₹14,999 blueprint',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'AI Customer Support Agent',
    role: '24/7 Contextual Knowledge RAG',
    description: 'Learns directly from your business manuals, FAQs, website URLs, and logs to resolve customer tickets within seconds across Web chat, WhatsApp, Slack, and Discord.',
    roi: '62% Ticket reduction',
    capacity: 'Unlimited concurrent sessions',
    useCases: ['PDF/Doc context training', 'Human-in-loop handoff', 'Multilingual support response'],
    priceRange: '₹19,999 blueprint',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'AI Voice Calling Agent',
    role: 'Low-latency Outbound & Inbound calls',
    description: 'Speaks with natural human-like voice synthesis and low response latency (under 800ms). Perfect for qualifying cold leads, calling back form signups, or scheduling consultations.',
    roi: '8.4x Call efficiency increase',
    capacity: 'Up to 50 concurrent calls',
    useCases: ['Outbound lead qualification', 'Twilio integration setup', 'Meeting schedule sync'],
    priceRange: '₹29,999 blueprint',
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'AI Appointment Setter Bot',
    role: 'WhatsApp & Instagram DM Nurturer',
    description: 'Automatically replies to social mentions, Reel comments, and inbound WhatsApp messages. Pitch resources, offers, and links to drive users to checkout or Calendly booking widgets.',
    roi: '12x Social conversion ROI',
    capacity: 'Instant 2s replies',
    useCases: ['Instagram Reel auto-reply', 'WhatsApp cloud API template trigger', 'Contact details scrubbing'],
    priceRange: '₹9,999 blueprint',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80'
  }
];

export default function AgentsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow space-y-24">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">AI Workforce</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">Deploy AI Agents in Minutes</h1>
        <p className="text-brand-gray text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
          Choose from pre-configured agent templates or commission custom builds. Let digital agents handle cold outreach, ticket resolutions, calling, and chat.
        </p>
      </div>

      {/* Agents Listing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {AGENTS.map((agent) => (
          <div key={agent.name} className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-2xl rounded-full pointer-events-none" />
            
            <div className="space-y-6">
              {/* Header card image and metadata */}
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-brand-darkgray/30 border border-white/10 shrink-0">
                  <img src={agent.image} alt={agent.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-brand-primary transition-colors">{agent.name}</h3>
                  <span className="text-xs text-brand-accent font-medium">{agent.role}</span>
                </div>
              </div>

              <p className="text-xs text-brand-gray leading-relaxed font-light">{agent.description}</p>

              {/* Specs boxes */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-brand-bg/50 border border-brand-darkgray/40 rounded-xl p-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand-accent shrink-0" />
                  <div>
                    <span className="text-[9px] text-brand-gray/60 uppercase block">Proven ROI</span>
                    <span className="text-xs font-bold text-white">{agent.roi}</span>
                  </div>
                </div>
                <div className="bg-brand-bg/50 border border-brand-darkgray/40 rounded-xl p-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-primary shrink-0" />
                  <div>
                    <span className="text-[9px] text-brand-gray/60 uppercase block">Capacity</span>
                    <span className="text-xs font-bold text-white">{agent.capacity}</span>
                  </div>
                </div>
              </div>

              {/* Use Cases list */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gray block">Primary capabilities</span>
                <div className="grid grid-cols-1 gap-2">
                  {agent.useCases.map((useCase) => (
                    <div key={useCase} className="flex items-center gap-2 text-xs text-brand-gray">
                      <Check className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                      <span>{useCase}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Price tag & CTA bottom */}
            <div className="border-t border-brand-darkgray/30 pt-5 mt-6 flex flex-col sm:flex-row gap-4 justify-between sm:items-center">
              <div className="flex flex-col">
                <span className="text-[9px] text-brand-gray uppercase tracking-widest">Base Template Price</span>
                <span className="text-base font-extrabold text-white">{agent.priceRange}</span>
              </div>
              <div className="flex gap-2.5">
                <Link
                  href="/marketplace"
                  className="bg-brand-darkgray hover:bg-slate-800 text-brand-gray hover:text-white px-4 py-2.5 rounded-lg text-xs font-bold border border-white/5 transition-all text-center"
                >
                  Buy Blueprint
                </Link>
                <Link
                  href="/contact"
                  className="bg-brand-primary hover:bg-brand-secondary text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all text-center flex items-center justify-center gap-1"
                >
                  Commission Custom <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* ROI Calculator Section */}
      <section className="space-y-8 pt-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold text-white">Project Agent Cost Savings</h2>
          <p className="text-sm text-brand-gray font-light">Estimate your operational leverage and payback speed before purchasing templates.</p>
        </div>
        <RoiCalculator />
      </section>

      {/* CTA booking section */}
      <section className="bg-gradient-to-br from-brand-primary/10 to-brand-secondary/5 border border-brand-primary/20 rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">Need a custom AI Agent built?</h2>
        <p className="text-xs sm:text-sm text-brand-gray max-w-md mx-auto leading-relaxed">
          Our engineering team builds custom multi-agent autons, voice systems, database connectors, and custom integrations tailored to your specifications.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg shadow-purple-900/30"
        >
          <Calendar className="w-4 h-4" /> Book Custom Discovery Call
        </Link>
      </section>

    </div>
  );
}
