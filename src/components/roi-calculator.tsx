'use client';

import { useState } from 'react';
import { Sparkles, ArrowRight, DollarSign, Clock, TrendingUp } from 'lucide-react';

export default function RoiCalculator() {
  const [employees, setEmployees] = useState(5);
  const [hourlyWage, setHourlyWage] = useState(500); // in Rupees
  const [manualHours, setManualHours] = useState(15);
  const [automationRate, setAutomationRate] = useState(70);

  // Calculations
  const totalWeeklyHours = employees * manualHours;
  const weeklyHoursSaved = totalWeeklyHours * (automationRate / 100);
  const monthlyHoursSaved = weeklyHoursSaved * 4.33;
  const yearlyHoursSaved = weeklyHoursSaved * 52;

  const weeklySavings = weeklyHoursSaved * hourlyWage;
  const monthlySavings = weeklySavings * 4.33;
  const yearlySavings = weeklySavings * 52;

  // Implementation cost simulation
  const implementationCost = monthlySavings * 0.8 < 15000 ? 9999 : monthlySavings * 0.8 < 35000 ? 24999 : 49999;
  const netFirstYearSavings = yearlySavings - implementationCost;
  const paybackPeriodDays = Math.round((implementationCost / (monthlySavings / 30)));
  const roiPercentage = Math.round((netFirstYearSavings / implementationCost) * 100);

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
      {/* Background highlight */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-brand-primary/10 blur-3xl rounded-full pointer-events-none" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Sliders Input */}
        <div className="space-y-8">
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold text-brand-gray">Employees Doing Manual Work</label>
              <span className="text-lg font-bold text-white bg-brand-darkgray/80 px-3 py-1 rounded-md border border-white/5">{employees}</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              value={employees}
              onChange={(e) => setEmployees(parseInt(e.target.value))}
              className="w-full h-2 bg-brand-darkgray rounded-lg appearance-none cursor-pointer accent-brand-primary"
            />
            <div className="flex justify-between text-xs text-brand-gray/50 mt-1.5">
              <span>1 emp</span>
              <span>50 emp</span>
              <span>100 emp</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold text-brand-gray">Average Hourly Wage (₹)</label>
              <span className="text-lg font-bold text-white bg-brand-darkgray/80 px-3 py-1 rounded-md border border-white/5">₹{hourlyWage}</span>
            </div>
            <input
              type="range"
              min="200"
              max="5000"
              step="50"
              value={hourlyWage}
              onChange={(e) => setHourlyWage(parseInt(e.target.value))}
              className="w-full h-2 bg-brand-darkgray rounded-lg appearance-none cursor-pointer accent-brand-primary"
            />
            <div className="flex justify-between text-xs text-brand-gray/50 mt-1.5">
              <span>₹200/hr</span>
              <span>₹2,500/hr</span>
              <span>₹5,000/hr</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold text-brand-gray">Manual Hours Spent / Week per Employee</label>
              <span className="text-lg font-bold text-white bg-brand-darkgray/80 px-3 py-1 rounded-md border border-white/5">{manualHours} hrs</span>
            </div>
            <input
              type="range"
              min="1"
              max="40"
              value={manualHours}
              onChange={(e) => setManualHours(parseInt(e.target.value))}
              className="w-full h-2 bg-brand-darkgray rounded-lg appearance-none cursor-pointer accent-brand-primary"
            />
            <div className="flex justify-between text-xs text-brand-gray/50 mt-1.5">
              <span>1 hr</span>
              <span>20 hrs</span>
              <span>40 hrs</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold text-brand-gray">Estimated Automation Rate (%)</label>
              <span className="text-lg font-bold text-brand-accent bg-brand-darkgray/80 px-3 py-1 rounded-md border border-white/5">{automationRate}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={automationRate}
              onChange={(e) => setAutomationRate(parseInt(e.target.value))}
              className="w-full h-2 bg-brand-darkgray rounded-lg appearance-none cursor-pointer accent-brand-accent"
            />
            <div className="flex justify-between text-xs text-brand-gray/50 mt-1.5">
              <span>10% (Basic)</span>
              <span>50% (Standard)</span>
              <span>100% (Full AI)</span>
            </div>
          </div>
        </div>

        {/* Results Output */}
        <div className="flex flex-col justify-between bg-brand-bg/50 border border-brand-darkgray/60 rounded-xl p-6 relative">
          
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-accent flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-spin-slow" /> Estimated Savings
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-brand-darkgray/40 border border-white/5 rounded-lg p-4">
                <span className="text-xs text-brand-gray block mb-1">Hours Saved / Month</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-primary" />
                  <span className="text-xl font-bold text-white">{Math.round(monthlyHoursSaved)} hrs</span>
                </div>
              </div>
              
              <div className="bg-brand-darkgray/40 border border-white/5 rounded-lg p-4">
                <span className="text-xs text-brand-gray block mb-1">Monthly Cost Savings</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-semibold text-brand-accent">₹</span>
                  <span className="text-xl font-bold text-white">{Math.round(monthlySavings).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 border border-brand-primary/20 rounded-xl p-5 text-center">
              <span className="text-xs font-semibold text-brand-gray uppercase tracking-widest block mb-1">Yearly Savings projection</span>
              <span className="text-4xl font-extrabold text-white text-gradient">
                ₹{Math.round(yearlySavings).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="border border-brand-darkgray rounded-lg py-2">
                <span className="text-brand-gray block mb-0.5">ROI</span>
                <span className="font-bold text-white text-sm">+{roiPercentage}%</span>
              </div>
              <div className="border border-brand-darkgray rounded-lg py-2">
                <span className="text-brand-gray block mb-0.5">Payback</span>
                <span className="font-bold text-brand-accent text-sm">{paybackPeriodDays} Days</span>
              </div>
              <div className="border border-brand-darkgray rounded-lg py-2">
                <span className="text-brand-gray block mb-0.5">Est. Setup</span>
                <span className="font-bold text-white text-sm">₹{implementationCost.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-brand-darkgray/40 pt-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-accent animate-bounce" />
              <span className="text-xs text-brand-gray leading-tight">Scale your team with a custom AI Workforce</span>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-accent hover:text-white transition-colors"
            >
              Get Started <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          
        </div>
        
      </div>
    </div>
  );
}
