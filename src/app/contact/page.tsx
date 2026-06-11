'use client';

import { useState } from 'react';
import { dbMock } from '@/lib/db-mock';
import { Mail, Phone, MapPin, Send, MessageSquare, Calendar, Check, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  // Contact Message form state
  const [msgName, setMsgName] = useState('');
  const [msgEmail, setMsgEmail] = useState('');
  const [msgText, setMsgText] = useState('');
  const [msgSent, setMsgSent] = useState(false);

  // Lead qualification form states
  const [leadStep, setLeadStep] = useState(0);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadType, setLeadType] = useState('saas');
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>([]);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // Booking states
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMsgSent(true);
    setMsgName('');
    setMsgEmail('');
    setMsgText('');
    setTimeout(() => setMsgSent(false), 4000);
  };

  const handleChallengeToggle = (challenge: string) => {
    if (selectedChallenges.includes(challenge)) {
      setSelectedChallenges(selectedChallenges.filter(x => x !== challenge));
    } else {
      setSelectedChallenges([...selectedChallenges, challenge]);
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dbMock.addLead({
      name: leadName,
      email: leadEmail,
      company: leadCompany,
      businessType: leadType,
      challenges: selectedChallenges,
      answers: { completedAt: new Date().toISOString() }
    });
    setLeadSubmitted(true);
    setLeadStep(4);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dbMock.addBooking({
      name: bookingName,
      email: bookingEmail,
      bookingDate,
      bookingTime,
      status: 'scheduled',
      formAnswers: { source: 'Contact Page Booking Widget' }
    });
    setBookingSuccess(true);
    setBookingName('');
    setBookingEmail('');
    setBookingDate('');
    setBookingTime('');
    setTimeout(() => setBookingSuccess(false), 4000);
  };

  const CHALLENGE_OPTIONS = [
    'Generating qualified leads & outreach',
    'Customer service wait times & drop-offs',
    'Manual data entry between CRM tables',
    'Answering phone calls and scheduling meetings',
    'Repetitive follow-up emails'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Get in Touch</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">Contact & Consultation</h1>
        <p className="text-brand-gray text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
          Have an inquiry? Send a general message, book a consultation call, or fill our operational audit form to qualify your lead.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left column: Contact Info & Message form */}
        <div className="lg:col-span-6 space-y-8">
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 space-y-6">
            <h3 className="text-lg font-bold text-white">Send a Message</h3>
            
            <form onSubmit={handleMessageSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Full Name</label>
                  <input
                    type="text"
                    required
                    value={msgName}
                    onChange={(e) => setMsgName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full bg-brand-bg border border-brand-darkgray focus:border-brand-primary rounded-xl py-2.5 px-3 text-xs text-white placeholder-brand-gray/50 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Email Address</label>
                  <input
                    type="email"
                    required
                    value={msgEmail}
                    onChange={(e) => setMsgEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-brand-bg border border-brand-darkgray focus:border-brand-primary rounded-xl py-2.5 px-3 text-xs text-white placeholder-brand-gray/50 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">How can we help?</label>
                <textarea
                  required
                  rows={4}
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  placeholder="Describe your automation goals..."
                  className="w-full bg-brand-bg border border-brand-darkgray focus:border-brand-primary rounded-xl py-2.5 px-3 text-xs text-white placeholder-brand-gray/50 focus:outline-none"
                />
              </div>

              <div className="flex justify-between items-center">
                {msgSent ? (
                  <p className="text-xs text-brand-accent animate-fadeIn">Thank you! Message dispatched successfully.</p>
                ) : (
                  <div />
                )}
                <button
                  type="submit"
                  className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  Send Message <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Quick contact details & WhatsApp */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-brand-darkgray/20 border border-brand-darkgray/60 rounded-xl p-4 flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand-primary shrink-0" />
              <div>
                <span className="text-[9px] text-brand-gray uppercase tracking-widest">Email</span>
                <span className="text-xs font-bold text-white block">hello@yuvatech.ai</span>
              </div>
            </div>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-darkgray/20 border border-brand-darkgray/60 hover:border-brand-accent/50 rounded-xl p-4 flex items-center gap-3 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 text-green-400 shrink-0" />
              <div>
                <span className="text-[9px] text-green-400 uppercase tracking-widest font-bold">WhatsApp Chat</span>
                <span className="text-xs font-bold text-white block">Start quick chat</span>
              </div>
            </a>
          </div>
        </div>

        {/* Right column: Lead qualification form & booking scheduler */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* Audit Questionnaire Quiz */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 space-y-6">
            <h3 className="text-lg font-bold text-white">Lead Qualification Audit</h3>
            
            {leadStep === 0 && (
              <div className="space-y-4">
                <p className="text-xs text-brand-gray font-light">Fill out this quick form. We prioritize bookings for qualified leads.</p>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full bg-brand-bg border border-brand-darkgray rounded-lg py-2.5 px-3 text-xs text-white"
                  />
                  <input
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="Work Email"
                    className="w-full bg-brand-bg border border-brand-darkgray rounded-lg py-2.5 px-3 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={leadCompany}
                    onChange={(e) => setLeadCompany(e.target.value)}
                    placeholder="Company Name"
                    className="w-full bg-brand-bg border border-brand-darkgray rounded-lg py-2.5 px-3 text-xs text-white"
                  />
                </div>
                <button
                  type="button"
                  disabled={!leadName || !leadEmail}
                  onClick={() => setLeadStep(1)}
                  className="w-full bg-brand-primary text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg cursor-pointer disabled:opacity-40"
                >
                  Continue Audit
                </button>
              </div>
            )}

            {leadStep === 1 && (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase text-brand-gray">What is your business type?</span>
                <div className="grid grid-cols-2 gap-2">
                  {['saas', 'ecommerce', 'agency', 'local'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setLeadType(type)}
                      className={`text-xs py-3.5 rounded-lg border transition-all cursor-pointer uppercase font-semibold ${
                        leadType === type
                          ? 'bg-brand-primary/10 border-brand-primary text-white'
                          : 'bg-brand-bg border-brand-darkgray text-brand-gray'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setLeadStep(0)} className="text-xs text-brand-gray">Back</button>
                  <button type="button" onClick={() => setLeadStep(2)} className="bg-brand-primary text-white text-xs font-bold py-2 px-4 rounded">Next</button>
                </div>
              </div>
            )}

            {leadStep === 2 && (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase text-brand-gray">Select your operational bottlenecks:</span>
                <div className="space-y-2">
                  {CHALLENGE_OPTIONS.map((opt) => {
                    const isChecked = selectedChallenges.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleChallengeToggle(opt)}
                        className={`w-full text-left text-xs py-2.5 px-3 rounded-lg border flex items-center justify-between transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-brand-primary/10 border-brand-primary text-white'
                            : 'bg-brand-bg border-brand-darkgray text-brand-gray'
                        }`}
                      >
                        <span>{opt}</span>
                        {isChecked && <Check className="w-4 h-4 text-brand-primary shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setLeadStep(1)} className="text-xs text-brand-gray">Back</button>
                  <button 
                    type="button" 
                    onClick={handleLeadSubmit} 
                    className="bg-brand-accent text-brand-bg text-xs font-bold py-2.5 px-5 rounded-lg"
                  >
                    Submit Audit Roadmap
                  </button>
                </div>
              </div>
            )}

            {leadStep === 4 && (
              <div className="text-center py-6 space-y-4">
                <div className="w-12 h-12 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center mx-auto text-brand-accent">
                  <Check className="w-6 h-6 animate-pulse" />
                </div>
                <h4 className="font-bold text-white text-base">Audit Submitted Successfully!</h4>
                <p className="text-xs text-brand-gray leading-relaxed max-w-xs mx-auto">
                  Our system analyzed your bottlenecks. Next, book your consultation call below. We will bring your blueprint schematic to the call.
                </p>
                <button
                  type="button"
                  onClick={() => setLeadStep(0)}
                  className="text-xs text-brand-gray hover:text-white underline"
                >
                  Edit Answers
                </button>
              </div>
            )}
          </div>

          {/* Calendly Booking Calendar Mock */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-primary animate-pulse" /> Book Live Consultation (Calendly)
            </h3>
            
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Name</label>
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Email</label>
                  <input
                    type="email"
                    required
                    value={bookingEmail}
                    onChange={(e) => setBookingEmail(e.target.value)}
                    placeholder="Work email"
                    className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Select Date</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white cursor-pointer"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray">Select Time</label>
                  <input
                    type="time"
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full bg-brand-bg border border-brand-darkgray rounded-xl py-2 px-3 text-xs text-white cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center">
                {bookingSuccess ? (
                  <p className="text-xs text-brand-accent">Meeting scheduled! Check inbox for calendar invites.</p>
                ) : (
                  <div />
                )}
                <button
                  type="submit"
                  className="w-full bg-brand-accent hover:bg-[#1ebbc5] text-brand-bg text-xs font-bold uppercase tracking-widest py-3 rounded-xl transition-all cursor-pointer"
                >
                  Confirm Meeting Slot
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
