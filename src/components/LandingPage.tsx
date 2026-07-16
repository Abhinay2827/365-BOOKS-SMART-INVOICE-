import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Zap, Receipt, FileText, QrCode, Lock, Users, Star, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LandingPageProps {
  onLaunchApp: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export default function LandingPage({ onLaunchApp, onOpenAuth }: LandingPageProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-slate-100 flex flex-col font-sans">
      {/* Navigation Topbar */}
      <nav className="h-20 border-b border-slate-800/80 px-4 sm:px-6 lg:px-12 flex items-center justify-between sticky top-0 bg-[#0A0A0F]/90 backdrop-blur-md z-40">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-white text-xs sm:text-sm shadow-lg shadow-indigo-600/40 shrink-0">
            365
          </div>
          <div>
            <span className="font-black text-lg sm:text-xl tracking-tight text-white block leading-tight">365 Books</span>
            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-indigo-400 block -mt-0.5">Smart Invoice</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Success Stories</a>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button 
            onClick={() => onOpenAuth('login')}
            className="hidden sm:inline-block px-3 sm:px-4 py-2 text-xs font-black uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={onLaunchApp}
            className="px-3.5 sm:px-5 py-2 sm:py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-1.5 sm:gap-2"
          >
            <span>Launch Dashboard</span> <ArrowRight size={14} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6 lg:px-12 max-w-7xl mx-auto text-center space-y-8 relative">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-950/60 border border-indigo-800/50 rounded-full text-indigo-300 text-xs font-black uppercase tracking-widest">
          <Sparkles size={14} className="text-indigo-400" /> AI-Powered GST Billing & Accounting for India
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none max-w-5xl mx-auto">
          Invoicing, GST & Accounting. <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
            Automated by AI.
          </span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
          Create GST compliant tax invoices, send instantly via WhatsApp, scan expense bills with AI OCR, and reconcile GSTR-1 & 3B returns in minutes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button 
            onClick={onLaunchApp}
            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-sm uppercase tracking-wider shadow-2xl shadow-indigo-600/50 transition-all flex items-center justify-center gap-3"
          >
            Try Interactive Live Demo <ArrowRight size={18} />
          </button>
          <button 
            onClick={() => onOpenAuth('signup')}
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 rounded-2xl font-black text-sm uppercase tracking-wider transition-all"
          >
            Create Free Account
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 text-left">
          <div className="p-8 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
              <Sparkles size={24} />
            </div>
            <h3 className="text-lg font-black text-white tracking-tight">AI Invoice Generator</h3>
            <p className="text-slate-400 text-xs font-medium leading-relaxed">
              Type plain text prompt like "Invoice Tata for 50k SEO services" and our AI populates line items, SAC code 998312, and 18% GST instantly.
            </p>
          </div>

          <div className="p-8 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
              <Receipt size={24} />
            </div>
            <h3 className="text-lg font-black text-white tracking-tight">GST & E-Invoice Compliance</h3>
            <p className="text-slate-400 text-xs font-medium leading-relaxed">
              Auto-calculate CGST, SGST, IGST, auto-generate E-Invoice IRN with QR code, and export clean GSTR-1 JSON for portal filing.
            </p>
          </div>

          <div className="p-8 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
              <Zap size={24} />
            </div>
            <h3 className="text-lg font-black text-white tracking-tight">AI OCR Bill Reader</h3>
            <p className="text-slate-400 text-xs font-medium leading-relaxed">
              Scan purchase bills & receipts to auto-extract vendor details, GST Input Tax Credit (ITC), and TDS deductions without manual entry.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto text-center space-y-12 w-full">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Simple, Transparent Pricing</h2>
          <p className="text-slate-400 text-sm max-w-lg mx-auto font-medium">
            Start with our Free tier. Upgrade as your business scales.
          </p>

          <div className="inline-flex items-center gap-3 p-1.5 bg-slate-900 border border-slate-800 rounded-2xl">
            <button 
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                billingCycle === 'monthly' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                billingCycle === 'yearly' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {/* Free Tier */}
          <div className="p-8 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-6">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-indigo-400">Starter / Freelancer</p>
              <h3 className="text-3xl font-black text-white mt-2">₹0 <span className="text-xs text-slate-500 font-normal">/ month</span></h3>
              <p className="text-xs text-slate-400 mt-2 font-medium">For micro businesses & freelancers getting started.</p>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 font-medium">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> Up to 25 Invoices / month</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> Auto GST Tax Calculations</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> WhatsApp & PDF Export</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> Customer Management</li>
            </ul>
            <button 
              onClick={onLaunchApp}
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all"
            >
              Start Free
            </button>
          </div>

          {/* Growth Pro Tier */}
          <div className="p-8 bg-indigo-950/80 border-2 border-indigo-500 rounded-3xl space-y-6 relative shadow-2xl shadow-indigo-900/50">
            <span className="absolute -top-3 right-6 bg-indigo-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest">
              Most Popular
            </span>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-indigo-400">SME & Agency Pro</p>
              <h3 className="text-3xl font-black text-white mt-2">
                ₹{billingCycle === 'yearly' ? '399' : '499'} <span className="text-xs text-slate-400 font-normal">/ month</span>
              </h3>
              <p className="text-xs text-indigo-200 mt-2 font-medium">For growing businesses needing full AI & GST filing.</p>
            </div>
            <ul className="space-y-3 text-xs text-slate-200 font-medium">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> Unlimited Invoices & Estimates</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> AI Prompt Invoice Generator</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> AI OCR Receipt & Expense Reader</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> GSTR-1 & 3B Auto Filing JSON</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> UPI QR Code Payment Links</li>
            </ul>
            <button 
              onClick={onLaunchApp}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-600/40 transition-all"
            >
              Get Started Pro
            </button>
          </div>

          {/* Enterprise Tier */}
          <div className="p-8 bg-slate-900/60 border border-slate-800 rounded-3xl space-y-6">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-purple-400">Enterprise & CA Firms</p>
              <h3 className="text-3xl font-black text-white mt-2">
                ₹{billingCycle === 'yearly' ? '1,199' : '1,499'} <span className="text-xs text-slate-500 font-normal">/ month</span>
              </h3>
              <p className="text-xs text-slate-400 mt-2 font-medium">Multi-user RBAC for large teams & accounting firms.</p>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 font-medium">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> Everything in Pro</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> Multi-User Team Roles & RBAC</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> E-Invoice IRN & E-Way Bill API</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0" /> Dedicated CA Support Manager</li>
            </ul>
            <button 
              onClick={onLaunchApp}
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all"
            >
              Contact Enterprise
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 py-8 px-6 lg:px-12 text-center text-xs text-slate-500">
        <p>© 2026 365 Books Smart Invoice · PixelIQ Innovation. Made for Indian Businesses.</p>
      </footer>
    </div>
  );
}
