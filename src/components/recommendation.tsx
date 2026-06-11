'use client';

import { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw, ShoppingCart, CheckCircle } from 'lucide-react';
import { dbMock } from '@/lib/db-mock';
import { Product } from '@/types';
import Link from 'next/link';

interface Question {
  id: string;
  text: string;
  options: { label: string; value: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: 'industry',
    text: 'What is your primary business model?',
    options: [
      { label: 'E-Commerce & Retail', value: 'ecommerce' },
      { label: 'B2B SaaS & Tech', value: 'saas' },
      { label: 'Agency & Professional Services', value: 'agency' },
      { label: 'Real Estate & Property', value: 'realestate' },
      { label: 'Local Business & Offline Shop', value: 'local' }
    ]
  },
  {
    id: 'bottleneck',
    text: 'What is your largest operational bottleneck?',
    options: [
      { label: 'Leads prospecting & cold outreach', value: 'leads' },
      { label: 'Repetitive WhatsApp/social customer chats', value: 'chats' },
      { label: 'Manual CRM data entry & logging', value: 'crm' },
      { label: 'Answering phone calls & scheduling bookings', value: 'calling' },
      { label: 'Low sales conversions & lack of followups', value: 'sales' }
    ]
  },
  {
    id: 'volume',
    text: 'How many customer conversations/leads do you handle monthly?',
    options: [
      { label: 'Less than 100', value: 'low' },
      { label: '100 to 1,000', value: 'medium' },
      { label: 'More than 1,000', value: 'high' }
    ]
  }
];

export default function RecommendationEngine() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Product[]>([]);

  const handleSelect = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateRecommendation(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setResults([]);
  };

  const calculateRecommendation = (finalAnswers: Record<string, string>) => {
    const products = dbMock.getProducts();
    let recommended: Product[] = [];

    const industry = finalAnswers.industry;
    const bottleneck = finalAnswers.bottleneck;

    if (bottleneck === 'leads') {
      // Scraper & outreach
      recommended = products.filter(p => p.slug === 'supersonic-lead-scraper' || p.slug === 'ai-sales-closer');
    } else if (bottleneck === 'chats') {
      // WhatsApp or Insta
      if (industry === 'ecommerce' || industry === 'local') {
        recommended = products.filter(p => p.slug === 'whatsapp-lead-nurturer' || p.slug === 'instagram-dm-automator');
      } else {
        recommended = products.filter(p => p.slug === 'customer-support-hub' || p.slug === 'whatsapp-lead-nurturer');
      }
    } else if (bottleneck === 'crm') {
      // Sales Closer (which has CRM sync) & Support
      recommended = products.filter(p => p.slug === 'ai-sales-closer' || p.slug === 'customer-support-hub');
    } else if (bottleneck === 'calling') {
      // Voice calling bot
      recommended = products.filter(p => p.slug === 'ai-voice-calling-scheduler' || p.slug === 'ai-sales-closer');
    } else if (bottleneck === 'sales') {
      // Sales Closer & WhatsApp drips
      recommended = products.filter(p => p.slug === 'ai-sales-closer' || p.slug === 'whatsapp-lead-nurturer');
    }

    // Default fallback
    if (recommended.length === 0) {
      recommended = [products[0], products[4]];
    }

    setResults(recommended);
    setCurrentStep(QUESTIONS.length);
  };

  const isQuizComplete = currentStep === QUESTIONS.length;
  const progressPercent = Math.min((currentStep / QUESTIONS.length) * 100, 100);

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-accent/10 blur-3xl rounded-full pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-brand-darkgray/40">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-primary" /> AI Automation Finder
          </h3>
          <p className="text-xs text-brand-gray mt-0.5">Answer 3 questions to discover your matching setup</p>
        </div>
        {!isQuizComplete && (
          <div className="text-xs text-brand-gray">
            Step <span className="font-bold text-white">{currentStep + 1}</span> of {QUESTIONS.length}
          </div>
        )}
      </div>

      {/* Progress bar */}
      {!isQuizComplete && (
        <div className="w-full bg-brand-darkgray/60 h-1 rounded-full mb-8 overflow-hidden">
          <div 
            className="bg-brand-primary h-full transition-all duration-300 ease-out" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      {/* Quiz Screen */}
      {!isQuizComplete ? (
        <div className="space-y-6">
          <h4 className="text-lg font-semibold text-white tracking-wide">
            {QUESTIONS[currentStep].text}
          </h4>
          
          <div className="grid grid-cols-1 gap-3.5">
            {QUESTIONS[currentStep].options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(QUESTIONS[currentStep].id, option.value)}
                className="w-full text-left bg-brand-card/40 hover:bg-brand-primary/10 border border-brand-darkgray hover:border-brand-primary/60 rounded-xl px-5 py-4 text-sm font-medium text-brand-gray hover:text-white transition-all cursor-pointer flex items-center justify-between group"
              >
                <span>{option.label}</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-brand-primary" />
              </button>
            ))}
          </div>

          {currentStep > 0 && (
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-1 text-xs text-brand-gray hover:text-white transition-colors mt-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
          )}
        </div>
      ) : (
        /* Results Screen */
        <div className="space-y-8 animate-fadeIn">
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-brand-accent/10 border border-brand-accent/20 mb-3 text-brand-accent animate-bounce">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-bold text-white">Recommended AI Blueprint</h4>
            <p className="text-sm text-brand-gray mt-1">Based on your business needs, we suggest deploying these automations:</p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {results.map((product) => (
              <div key={product.id} className="bg-brand-bg/40 border border-brand-darkgray/80 rounded-xl p-5 flex flex-col justify-between hover:border-brand-primary/40 transition-all">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase bg-brand-darkgray px-2.5 py-1 rounded-md border border-white/5 inline-block mb-3">
                    {product.categoryName}
                  </span>
                  <h5 className="font-bold text-white text-base mb-1.5">{product.title}</h5>
                  <p className="text-xs text-brand-gray line-clamp-3 leading-relaxed mb-4">{product.shortDescription}</p>
                </div>
                
                <div className="border-t border-brand-darkgray/40 pt-4 mt-2">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs text-brand-gray">Price</span>
                    <span className="text-lg font-extrabold text-white">₹{product.price.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/marketplace/${product.id}`}
                      className="bg-brand-darkgray text-center text-xs font-semibold py-2.5 rounded-lg border border-brand-darkgray hover:border-brand-gray/30 text-brand-gray hover:text-white transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/marketplace/${product.id}?checkout=true`}
                      className="bg-brand-primary hover:bg-brand-secondary text-center text-xs font-semibold py-2.5 rounded-lg text-white transition-colors inline-flex items-center justify-center gap-1"
                    >
                      Deploy Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-6 border-t border-brand-darkgray/40 text-xs">
            <span className="text-brand-gray">Looking for a custom solution? Book a free audit.</span>
            <div className="flex gap-3">
              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-1 text-brand-gray hover:text-white transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Retake Quiz
              </button>
              <Link
                href="/contact"
                className="text-brand-accent font-bold uppercase tracking-wider hover:underline"
              >
                Book Custom Call
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
