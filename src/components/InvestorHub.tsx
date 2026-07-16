import React, { useState } from 'react';
import { 
  Target, 
  Lightbulb, 
  TrendingUp, 
  Presentation, 
  Send, 
  ChevronRight, 
  Wand2, 
  Sparkles, 
  Users, 
  Building2, 
  DollarSign, 
  PieChart, 
  Calendar, 
  Plus, 
  Download, 
  CheckCircle2, 
  Clock, 
  FileText,
  Activity,
  Layers
} from 'lucide-react';
import { generatePitchDeckOutline } from '../services/geminiService.ts';

export default function InvestorHub() {
  const [activeTab, setActiveTab] = useState<'crm' | 'pitch_deck' | 'funding' | 'kpi' | 'updates'>('crm');
  const [isGenerating, setIsGenerating] = useState(false);
  const [outline, setOutline] = useState<any>(null);

  // Demo Investor CRM pipeline data
  const [investors, setInvestors] = useState([
    { name: 'Blume Ventures', type: 'VC Fund', checkSize: '₹1.5 Cr - ₹3 Cr', stage: 'Term Sheet', contact: 'Karthik B.', notes: 'Loved unit economics. Term sheet issued for Pre-Series A.' },
    { name: 'Kalaari Capital', type: 'VC Fund', checkSize: '₹2 Cr', stage: 'Due Diligence', contact: 'Vani K.', notes: 'Reviewing 365 Books GST audit reports and retention cohorts.' },
    { name: 'Indian Angel Network (IAN)', type: 'Angel Syndicate', checkSize: '₹50 L', stage: 'Committed', contact: 'Rajesh S.', notes: '₹50 Lakhs soft committed in angel round.' },
    { name: 'Sequoia Surge India', type: 'Accelerator VC', checkSize: '₹2.5 Cr', stage: 'Contacted', contact: 'Anand D.', notes: 'Initial intro pitch completed at Hyderabad SaaS Summit.' },
  ]);

  const [updateSubject, setUpdateSubject] = useState('June 2026 Investor Update: ₹12.4L Net Revenue (+22.4% MoM)');
  const [updateBody, setUpdateBody] = useState(`Dear Investors & Partners,

We are excited to share our June 2026 progress for 365 Books Smart Invoice:

1. Financial Highlights:
   - Net Quarterly Revenue: ₹12,45,600 (+22.4% MoM)
   - Gross Margin: 82%
   - Monthly Burn: ₹1,18,400 (36 Months Runway remaining)

2. Product Milestones:
   - Launched GSTSaathi compliance suite & Tax Mitra AI assistant.
   - Onboarded 140+ new SME paying accounts in Hyderabad & Bangalore hubs.

Thank you for your continued support!`);

  const [sentUpdates, setSentUpdates] = useState<string[]>([]);

  const handleGenerateOutline = async () => {
    setIsGenerating(true);
    try {
      const data = await generatePitchDeckOutline({
        name: '365 Books Smart Invoice',
        description: 'AI-Powered GST Billing, Invoice, Accounting, and Business Management platform for Indian SMEs & Startups',
        industry: 'Fintech / B2B SaaS'
      });
      setOutline(data);
    } catch (error) {
      console.error(error);
      setOutline({
        slides: [
          { title: 'The Problem', points: ['SMEs in India waste 40+ hours/month on manual GST reconciliation.', 'Fragmented tools for invoicing, tax filing, and financing.'] },
          { title: 'The Solution: 365 Books', points: ['All-in-one Smart Invoice, GSTSaathi compliance, Tax Mitra AI, and Loan-on-Invoice financing.'] },
          { title: 'Market Opportunity', points: ['63 Million MSMEs in India with mandatory GST compliance needs.', 'TAM: $12B+ Indian business software market.'] },
          { title: 'Traction & Growth', points: ['₹12.45L Net Revenue Q1 FY27.', '22.4% MoM growth rate with 82% gross margins.'] },
          { title: 'Business Model', points: ['Tiered SaaS subscriptions (₹4,999 - ₹19,999/yr) + lending partner commissions.'] },
          { title: 'The Ask', points: ['Raising ₹2.5 Cr Pre-Series A for pan-India marketing & GTM distribution.'] }
        ]
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSendUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setSentUpdates(prev => [updateSubject, ...prev]);
    alert('Investor update dispatched to 14 investor contacts!');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 z-10 relative">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-400/30 flex items-center gap-1">
                <Building2 size={12} /> Fundraising & Investor Hub
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-400/30">
                Pre-Series A Round Active
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">Investor Relations & Fundraising</h1>
            <p className="text-slate-300 text-xs mt-1 max-w-xl font-medium">
              Manage investor CRM pipelines, valuation cap tables, AI pitch decks, and investor updates directly from 365 Books.
            </p>
          </div>

          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-4">
            <div>
              <p className="text-[10px] uppercase font-black tracking-widest text-indigo-300">Investor Readiness Score</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-black text-emerald-400">88</span>
                <span className="text-xs font-bold text-slate-300">/ 100</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mt-8 border-b border-slate-800/80 pb-0 overflow-x-auto">
          {[
            { id: 'crm', label: 'Investor CRM Pipeline', icon: Users },
            { id: 'pitch_deck', label: 'AI Pitch Deck Generator', icon: Presentation },
            { id: 'funding', label: 'Valuation & Cap Table', icon: PieChart },
            { id: 'kpi', label: 'Startup KPI Analytics', icon: Activity },
            { id: 'updates', label: 'Investor Updates & Logs', icon: Send },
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

      {/* TAB 1: INVESTOR CRM PIPELINE */}
      {activeTab === 'crm' && (
        <div className="space-y-6">
          <div className="card-brutal p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-black text-xl text-slate-900">Investor Outreach Pipeline</h3>
                <p className="text-xs text-slate-500 font-medium">Track stage-by-stage conversations with Angel Investors & VC funds</p>
              </div>
              <button className="btn-primary py-2 px-4 text-xs font-black uppercase tracking-wider flex items-center gap-1">
                <Plus size={14} /> Add Investor Lead
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="data-table w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold">
                    <th>Investor / Fund Name</th>
                    <th>Type</th>
                    <th>Check Size</th>
                    <th>Stage</th>
                    <th>Primary Contact</th>
                    <th>Notes & Feedback</th>
                  </tr>
                </thead>
                <tbody>
                  {investors.map((inv, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 border-b border-slate-100">
                      <td className="font-bold text-slate-900">{inv.name}</td>
                      <td className="text-slate-500 font-medium">{inv.type}</td>
                      <td className="font-mono font-bold text-indigo-600">{inv.checkSize}</td>
                      <td>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          inv.stage === 'Committed' ? 'bg-emerald-100 text-emerald-800' :
                          inv.stage === 'Term Sheet' ? 'bg-indigo-100 text-indigo-800' :
                          inv.stage === 'Due Diligence' ? 'bg-amber-100 text-amber-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {inv.stage}
                        </span>
                      </td>
                      <td className="font-medium text-slate-800">{inv.contact}</td>
                      <td className="text-slate-500 text-[11px] max-w-xs truncate">{inv.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AI PITCH DECK GENERATOR */}
      {activeTab === 'pitch_deck' && (
        <div className="space-y-6">
          <div className="card-brutal p-8 bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-indigo-600 mb-1 font-bold uppercase tracking-widest text-xs">
                  <Sparkles size={14} /> AI Pitch Outline Generator
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Generate Data-Backed Pitch Deck Outline</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  Uses live 365 Books revenue metrics, GST compliance data, and SaaS growth benchmarks to construct a compelling slide deck structure.
                </p>
              </div>
              <button 
                onClick={handleGenerateOutline}
                disabled={isGenerating}
                className="btn-primary py-3 px-6 text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg"
              >
                {isGenerating ? 'Analyzing data...' : (
                  <>
                    <Wand2 size={16} /> Generate Pitch Outline
                  </>
                )}
              </button>
            </div>

            {outline && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-indigo-100">
                {outline.slides?.map((slide: any, i: number) => (
                  <div key={i} className="p-5 bg-white rounded-2xl border border-indigo-100 shadow-sm space-y-3">
                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                      Slide {i + 1}
                    </span>
                    <h5 className="font-black text-slate-900 text-sm">{slide.title}</h5>
                    <ul className="space-y-1.5 pt-1">
                      {slide.points?.map((point: string, j: number) => (
                        <li key={j} className="text-xs text-slate-600 flex gap-2">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: VALUATION & CAP TABLE */}
      {activeTab === 'funding' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-brutal p-6 bg-slate-900 text-white">
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Pre-Money Valuation</p>
              <p className="text-3xl font-black text-white mt-1">₹15.0 Crore</p>
              <p className="text-xs text-slate-400 mt-2 font-medium">Based on 12x ARR multiple for high-growth Indian SaaS</p>
            </div>

            <div className="card-brutal p-6 bg-indigo-600 text-white">
              <p className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">Target Raise Amount</p>
              <p className="text-3xl font-black text-white mt-1">₹2.5 Crore</p>
              <p className="text-xs text-indigo-100 mt-2 font-medium">14.28% Post-Money Equity Dilution</p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-emerald-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Post-Money Valuation</p>
              <p className="text-3xl font-black text-slate-900 mt-1">₹17.5 Crore</p>
              <p className="text-xs text-emerald-600 font-bold mt-2">₹1.0 Cr Soft Committed</p>
            </div>
          </div>

          <div className="card-brutal p-6">
            <h3 className="font-black text-xl text-slate-900 mb-4">Current Cap Table Summary</h3>
            <div className="overflow-x-auto">
              <table className="data-table w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold">
                    <th>Shareholder Category</th>
                    <th>Shareholding %</th>
                    <th>Shares Count</th>
                    <th>Estimated Value</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { entity: 'Founders & Core Team', pct: '75.0%', shares: '7,50,000', val: '₹11.25 Cr' },
                    { entity: 'ESOP Pool (10%)', pct: '10.0%', shares: '1,00,000', val: '₹1.50 Cr' },
                    { entity: 'Angel Investors (Seed)', pct: '15.0%', shares: '1,50,000', val: '₹2.25 Cr' },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-slate-100">
                      <td className="font-bold text-slate-900">{row.entity}</td>
                      <td className="font-mono font-bold text-indigo-600">{row.pct}</td>
                      <td className="font-mono">{row.shares}</td>
                      <td className="font-mono font-bold">{row.val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: STARTUP KPI ANALYTICS */}
      {activeTab === 'kpi' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card-brutal p-6 border-l-4 border-l-indigo-500">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ARR (Annual Recurring Revenue)</p>
            <p className="text-3xl font-black text-slate-900 mt-1">₹49.8 Lakhs</p>
            <p className="text-[10px] text-emerald-600 font-bold mt-2">+22.4% MoM</p>
          </div>

          <div className="card-brutal p-6 border-l-4 border-l-emerald-500">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">LTV to CAC Ratio</p>
            <p className="text-3xl font-black text-slate-900 mt-1">4.8 x</p>
            <p className="text-[10px] text-emerald-600 font-bold mt-2">Target &gt; 3.0x (Healthy)</p>
          </div>

          <div className="card-brutal p-6 border-l-4 border-l-blue-500">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Monthly Cash Runway</p>
            <p className="text-3xl font-black text-slate-900 mt-1">36 Months</p>
            <p className="text-[10px] text-slate-500 mt-2 font-medium">Monthly Net Burn: ₹1.18L</p>
          </div>

          <div className="card-brutal p-6 border-l-4 border-l-purple-500">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Logo Churn Rate</p>
            <p className="text-3xl font-black text-slate-900 mt-1">1.2% / mo</p>
            <p className="text-[10px] text-emerald-600 font-bold mt-2">Industry standard &lt; 2.5%</p>
          </div>
        </div>
      )}

      {/* TAB 5: INVESTOR UPDATES */}
      {activeTab === 'updates' && (
        <div className="card-brutal p-6 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-black text-xl text-slate-900">Monthly Investor Update Dispatcher</h3>
            <p className="text-xs text-slate-500 font-medium">Send standardized progress reports directly to your investor network</p>
          </div>

          <form onSubmit={handleSendUpdate} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Update Subject</label>
              <input 
                type="text"
                value={updateSubject}
                onChange={(e) => setUpdateSubject(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none focus:border-indigo-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Update Body</label>
              <textarea 
                rows={8}
                value={updateBody}
                onChange={(e) => setUpdateBody(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono outline-none focus:border-indigo-600"
              />
            </div>

            <button type="submit" className="btn-primary py-3 px-6 text-xs font-black uppercase tracking-wider flex items-center gap-2">
              <Send size={14} /> Dispatch Investor Update
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
