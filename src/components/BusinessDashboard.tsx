import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  ShieldCheck, 
  Sparkles, 
  Wallet, 
  Building2, 
  Rocket, 
  ArrowRight, 
  Clock, 
  AlertCircle, 
  TrendingUp, 
  CheckCircle2, 
  Calendar, 
  Percent, 
  RefreshCw, 
  Users, 
  Zap, 
  Receipt, 
  Tag, 
  CreditCard, 
  BarChart2, 
  Building, 
  ChevronRight,
  Send,
  HelpCircle,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Module } from '../types';
import { generateFlywheelInsights } from '../services/geminiService';

interface BusinessDashboardProps {
  onNavigate: (module: Module) => void;
  onOpenTutorial: () => void;
}

export default function BusinessDashboard({ onNavigate, onOpenTutorial }: BusinessDashboardProps) {
  const [flywheelInsights, setFlywheelInsights] = useState<any[]>([]);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');

  // Business state metrics
  const businessData = {
    revenue: '₹12,45,600',
    uncollected: '₹1,78,450',
    itc: '₹1,24,500',
    creditLimit: '₹15,00,000',
    vcViews: '12 VCs'
  };

  useEffect(() => {
    // Initial default flywheel insights
    loadInsights();
  }, []);

  const loadInsights = async () => {
    setIsLoadingInsights(true);
    try {
      const results = await generateFlywheelInsights(businessData);
      setFlywheelInsights(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingInsights(false);
    }
  };

  const filteredInsights = filterType === 'all' 
    ? flywheelInsights 
    : flywheelInsights.filter(i => i.type === filterType);

  return (
    <div className="space-y-6">
      {/* Onboarding Banner Callout */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 rounded-[28px] p-5 sm:p-6 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-indigo-700/50">
        <div className="z-10 space-y-1 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 rounded-full text-[10px] font-black uppercase tracking-wider">
              Guided Experience
            </span>
            <span className="text-xs text-indigo-200 font-bold">Business Control in One Place</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black tracking-tight text-white">
            Discover How 365 Books Connects Your Invoices, Taxes, Capital & VCs
          </h3>
          <p className="text-xs text-indigo-100/90 leading-relaxed">
            See how data flows seamlessly between SmartInvoice, GSTSaathi, TaxMitra, CashBridge, InvestorHub & GrowthDesk to save 15+ hrs/month.
          </p>
        </div>
        <button
          onClick={onOpenTutorial}
          className="z-10 shrink-0 px-5 py-3 bg-white text-indigo-900 hover:bg-indigo-50 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all"
        >
          <Play size={14} className="fill-indigo-900" />
          Start Onboarding Tour
        </button>
        {/* Background Decorative Accent */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Main Top Bento Grid */}
      <div className="grid grid-cols-12 gap-4 sm:gap-6">
        {/* 1. Net Revenue & Financial Snapshot Bento */}
        <div className="col-span-12 lg:col-span-8 card-brutal p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Net Revenue (Q1 FY27)</span>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">Audited GST</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter">₹12,45,600</h2>
            </div>
            <div className="bento-badge bg-emerald-100 text-emerald-800 flex items-center gap-1">
              <TrendingUp size={12} /> +22.4% MoM Growth
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-6 sm:mt-8 pt-6 border-t border-slate-100">
            <div className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onNavigate(Module.INVOICES)}>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
                Outstanding <ChevronRight size={10} />
              </p>
              <p className="text-lg sm:text-xl font-black text-amber-600">₹1,78,450</p>
              <p className="text-[10px] text-slate-400 font-medium">3 invoices overdue</p>
            </div>
            <div className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onNavigate(Module.GST_SAATHI)}>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
                ITC Credit (GSTR-2B) <ChevronRight size={10} />
              </p>
              <p className="text-lg sm:text-xl font-black text-emerald-600">₹1,24,500</p>
              <p className="text-[10px] text-emerald-600 font-medium">100% matched</p>
            </div>
            <div className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onNavigate(Module.LOANS)}>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
                Loan Limit <ChevronRight size={10} />
              </p>
              <p className="text-lg sm:text-xl font-black text-blue-600">₹15,00,000</p>
              <p className="text-[10px] text-blue-600 font-medium">Pre-approved</p>
            </div>
            <div className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onNavigate(Module.INVESTOR_HUB)}>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
                VC Interest <ChevronRight size={10} />
              </p>
              <p className="text-lg sm:text-xl font-black text-indigo-600">12 VCs</p>
              <p className="text-[10px] text-slate-400 font-medium">Viewing Data Room</p>
            </div>
          </div>
        </div>

        {/* 2. GST & Tax Compliance Status Bento */}
        <div className="col-span-12 lg:col-span-4 bg-indigo-600 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 text-white flex flex-col justify-between overflow-hidden relative shadow-xl shadow-indigo-200 min-h-[240px]">
          <div className="z-10">
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center gap-2">
                <ShieldCheck size={20} />
                <h3 className="text-lg font-black uppercase tracking-tight">GST & Tax Health</h3>
              </div>
              <span className="px-2.5 py-0.5 bg-emerald-400/20 text-emerald-200 text-[10px] font-black rounded-full border border-emerald-400/30">
                98% Excellent
              </span>
            </div>
            <p className="text-indigo-100 text-xs font-medium">GSTR-1, 3B & 2B Auto-Reconciliation</p>
          </div>

          <div className="z-10 py-3 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-indigo-200">GSTR-1 Due Date:</span>
              <span className="font-bold text-white">July 11, 2026 (In 9 days)</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-indigo-200">GSTR-3B Status:</span>
              <span className="font-bold text-emerald-300 flex items-center gap-1">
                <CheckCircle2 size={12} /> Ready to file
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-indigo-200">e-Invoicing IRN:</span>
              <span className="font-bold text-white">Generated (100%)</span>
            </div>
          </div>

          <button 
            onClick={() => onNavigate(Module.GST_SAATHI)}
            className="z-10 w-full py-3 bg-white text-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-1"
          >
            Open GST Saathi Hub →
          </button>
        </div>
      </div>

      {/* 3. Five Core Metrics Strip (Outstanding, Tax Deadlines, GST Status, Loans, Investor Status) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Outstanding Invoices Card */}
        <div className="card-brutal p-5 space-y-3 bg-white hover:border-amber-300 transition-all">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              Invoicing
            </span>
            <span className="text-xs text-slate-400 font-mono">INV Hub</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Outstanding Invoices</p>
            <h4 className="text-xl font-black text-slate-900 mt-0.5">₹1,78,450</h4>
            <p className="text-[11px] text-amber-600 font-medium mt-1">3 Overdue (MedNova, Redback)</p>
          </div>
          <button 
            onClick={() => onNavigate(Module.INVOICES)}
            className="w-full py-1.5 bg-slate-50 hover:bg-amber-50 text-amber-700 text-[11px] font-bold rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-1"
          >
            Send Reminders <ArrowRight size={12} />
          </button>
        </div>

        {/* Upcoming Tax Deadlines Card */}
        <div className="card-brutal p-5 space-y-3 bg-white hover:border-indigo-300 transition-all">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
              Tax Mitra
            </span>
            <span className="text-xs text-indigo-600 font-bold">Upcoming</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Upcoming Tax Deadlines</p>
            <h4 className="text-xl font-black text-slate-900 mt-0.5">3 Deadlines</h4>
            <p className="text-[11px] text-slate-600 mt-1">GSTR-1 (Jul 11) • TDS (Jul 7)</p>
          </div>
          <button 
            onClick={() => onNavigate(Module.TAX_MITRA)}
            className="w-full py-1.5 bg-slate-50 hover:bg-indigo-50 text-indigo-700 text-[11px] font-bold rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-1"
          >
            View Tax Calendar <ArrowRight size={12} />
          </button>
        </div>

        {/* GST Compliance Status Card */}
        <div className="card-brutal p-5 space-y-3 bg-white hover:border-emerald-300 transition-all">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              GST Saathi
            </span>
            <span className="text-xs text-emerald-600 font-bold">Compliant</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">GST Compliance Status</p>
            <h4 className="text-xl font-black text-slate-900 mt-0.5">GSTR-2B Synced</h4>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">₹1,24,500 Full ITC Claimed</p>
          </div>
          <button 
            onClick={() => onNavigate(Module.GST_SAATHI)}
            className="w-full py-1.5 bg-slate-50 hover:bg-emerald-50 text-emerald-700 text-[11px] font-bold rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-1"
          >
            Reconcile 2B <ArrowRight size={12} />
          </button>
        </div>

        {/* Recent Loan Eligibility Card */}
        <div className="card-brutal p-5 space-y-3 bg-white hover:border-blue-300 transition-all">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              CashBridge
            </span>
            <span className="text-xs text-blue-600 font-bold">Pre-Approved</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Loan On Invoice</p>
            <h4 className="text-xl font-black text-slate-900 mt-0.5">₹15,00,000</h4>
            <p className="text-[11px] text-blue-600 font-medium mt-1">90% Upfront Cash in 4 Hrs</p>
          </div>
          <button 
            onClick={() => onNavigate(Module.LOANS)}
            className="w-full py-1.5 bg-slate-50 hover:bg-blue-50 text-blue-700 text-[11px] font-bold rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-1"
          >
            Get Instant Cash <ArrowRight size={12} />
          </button>
        </div>

        {/* Investor Connection Status Card */}
        <div className="card-brutal p-5 space-y-3 bg-slate-900 text-white hover:border-purple-500 transition-all">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-wider text-purple-300 bg-purple-900/50 px-2 py-0.5 rounded-full border border-purple-700">
              InvestorHub
            </span>
            <span className="text-xs text-purple-300 font-bold">Active VCs</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400">Investor Connection</p>
            <h4 className="text-xl font-black text-white mt-0.5">3 Term Sheets</h4>
            <p className="text-[11px] text-purple-300 font-medium mt-1">12 VC views on Data Room</p>
          </div>
          <button 
            onClick={() => onNavigate(Module.INVESTOR_HUB)}
            className="w-full py-1.5 bg-purple-950 hover:bg-purple-900 text-purple-200 text-[11px] font-bold rounded-xl border border-purple-800 transition-colors flex items-center justify-center gap-1"
          >
            Manage Pitch & Cap <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* 4. Actionable AI Insights Leveraging the Data Flywheel */}
      <div className="card-brutal p-6 sm:p-8 space-y-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-indigo-900/60 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles size={20} className="text-indigo-400" />
              <h3 className="text-xl font-black tracking-tight text-white">
                Data Flywheel & AI Insights Engine
              </h3>
              <span className="px-2.5 py-0.5 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-black uppercase rounded-full">
                Gemini AI
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Real-time actionable optimizations created by connected data flowing across your billing, tax returns, credit, and investor modules.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadInsights}
              disabled={isLoadingInsights}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-lg disabled:opacity-50"
            >
              <RefreshCw size={14} className={isLoadingInsights ? 'animate-spin' : ''} />
              {isLoadingInsights ? 'Scanning Flywheel...' : 'Run Gemini AI Scan'}
            </button>
          </div>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-[11px] text-slate-400 font-bold uppercase mr-1">Filter:</span>
          {[
            { id: 'all', label: 'All Insights' },
            { id: 'opportunity', label: 'Cash & Loans' },
            { id: 'tax_saving', label: 'Tax Savings' },
            { id: 'growth', label: 'Growth & VCs' },
            { id: 'compliance', label: 'Compliance' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                filterType === f.id 
                  ? 'bg-indigo-500 text-white' 
                  : 'bg-slate-800/80 text-slate-400 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Insights Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredInsights.map((insight, idx) => (
              <motion.div
                key={insight.id || idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="p-5 bg-slate-800/80 border border-slate-700/80 hover:border-indigo-500/80 rounded-2xl space-y-3 flex flex-col justify-between transition-all"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-indigo-300 bg-indigo-900/60 border border-indigo-700/50 px-2.5 py-1 rounded-full">
                      {insight.sourceModule}
                    </span>
                    {insight.impactValue && (
                      <span className="text-xs font-black text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2.5 py-0.5 rounded-full">
                        {insight.impactValue}
                      </span>
                    )}
                  </div>

                  <h4 className="font-bold text-white text-sm">
                    {insight.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {insight.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-700/50 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">365 Flywheel Action</span>
                  <button
                    onClick={() => onNavigate(insight.targetModule as Module || Module.INVOICES)}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1 shadow-md"
                  >
                    {insight.actionText || 'Take Action'} <ArrowRight size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* 5. Quick Links & Module Shortcuts Grid */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              All Modules & Quick Actions
            </h3>
            <p className="text-xs text-slate-500">
              Instant access to your complete business operating suite.
            </p>
          </div>
          <button 
            onClick={onOpenTutorial}
            className="text-xs text-indigo-600 font-bold hover:underline flex items-center gap-1"
          >
            <HelpCircle size={14} /> How modules connect
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { id: Module.INVOICES, label: 'SmartInvoice', desc: 'Billing & IRNs', icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-100' },
            { id: Module.GST_SAATHI, label: 'GST Saathi', desc: 'Returns & 2B', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100' },
            { id: Module.TAX_MITRA, label: 'Tax Mitra', desc: 'AI CA Advisor', icon: Sparkles, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100' },
            { id: Module.LOANS, label: 'CashBridge', desc: 'Invoice Loans', icon: Wallet, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100' },
            { id: Module.INVESTOR_HUB, label: 'Investor Hub', desc: 'VCs & Pitch', icon: Building2, color: 'text-purple-600', bg: 'bg-purple-50 border-purple-100' },
            { id: Module.GROWTH_DESK, label: 'Growth Desk', desc: 'OKRs & BI', icon: Rocket, color: 'text-rose-600', bg: 'bg-rose-50 border-rose-100' },
            { id: Module.CRM, label: 'CRM Leads', desc: 'Sales Pipeline', icon: Users, color: 'text-cyan-600', bg: 'bg-cyan-50 border-cyan-100' },
            { id: Module.EXPENSES, label: 'Expenses & OCR', desc: 'Scan Receipts', icon: Tag, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100' },
            { id: Module.PAYMENTS, label: 'UPI Payments', desc: 'Receipts & Links', icon: CreditCard, color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-100' },
            { id: Module.INVENTORY, label: 'Stock Alert', desc: '4 Items Low', icon: Building, color: 'text-orange-600', bg: 'bg-orange-50 border-orange-100' },
            { id: Module.REPORTS, label: 'Financial Reports', desc: 'P&L & Balance', icon: BarChart2, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100' },
            { id: Module.ESTIMATES, label: 'Quotations', desc: 'Proforma Bills', icon: Receipt, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`p-4 rounded-2xl border text-left hover:scale-[1.02] active:scale-95 transition-all flex flex-col justify-between space-y-3 cursor-pointer ${item.bg}`}
            >
              <div className="flex justify-between items-center">
                <item.icon size={22} className={item.color} />
                <ArrowRight size={14} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <div>
                <p className="text-xs font-black text-slate-900 leading-tight">{item.label}</p>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">{item.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
