'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bot, Mail, Send, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const footerLinks = {
    marketplace: [
      { label: 'Lead Generation', href: '/marketplace?cat=lead-generation' },
      { label: 'WhatsApp Bots', href: '/marketplace?cat=whatsapp-automation' },
      { label: 'Instagram growth', href: '/marketplace?cat=instagram-automation' },
      { label: 'CRM Syncer', href: '/marketplace?cat=crm-automation' },
      { label: 'Support Agents', href: '/marketplace?cat=customer-support' }
    ],
    services: [
      { label: 'Custom AI Development', href: '/services' },
      { label: 'AI Voice Systems', href: '/services' },
      { label: 'CRM Configuration', href: '/services' },
      { label: 'Business Process Audit', href: '/services' },
      { label: 'AI Integration Consulting', href: '/services' }
    ],
    company: [
      { label: 'Success Cases', href: '/case-studies' },
      { label: 'Flexible Pricing', href: '/pricing' },
      { label: 'Our Story & Vision', href: '/about' },
      { label: 'Get in Touch', href: '/contact' },
      { label: 'Knowledge Hub', href: '/blog' }
    ]
  };

  return (
    <footer className="relative bg-[#030303] border-t border-brand-darkgray/60 z-10">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-950/20 to-transparent blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg overflow-hidden shadow-md border border-brand-darkgray">
                <img src="/logo.jpg" alt="Yuva Tech AI Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-bold text-lg tracking-wide text-white">
                Yuva Tech AI
              </span>
            </Link>
            <p className="text-sm text-brand-gray max-w-sm leading-relaxed">
              Deploy AI agents, business automations, and intelligent workflows that operate 24/7. Save time, reduce operating costs, and scale faster.
            </p>
            
            {/* Newsletter form */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Subscribe to AI insights</h4>
              <form onSubmit={handleSubscribe} className="relative max-w-sm flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-brand-card/80 border border-brand-darkgray focus:border-brand-primary rounded-lg py-2.5 pl-4 pr-12 text-sm text-white placeholder-brand-gray/60 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 p-1.5 bg-brand-primary hover:bg-brand-secondary text-white rounded-md transition-colors cursor-pointer"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                </button>
              </form>
              {subscribed && (
                <p className="text-xs text-brand-accent animate-fadeIn">Subscribed successfully! Thank you.</p>
              )}
            </div>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-5 tracking-wide">Marketplace</h4>
            <ul className="space-y-3">
              {footerLinks.marketplace.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-brand-gray hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-5 tracking-wide">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-brand-gray hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-5 tracking-wide">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-brand-gray hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-brand-darkgray/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-gray">
          <p>© {new Date().getFullYear()} Yuva Tech AI Automations. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
