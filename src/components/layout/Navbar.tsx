'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight, Bot, Cpu } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Marketplace', href: '/marketplace' },
    { label: 'AI Agents', href: '/agents' },
    { label: 'Services', href: '/services' },
    { label: 'Integrations', href: '/integrations' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform border border-brand-darkgray">
              <img src="/logo.jpg" alt="Yuva Tech AI Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white group-hover:text-brand-accent transition-colors">
              Yuva Tech AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-brand-gray hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-xs font-semibold uppercase tracking-wider text-brand-gray hover:text-white py-2 px-3 border border-transparent hover:border-brand-darkgray rounded-lg transition-all"
            >
              Dashboard
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-emerald-400 hover:to-teal-500 px-5 py-3 rounded-lg shadow-lg shadow-emerald-950/40 glow-btn"
            >
              Book Consult <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="/dashboard"
              className="text-xs font-semibold text-brand-gray hover:text-white px-2 py-1 rounded"
            >
              Dashboard
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-brand-gray hover:text-white hover:bg-brand-darkgray focus:outline-none transition-colors"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-b border-brand-darkgray bg-brand-bg/95 backdrop-blur-lg animate-fadeIn">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-lg text-base font-medium text-brand-gray hover:text-white hover:bg-brand-darkgray transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 px-3 flex flex-col gap-3">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-2 text-center text-sm font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand-primary to-brand-secondary py-3.5 rounded-lg shadow-lg shadow-emerald-950/40"
              >
                Book Free Consultation <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
