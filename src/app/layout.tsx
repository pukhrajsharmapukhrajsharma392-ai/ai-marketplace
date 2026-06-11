import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Particles from '@/components/ui/Particles';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-outfit'
});

export const metadata: Metadata = {
  title: 'Yuva Tech AI Automations - Automate Your Business With AI',
  description: 'Deploy AI Agents, business automations, and intelligent workflows that work 24/7. Save time, reduce operating costs, and scale faster.',
  keywords: 'AI, Automation, AI Agents, CRM Integration, WhatsApp AI, Next.js, Stripe, Razorpay',
  authors: [{ name: 'Yuva Tech AI' }]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full bg-brand-bg text-white flex flex-col font-sans selection:bg-brand-primary/30 selection:text-white">
        {/* Floating gradient circles in background */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-primary/10 blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-accent/5 blur-[120px] animate-pulse-slow" />
        </div>

        {/* Canvas background animations */}
        <Particles />

        <Navbar />
        
        {/* Nav offset spacing */}
        <main className="flex-grow pt-20 relative z-10 flex flex-col">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}
