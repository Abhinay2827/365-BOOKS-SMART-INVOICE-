import React, { useState } from 'react';
import { 
  Sparkles, 
  FileText, 
  ShieldCheck, 
  Wallet, 
  Building2, 
  Rocket, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  X, 
  Zap, 
  RefreshCw, 
  TrendingUp, 
  Check, 
  Clock, 
  ChevronRight,
  PieChart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Module } from '../types';

interface OnboardingTutorialProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToModule: (module: Module) => void;
}

export default function OnboardingTutorial({
  isOpen,
  onClose,
  onNavigateToModule
}: OnboardingTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      id: 'welcome',
      badge: 'Welcome to 365 Books',
      title: 'Business Control in One Place',
      subtitle: 'India\'s first all-in-one Business Super App for startups and SMEs.',
      icon: Sparkles,
      iconBg: 'bg-indigo-600 text-white',
      content: (
        <div className="space-y-6">
          <p className="text-sm text-slate-600 leading-relaxed">
            Stop juggling fragmented software for billing, tax filing, CA calls, bank loans, and investor reporting. 
            365 Books unifies your entire business operations into a single connected platform powered by an intelligent data flywheel.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl text-left">
              <Clock className="text-indigo-600 mb-2" size={24} />
              <h4 className="font-bold text-slate-900 text-xs">Save 15+ Hours/Month</h4>
              <p className="text-[11px] text-slate-500 mt-1">Automated e-invoicing, GST filing & bill scanning with AI OCR.</p>
            </div>
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-left">
              <ShieldCheck className="text-emerald-600 mb-2" size={24} />
              <h4 className="font-bold text-slate-900 text-xs">Zero GST Confusion</h4>
              <p className="text-[11px] text-slate-500 mt-1">GSTR-2B 2-way ITC matching & anti-notice tax safeguards.</p>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl text-left">
              <TrendingUp className="text-amber-600 mb-2" size={24} />
              <h4 className="font-bold text-slate-900 text-xs">Access Capital & VCs</h4>
              <p className="text-[11px] text-slate-500 mt-1">Instant invoice discounting loans & VC data room connectivity.</p>
            </div>
          </div>

          <div className="p-4 bg-slate-900 text-white rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-indigo-300">The 365 Books Data Flywheel</p>
              <p className="text-[11px] text-slate-300 mt-0.5">Every invoice created automatically powers your tax savings, credit limits, and investor metrics.</p>
            </div>
            <span className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-xl font-black shrink-0">6 Core Modules</span>
          </div>
        </div>
      )
    },
    {
      id: 'smart_invoice',
      badge: 'Core Module 1 of 6',
      module: Module.INVOICES,
      title: 'SmartInvoice',
      subtitle: 'Create GST-Compliant E-Invoices & Automate Receivables',
      icon: FileText,
      iconBg: 'bg-indigo-100 text-indigo-600',
      content: (
        <div className="space-y-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            Generate 100% compliant Indian Tax Invoices, Proforma Quotes, and Export Invoices in seconds.
            Get automatic E-Invoice IRN & QR codes directly from the NIC portal.
          </p>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-black text-slate-900">⚡ Key SmartInvoice Capabilities</span>
              <span className="text-[10px] font-bold text-indigo-600 uppercase">Auto-Sync Enabled</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-indigo-600 shrink-0" />
                <span>AI Prompt Invoice Builder & HSN/SAC code auto-lookup</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-indigo-600 shrink-0" />
                <span>One-click WhatsApp & Email invoice dispatch with UPI payment links</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-indigo-600 shrink-0" />
                <span>Automated payment reminders for unpaid & overdue client invoices</span>
              </li>
            </ul>
          </div>

          <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-2xl flex items-center gap-3">
            <Zap size={20} className="text-indigo-600 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-indigo-900">Flywheel Data Output: </span>
              <span className="text-indigo-700">When you send an invoice, sales turnover is pushed to <strong>GSTSaathi</strong> for tax filing and to <strong>CashBridge</strong> to instantly calculate your loan limit!</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'gst_saathi',
      badge: 'Core Module 2 of 6',
      module: Module.GST_SAATHI,
      title: 'GSTSaathi',
      subtitle: 'Automated GST Returns & GSTR-2B ITC Reconciliation',
      icon: ShieldCheck,
      iconBg: 'bg-emerald-100 text-emerald-600',
      content: (
        <div className="space-y-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            Eliminate GST notices and manual Excel matching. GSTSaathi automatically prepares GSTR-1, GSTR-3B, and performs 2-way GSTR-2B vendor reconciliation.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <span className="text-[10px] font-black uppercase text-emerald-700 block">Input Tax Credit (ITC)</span>
              <p className="text-lg font-black text-slate-900">GSTR-2B Matching</p>
              <p className="text-[11px] text-slate-600 mt-1">Never lose tax money due to supplier non-filing.</p>
            </div>
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <span className="text-[10px] font-black uppercase text-emerald-700 block">Anti-Notice Shield</span>
              <p className="text-lg font-black text-slate-900">Risk Audit Engine</p>
              <p className="text-[11px] text-slate-600 mt-1">Detects turnover discrepancies before government filing.</p>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3">
            <Zap size={20} className="text-emerald-600 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-emerald-900">Flywheel Data Output: </span>
              <span className="text-emerald-700">Reconciled GST returns feed verified turnover proof directly into <strong>TaxMitra</strong> and <strong>InvestorHub</strong>.</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'tax_mitra',
      badge: 'Core Module 3 of 6',
      module: Module.TAX_MITRA,
      title: 'TaxMitra AI',
      subtitle: 'Your 24/7 AI Chartered Accountant & Tax Saving Engine',
      icon: Sparkles,
      iconBg: 'bg-amber-100 text-amber-600',
      content: (
        <div className="space-y-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            Get personalized tax-saving strategies tailored for Indian SMEs and startups under Section 44ADA, Section 37(1), and TDS 26AS.
          </p>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-black text-slate-900">💡 Tax Optimization Features</span>
              <span className="text-[10px] font-bold text-amber-600 uppercase">CA Assisted</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-amber-600 shrink-0" />
                <span>Presumptive Tax calculation for professionals (Sec 44ADA)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-amber-600 shrink-0" />
                <span>Form 26AS / AIS TDS reconciliation to claim tax refunds</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-amber-600 shrink-0" />
                <span>Advance tax schedule calculator to avoid Section 234B/234C penalty</span>
              </li>
            </ul>
          </div>

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-3">
            <Zap size={20} className="text-amber-600 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-amber-900">Flywheel Data Output: </span>
              <span className="text-amber-800">Clean, compliant books optimize net profit margins, boosting valuation metrics shown in <strong>GrowthDesk</strong>.</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'cash_bridge',
      badge: 'Core Module 4 of 6',
      module: Module.LOANS,
      title: 'CashBridge',
      subtitle: 'Instant Invoice Discounting & Revenue-Based Capital',
      icon: Wallet,
      iconBg: 'bg-blue-100 text-blue-600',
      content: (
        <div className="space-y-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            Turn your unpaid GST invoices into instant cash flow! Unlock non-dilutive working capital up to 90% upfront without physical bank visits.
          </p>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold uppercase text-blue-600">Sample Instant Eligibility</p>
                <p className="text-xl font-black text-slate-900">₹15,00,000 Credit Limit</p>
              </div>
              <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-[10px] font-black uppercase">50+ RBI Lenders</span>
            </div>
            <p className="text-xs text-slate-600">
              Pre-approved based on your verified GST invoicing history in 365 Books. 1-click disbursal within 4 hours.
            </p>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-2xl flex items-center gap-3">
            <Zap size={20} className="text-blue-600 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-blue-900">Flywheel Data Output: </span>
              <span className="text-blue-800">Liquidity prevents cash crunches, enabling uninterrupted growth tracked live in <strong>GrowthDesk</strong>.</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'investor_hub',
      badge: 'Core Module 5 of 6',
      module: Module.INVESTOR_HUB,
      title: 'InvestorHub',
      subtitle: 'Startup Fundraising Suite, Cap Table & AI Pitch Deck',
      icon: Building2,
      iconBg: 'bg-purple-100 text-purple-600',
      content: (
        <div className="space-y-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            Manage your investor pipeline, Cap Table equity breakdown, Virtual Data Room, and generate AI Pitch Decks backed by real financial data.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-purple-50 border border-purple-200 rounded-2xl">
              <p className="text-xs font-black text-purple-900">Virtual Data Room</p>
              <p className="text-[11px] text-slate-600 mt-1">Share bank & GST verified financials securely with angel investors & VCs.</p>
            </div>
            <div className="p-3 bg-purple-50 border border-purple-200 rounded-2xl">
              <p className="text-xs font-black text-purple-900">AI Pitch Deck Builder</p>
              <p className="text-[11px] text-slate-600 mt-1">Generates investor-ready 5-slide pitch decks powered by Gemini AI.</p>
            </div>
          </div>

          <div className="p-3 bg-purple-50 border border-purple-200 rounded-2xl flex items-center gap-3">
            <Zap size={20} className="text-purple-600 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-purple-900">Flywheel Data Output: </span>
              <span className="text-purple-800">Live invoicing & MoM growth figures auto-update your VC reporting portal without manual spreadsheets.</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'growth_desk',
      badge: 'Core Module 6 of 6',
      module: Module.GROWTH_DESK,
      title: 'GrowthDesk',
      subtitle: 'Executive Business Intelligence & OKR Tracking',
      icon: Rocket,
      iconBg: 'bg-rose-100 text-rose-600',
      content: (
        <div className="space-y-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            Track your high-level business velocity, MoM revenue targets, sales team quotas, and strategic OKR goals in real-time.
          </p>

          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black text-slate-900">Q1 Growth Trajectory</span>
              <span className="text-xs font-black text-emerald-600">+22.4% MoM</span>
            </div>
            <div className="w-full bg-rose-200 h-2 rounded-full overflow-hidden">
              <div className="bg-rose-600 h-full w-[78%]" />
            </div>
            <p className="text-[11px] text-slate-600">78% of Q1 revenue goal achieved (₹12,45,600 / ₹16,00,000 target).</p>
          </div>

          <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-3">
            <Zap size={20} className="text-rose-600 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-rose-900">Flywheel Data Output: </span>
              <span className="text-rose-800">Growth insights highlight market opportunities and feed back into setting new revenue goals for <strong>SmartInvoice</strong>.</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'flywheel_summary',
      badge: 'The Connected Experience',
      title: 'Business Control in One Place',
      subtitle: 'See how the 365 Books Data Flywheel operates synchronously',
      icon: RefreshCw,
      iconBg: 'bg-gradient-to-r from-indigo-600 to-emerald-600 text-white',
      content: (
        <div className="space-y-6">
          <p className="text-sm text-slate-600 leading-relaxed">
            By unifying invoicing, GST tax compliance, loans, and investor reporting, 365 Books creates a self-reinforcing flywheel for your company:
          </p>

          {/* Interactive Flywheel Loop Visual */}
          <div className="p-4 bg-slate-900 text-white rounded-3xl space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">Connected Data Loop</span>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-full font-bold">Real-Time Sync</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left text-xs">
              <div className="p-2.5 bg-slate-800/80 border border-slate-700 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-indigo-400 uppercase">1. Invoicing</span>
                <p className="font-bold text-white text-[11px]">SmartInvoice</p>
                <p className="text-[10px] text-slate-400">Capture sales & client billing</p>
              </div>
              <div className="p-2.5 bg-slate-800/80 border border-slate-700 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-emerald-400 uppercase">2. Tax Compliance</span>
                <p className="font-bold text-white text-[11px]">GSTSaathi & TaxMitra</p>
                <p className="text-[10px] text-slate-400">Reconcile ITC & save tax</p>
              </div>
              <div className="p-2.5 bg-slate-800/80 border border-slate-700 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-blue-400 uppercase">3. Working Capital</span>
                <p className="font-bold text-white text-[11px]">CashBridge</p>
                <p className="text-[10px] text-slate-400">Discount invoices for 90% cash</p>
              </div>
              <div className="p-2.5 bg-slate-800/80 border border-slate-700 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-purple-400 uppercase">4. Investor Capital</span>
                <p className="font-bold text-white text-[11px]">InvestorHub</p>
                <p className="text-[10px] text-slate-400">Showcase growth to VCs</p>
              </div>
              <div className="p-2.5 bg-slate-800/80 border border-slate-700 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-rose-400 uppercase">5. Scale Velocity</span>
                <p className="font-bold text-white text-[11px]">GrowthDesk</p>
                <p className="text-[10px] text-slate-400">Track OKRs & team quotas</p>
              </div>
              <div className="p-2.5 bg-indigo-950/80 border border-indigo-700 rounded-xl space-y-1 flex flex-col justify-center items-center text-center">
                <Sparkles size={18} className="text-indigo-400 mb-0.5" />
                <p className="font-black text-indigo-200 text-[11px]">365 Books Hub</p>
                <p className="text-[9px] text-indigo-300">100% Control</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-xs font-black text-emerald-950">You're ready to explore 365 Books!</p>
              <p className="text-[11px] text-emerald-700">Jump directly into any module or start with your central Business Dashboard.</p>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-xs shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 transition-colors shrink-0"
            >
              Get Started →
            </button>
          </div>
        </div>
      )
    }
  ];

  if (!isOpen) return null;

  const currentStepData = steps[currentStep];
  const IconComponent = currentStepData.icon;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden my-8"
        >
          {/* Header Bar */}
          <div className="px-6 py-5 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-2xl ${currentStepData.iconBg} shadow-sm`}>
                <IconComponent size={20} />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                  {currentStepData.badge}
                </span>
                <h3 className="text-lg font-black text-slate-900 tracking-tight mt-0.5">
                  {currentStepData.title}
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors"
              title="Close Tutorial"
            >
              <X size={20} />
            </button>
          </div>

          {/* Subtitle */}
          <div className="px-6 py-2.5 bg-indigo-600 text-white text-xs font-bold flex justify-between items-center">
            <span>{currentStepData.subtitle}</span>
            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-mono">
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>

          {/* Body Content */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {currentStepData.content}
          </div>

          {/* Footer Navigation Controls */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Step Indicators */}
            <div className="flex items-center gap-1.5">
              {steps.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentStep(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentStep 
                      ? 'w-6 bg-indigo-600' 
                      : idx < currentStep 
                      ? 'w-2 bg-indigo-300' 
                      : 'w-2 bg-slate-200'
                  }`}
                  title={`Go to step ${idx + 1}`}
                />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {currentStepData.module && (
                <button
                  onClick={() => {
                    onNavigateToModule(currentStepData.module!);
                    onClose();
                  }}
                  className="px-3.5 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-xl font-bold text-xs transition-colors flex items-center gap-1"
                >
                  Try Module <ChevronRight size={14} />
                </button>
              )}

              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl font-bold text-xs transition-colors flex items-center gap-1"
                >
                  <ArrowLeft size={14} /> Back
                </button>
              )}

              {currentStep < steps.length - 1 ? (
                <button
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  className="btn-primary py-2 px-5 text-xs font-black uppercase tracking-wider flex items-center gap-1.5"
                >
                  Next Step <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  onClick={onClose}
                  className="px-5 py-2 bg-emerald-600 text-white rounded-xl font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 transition-colors flex items-center gap-1.5"
                >
                  Finish Tour <Check size={14} />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
