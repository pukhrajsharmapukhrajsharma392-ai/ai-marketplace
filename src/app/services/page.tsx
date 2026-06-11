'use client';

import { Bot, Cpu, Zap, MessageSquare, PhoneCall, HelpCircle, Layers, Settings, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

interface ServiceItem {
  icon: any;
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
  priceEstimate: string;
}

const SERVICES: ServiceItem[] = [
  {
    icon: CustomCodeIcon,
    title: 'Custom AI Agent Development',
    description: 'Autonomous agents built with LangChain, LlamaIndex, or AutoGen. We design systems that retrieve information, write code, query databases, and execute multi-step APIs with high reasoning accuracy.',
    deliverables: ['Custom agent script/Docker', 'Database context indexing', 'Human agent handoff hooks', 'Vercel/AWS deployment'],
    timeline: '3 - 6 Weeks',
    priceEstimate: 'From ₹1,49,999'
  },
  {
    icon: Zap,
    title: 'AI Workflow Automation (Make / Zapier)',
    description: 'We audit your manual spreadsheets, communications, and CRM entry tasks, converting them into automated multi-step flows on Zapier or Make.com, reducing human error to zero.',
    deliverables: ['Audit maps of manual tasks', 'Make.com / Zapier configuration', 'Error handling webhooks setup', '30-day monitoring & tuning'],
    timeline: '1 - 2 Weeks',
    priceEstimate: 'From ₹39,999'
  },
  {
    icon: MessageSquare,
    title: 'WhatsApp & Instagram AI Bots',
    description: 'Increase conversational revenue. We integrate official WhatsApp Cloud APIs and Instagram DMs with LLM engines to answer pricing queries, send coupon codes, and log customer feedback.',
    deliverables: ['WhatsApp Cloud API verification', 'RAG database training', 'Broadcast panel integration', 'Meta app setup support'],
    timeline: '2 - 3 Weeks',
    priceEstimate: 'From ₹59,999'
  },
  {
    icon: PhoneCall,
    title: 'AI Voice Calling Systems (Vapi / Retell)',
    description: 'Voice bots that converse naturally like humans. Excellent for cold lead outbound calling, inbound customer scheduling, and capturing lead data before representatives take over.',
    deliverables: ['Custom synthesized voice configuration', 'Twilio trunk phone sync', 'API endpoints mapping', 'Transcripts summarized in CRM'],
    timeline: '3 - 4 Weeks',
    priceEstimate: 'From ₹99,999'
  },
  {
    icon: Settings,
    title: 'CRM Setup & SaaS Integrations',
    description: 'We connect your Hubspot, Salesforce, Zoho, or Notion workspace with Slack alerts, email delivery, and customer tables to ensure complete pipeline synchronization.',
    deliverables: ['CRM webhooks configuring', 'Bidirectional sync logs', 'Slack alert notifications setup', 'Clean table indexing'],
    timeline: '1 - 2 Weeks',
    priceEstimate: 'From ₹29,999'
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise AI Consulting & Audits',
    description: 'Unsure where to start? We map your business operations, measure task workloads, and provide a full technical roadmap outlining where AI agents save the most hours.',
    deliverables: ['Complete Operations PDF audit', 'Cost-savings ROI model', 'Recommended tech stack list', 'Implementation timeline proposal'],
    timeline: '1 Week',
    priceEstimate: 'From ₹24,999'
  }
];

function CustomCodeIcon(props: any) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  );
}

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Custom Engineering</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">Our AI Automation Services</h1>
        <p className="text-brand-gray text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
          Scale your business with tailored systems. We design, deploy, and maintain custom agentic workflows, voice dialers, and conversational bots.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((srv) => {
          const Icon = srv.icon;
          return (
            <div key={srv.title} className="glass-card rounded-2xl p-6 sm:p-7 border border-white/5 flex flex-col justify-between group relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 blur-xl rounded-full pointer-events-none" />
              
              <div className="space-y-6">
                <div className="w-10 h-10 rounded-xl bg-purple-950/40 border border-brand-primary/20 flex items-center justify-center text-brand-primary group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-brand-primary transition-colors mb-2">{srv.title}</h3>
                  <p className="text-xs text-brand-gray leading-relaxed font-light">{srv.description}</p>
                </div>

                {/* Deliverables checklist */}
                <div className="space-y-2 border-t border-brand-darkgray/30 pt-4">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-brand-gray block">Deliverables include:</span>
                  <div className="space-y-1.5">
                    {srv.deliverables.map((del) => (
                      <div key={del} className="flex items-center gap-2 text-xs text-brand-gray font-light">
                        <div className="w-1 h-1 rounded-full bg-brand-accent shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Timeline details */}
              <div className="border-t border-brand-darkgray/30 pt-4 mt-6 flex justify-between items-center text-xs">
                <div className="flex flex-col">
                  <span className="text-[9px] text-brand-gray/60 uppercase">Timeline</span>
                  <span className="font-bold text-white">{srv.timeline}</span>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-[9px] text-brand-gray/60 uppercase">Pricing</span>
                  <span className="font-extrabold text-brand-accent">{srv.priceEstimate}</span>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* CTA Box */}
      <section className="bg-gradient-to-br from-brand-accent/10 to-brand-bg border border-brand-accent/20 rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">Need a bespoke automation solution?</h2>
        <p className="text-xs sm:text-sm text-brand-gray max-w-md mx-auto leading-relaxed">
          Book a free technical consultation with Pukhraj Sharma, our founder. We will sketch a workflow schematic, configure timelines, and quote custom milestones.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-brand-accent hover:bg-[#1ebbc5] text-brand-bg text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all"
        >
          <Calendar className="w-4 h-4" /> Book Consultation Call <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

    </div>
  );
}
