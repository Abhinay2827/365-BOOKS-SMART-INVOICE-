import React, { useState } from 'react';
import { 
  TrendingUp, 
  Target, 
  Users, 
  Rocket, 
  Award, 
  BarChart2, 
  PieChart, 
  Sparkles, 
  DollarSign, 
  CheckCircle2, 
  Calendar, 
  ArrowUpRight, 
  ShieldCheck, 
  Activity, 
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import { getTaxAdvice } from '../services/geminiService.ts';

export default function GrowthDesk() {
  const [activeTab, setActiveTab] = useState<'revenue' | 'team' | 'marketing' | 'okrs' | 'ai_recommendations'>('revenue');
  const [aiRecs, setAiRecs] = useState<string | null>(null);
  const [isLoadingRecs, setIsLoadingRecs] = useState(false);

  const fetchAiRecommendations = async () => {
    setIsLoadingRecs(true);
    try {
      const res = await getTaxAdvice('Growth analysis request: 365 Books Smart Invoice has ₹12.45L quarterly revenue, 22.4% MoM growth, 82% gross margins, tech services sector. Suggest top 3 revenue expansion strategies.');
      setAiRecs(res);
    } catch (e) {
      setAiRecs(`Top Expansion Recommendations for 365 Books Smart Invoice:
1. Introduce Enterprise Multi-GSTIN Management Tier for large accounting firms at ₹19,999/yr.
2. Launch Invoice Discounting Commission program via Loan-On-Invoice lending partners.
3. Offer automated WhatsApp Invoice Payment Reminder add-on for ₹499/month.`);
    } finally {
      setIsLoadingRecs(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 z-10 relative">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-400/30 flex items-center gap-1">
                <Rocket size={12} /> Executive Growth Desk
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-400/30">
                +22.4% MoM Growth
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">Business Growth & Performance</h1>
            <p className="text-slate-300 text-xs mt-1 max-w-xl font-medium">
              Real-time revenue metrics, team quota performance, customer acquisition funnels, and AI expansion recommendations.
            </p>
          </div>

          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-4">
            <div>
              <p className="text-[10px] uppercase font-black tracking-widest text-indigo-300">Overall Business Health Score</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-black text-emerald-400">94</span>
                <span className="text-xs font-bold text-slate-300">/ 100</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mt-8 border-b border-slate-800/80 pb-0 overflow-x-auto">
          {[
            { id: 'revenue', label: 'Revenue Analytics', icon: TrendingUp },
            { id: 'team', label: 'Team Performance & Quotas', icon: Users },
            { id: 'marketing', label: 'Marketing & Acquisition Funnel', icon: BarChart2 },
            { id: 'okrs', label: 'Quarterly Goals & OKRs', icon: Target },
            { id: 'ai_recommendations', label: 'AI Growth Recommendations', icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-bold transition-all border-b-2 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-indigo-400 text-indigo-300 bg-white/5 rounded-t-xl'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5 rounded-t-xl'
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: REVENUE ANALYTICS */}
      {activeTab === 'revenue' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card-brutal p-6 bg-gradient-to-br from-indigo-600 to-indigo-700 text-white">
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200">MRR (Monthly Recurring Revenue)</p>
              <p className="text-3xl font-black tracking-tight mt-1">₹4,15,200</p>
              <p className="text-[10px] text-emerald-300 font-bold mt-3 flex items-center gap-1">
                <ArrowUpRight size={14} /> +22.4% vs last month
              </p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-emerald-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ARPU (Avg Revenue Per User)</p>
              <p className="text-3xl font-black text-slate-900 mt-1">₹8,890 / yr</p>
              <p className="text-[10px] text-emerald-600 font-bold mt-3">SME Tier popular</p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-blue-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Net Profit Margin</p>
              <p className="text-3xl font-black text-indigo-600 mt-1">57.2%</p>
              <p className="text-[10px] text-slate-500 mt-3 font-medium">₹7,12,480 profit Q1</p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-amber-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer Lifetime Value (LTV)</p>
              <p className="text-3xl font-black text-slate-900 mt-1">₹38,500</p>
              <p className="text-[10px] text-amber-600 font-bold mt-3">4.3 Years Retention</p>
            </div>
          </div>

          <div className="card-brutal p-6 space-y-4">
            <h3 className="font-black text-xl text-slate-900">Monthly Revenue Growth Breakdown</h3>
            <div className="space-y-3">
              {[
                { month: 'June 2026', revenue: '₹4,15,200', growth: '+22.4%', invoicesCount: '160 Invoices' },
                { month: 'May 2026', revenue: '₹3,39,200', growth: '+18.1%', invoicesCount: '138 Invoices' },
                { month: 'April 2026', revenue: '₹2,87,200', growth: '+14.5%', invoicesCount: '112 Invoices' },
              ].map((row, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold text-slate-900">{row.month}</p>
                    <p className="text-[10px] text-slate-400">{row.invoicesCount}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-black text-slate-900 text-sm">{row.revenue}</p>
                    <p className="text-[10px] font-bold text-emerald-600">{row.growth}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TEAM PERFORMANCE */}
      {activeTab === 'team' && (
        <div className="card-brutal p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-black text-xl text-slate-900">Sales & Operations Team Performance</h3>
              <p className="text-xs text-slate-500 font-medium">Monthly deal closures, quota achievement, and commission tracking</p>
            </div>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full">June Quota Target: ₹10.0L</span>
          </div>

          <div className="overflow-x-auto">
            <table className="data-table w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold">
                  <th>Team Member</th>
                  <th>Role</th>
                  <th>Deals Closed</th>
                  <th>Revenue Generated</th>
                  <th>Quota Target</th>
                  <th>Achievement</th>
                  <th>Commission</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Anjali Sharma', role: 'Enterprise Account Exec', deals: '12 Accounts', rev: '₹4,50,000', quota: '₹3,50,000', pct: '128%', comm: '₹22,500' },
                  { name: 'Rahul Verma', role: 'SME Sales Manager', deals: '28 Accounts', rev: '₹3,80,000', quota: '₹3,00,000', pct: '126%', comm: '₹19,000' },
                  { name: 'Sanya Gupta', role: 'Inside Sales Specialist', deals: '19 Accounts', rev: '₹2,40,000', quota: '₹2,00,000', pct: '120%', comm: '₹12,000' },
                  { name: 'Vikram Singh', role: 'Fintech Partnership Lead', deals: '8 Accounts', rev: '₹1,75,600', quota: '₹1,50,000', pct: '117%', comm: '₹8,780' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 border-b border-slate-100">
                    <td className="font-bold text-slate-900">{row.name}</td>
                    <td className="text-slate-500 font-medium">{row.role}</td>
                    <td>{row.deals}</td>
                    <td className="font-mono font-bold text-slate-900">{row.rev}</td>
                    <td className="font-mono text-slate-500">{row.quota}</td>
                    <td>
                      <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-black rounded-full">
                        {row.pct}
                      </span>
                    </td>
                    <td className="font-mono font-bold text-indigo-600">{row.comm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: MARKETING & ACQUISITION FUNNEL */}
      {activeTab === 'marketing' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-brutal p-6 bg-slate-900 text-white">
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">CAC (Customer Acquisition Cost)</p>
              <p className="text-3xl font-black mt-1">₹1,840</p>
              <p className="text-xs text-slate-400 mt-2 font-medium">Payback Period: 2.4 Months</p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-emerald-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Leads Generated This Month</p>
              <p className="text-3xl font-black text-slate-900 mt-1">420 Leads</p>
              <p className="text-xs text-emerald-600 font-bold mt-2">18.5% Lead-to-Paid Conversion</p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-indigo-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Top Channel ROI</p>
              <p className="text-3xl font-black text-indigo-600 mt-1">Google Search Ads</p>
              <p className="text-xs text-slate-500 mt-2 font-medium">380% Return on Ad Spend (ROAS)</p>
            </div>
          </div>

          <div className="card-brutal p-6 space-y-4">
            <h3 className="font-black text-xl text-slate-900">Customer Acquisition Conversion Funnel</h3>
            <div className="space-y-3">
              {[
                { stage: '1. Website Visitors', count: '14,200 Traffic', rate: '100%' },
                { stage: '2. Demo Signups & Free Trial', count: '1,840 Signups', rate: '12.9% Conv' },
                { stage: '3. GSTIN Verification Completed', count: '620 Accounts', rate: '33.6% Conv' },
                { stage: '4. Paid SaaS Subscription Activated', count: '140 Paid SMEs', rate: '22.5% Conv' },
              ].map((f, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-900">{f.stage}</span>
                  <div className="text-right">
                    <span className="font-black text-indigo-600 text-sm font-mono">{f.count}</span>
                    <span className="text-[10px] text-slate-400 block font-bold">{f.rate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: QUARTERLY GOALS & OKRS */}
      {activeTab === 'okrs' && (
        <div className="card-brutal p-6 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-black text-xl text-slate-900">Q2 FY27 Quarterly OKRs & Revenue Targets</h3>
            <p className="text-xs text-slate-500 font-medium">Executive objectives and key result tracking</p>
          </div>

          <div className="space-y-4">
            {[
              { obj: 'Objective 1: Reach ₹15 Lakhs Quarterly Revenue', keyResults: '83% Completed (₹12.45L achieved)', color: 'emerald' },
              { obj: 'Objective 2: Expand Lending Partnerships to 50+ Lenders', keyResults: '100% Completed (50 active NBFCs integrated)', color: 'emerald' },
              { obj: 'Objective 3: Reduce Customer Onboarding Time to < 5 Minutes', keyResults: '90% Completed (Avg 3.5 mins with GST auto-fetch)', color: 'indigo' },
            ].map((okr, i) => (
              <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-center">
                  <p className="font-bold text-slate-900 text-xs">{okr.obj}</p>
                  <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    On Track
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium">{okr.keyResults}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: AI GROWTH RECOMMENDATIONS */}
      {activeTab === 'ai_recommendations' && (
        <div className="card-brutal p-8 bg-gradient-to-br from-indigo-50 to-white border-indigo-100 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 mb-1 font-bold uppercase tracking-widest text-xs">
                <Sparkles size={14} /> AI Business Strategy Engine
              </div>
              <h3 className="text-2xl font-black text-slate-900">365 Books Smart Recommendations</h3>
            </div>
            <button 
              onClick={fetchAiRecommendations}
              className="btn-primary py-2.5 px-5 text-xs font-black uppercase tracking-wider flex items-center gap-2"
            >
              <RefreshCw size={14} className={isLoadingRecs ? 'animate-spin' : ''} /> Generate Recommendations
            </button>
          </div>

          {isLoadingRecs ? (
            <p className="text-xs text-indigo-600 font-bold animate-pulse">Analyzing revenue patterns and customer retention metrics...</p>
          ) : (
            <div className="p-6 bg-white rounded-2xl border border-indigo-100 shadow-sm text-xs font-medium leading-relaxed whitespace-pre-line text-slate-800">
              {aiRecs || 'Click "Generate Recommendations" to receive tailored revenue expansion insights for 365 Books Smart Invoice.'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
