'use client';

import { useState } from 'react';
import { Check, Shield, Zap, Sparkles, HelpCircle, Bot, ArrowRight } from 'lucide-react';
import { dbMock } from '@/lib/db-mock';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface PlanItem {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
  color: string;
}

const PLANS: PlanItem[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 9999,
    yearlyPrice: 7999,
    description: 'Perfect for small business owners looking to automate basic messaging and data entry operations.',
    features: [
      'Access to 2 basic marketplace blueprints',
      'Standard WhatsApp bot template',
      'Google Sheets & email integrations',
      'Documentation & email support'
    ],
    cta: 'Get Starter License',
    popular: false,
    color: 'border-brand-darkgray hover:border-brand-gray/30'
  },
  {
    id: 'growth',
    name: 'Growth',
    monthlyPrice: 24999,
    yearlyPrice: 19999,
    description: 'Designed for scaling companies wanting custom agent outreach campaigns and HubSpot/Salesforce CRM sync.',
    features: [
      'Access to all marketplace blueprints',
      'AI Sales & Support Agent setup templates',
      'Bidirectional HubSpot CRM integrations',
      'Twilio outbound voice scheduler blueprint',
      'Priority Discord support channels'
    ],
    cta: 'Deploy Growth Platform',
    popular: true,
    color: 'border-brand-primary shadow-lg shadow-purple-900/10'
  },
  {
    id: 'agency',
    name: 'Agency License',
    monthlyPrice: 49999,
    yearlyPrice: 39999,
    description: 'Perfect for developers and integrators looking to sell white-labeled automations to their own corporate clients.',
    features: [
      'Everything in Growth plan',
      'White-label dashboard branding configurations',
      'Custom visual node builder export',
      'Unlimited client deployment slots',
      '1-on-1 technical architect consult call'
    ],
    cta: 'Obtain Agency License',
    popular: false,
    color: 'border-brand-darkgray hover:border-brand-accent/30'
  }
];

export default function PricingPage() {
  const router = useRouter();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handleSelectPlan = (planId: string) => {
    // Update active plan in mock db
    dbMock.updateSubscriptionPlan(planId);
    
    // Redirect to dashboard with status parameters
    router.push(`/dashboard?plan_update=${planId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Flexible Pricing</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">Invest in your AI workforce</h1>
        <p className="text-brand-gray text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
          Scale operations with licensing templates or commission direct agency delivery. Try a subscription tier below.
        </p>

        {/* Toggle switch */}
        <div className="pt-6 flex justify-center">
          <div className="bg-brand-darkgray/60 border border-brand-darkgray rounded-xl p-1 inline-flex items-center gap-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-transparent text-brand-gray hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-transparent text-brand-gray hover:text-white'
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {PLANS.map((plan) => {
          const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
          return (
            <div
              key={plan.id}
              className={`glass-card rounded-2xl p-6 sm:p-8 border flex flex-col justify-between relative overflow-hidden group transition-all duration-300 ${plan.color}`}
            >
              {plan.popular && (
                <div className="absolute top-5 right-5 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Recommended
                </div>
              )}
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-xs text-brand-gray leading-relaxed font-light line-clamp-3 mb-6">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-white">₹{price.toLocaleString('en-IN')}</span>
                    <span className="text-xs text-brand-gray">/ {billingCycle === 'monthly' ? 'month' : 'year'}</span>
                  </div>
                </div>

                {/* Features checklists */}
                <div className="space-y-3 border-t border-brand-darkgray/40 pt-6">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gray block">What is included</span>
                  <div className="space-y-2.5">
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5 text-xs text-brand-gray font-light">
                        <Check className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-auto">
                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all cursor-pointer text-center ${
                    plan.popular
                      ? 'bg-brand-primary hover:bg-brand-secondary text-white shadow-lg shadow-purple-900/30 glow-btn'
                      : 'bg-brand-darkgray hover:bg-slate-800 text-brand-gray hover:text-white border border-brand-darkgray hover:border-brand-gray/30'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Enterprise Card */}
      <div className="glass-card rounded-2xl p-6 sm:p-10 border border-white/5 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-accent/5 blur-2xl rounded-full pointer-events-none" />
        <div className="space-y-3 max-w-md">
          <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase bg-brand-darkgray border border-white/5 px-2.5 py-1 rounded-md inline-block">
            Enterprise Solutions
          </span>
          <h3 className="text-xl font-extrabold text-white">Custom Platform Builds</h3>
          <p className="text-xs text-brand-gray leading-relaxed font-light">
            Dedicated servers, single sign-on (SSO), Custom CRM databases, proprietary vector storages, and 24/7 Service Level Agreement support.
          </p>
        </div>
        <Link
          href="/contact"
          className="bg-brand-accent hover:bg-[#1ebbc5] text-brand-bg text-xs font-bold uppercase tracking-widest px-6 py-4 rounded-xl transition-all inline-flex items-center gap-1.5 shrink-0"
        >
          Book Discovery Call <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

    </div>
  );
}
