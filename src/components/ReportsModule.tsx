import React, { useState } from 'react';
import { TrendingUp, PieChart, BarChart2, Download, Sparkles, RefreshCw } from 'lucide-react';
import { getTaxAdvice } from '../services/geminiService.ts';

export default function ReportsModule() {
  const [activeReport, setActiveReport] = useState<'pnl' | 'balance' | 'cashflow' | 'aging'>('pnl');
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const handleFetchAiInsights = async () => {
    setIsLoadingAi(true);
    const text = await getTaxAdvice('Q1 FY26 Revenue: ₹12.4L, Expenses: ₹2.1L, Outstanding: ₹2.8L, Gross Margin: 74%');
    setAiAnalysis(text);
    setIsLoadingAi(false);
  };

  return (
    <div className="space-y-6">
      {/* Report Switcher Header */}
      <div className="card-brutal p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'pnl', label: 'Profit & Loss (P&L)' },
            { id: 'balance', label: 'Balance Sheet' },
            { id: 'cashflow', label: 'Cash Flow Statement' },
            { id: 'aging', label: 'Aging Outstanding' }
          ].map(r => (
            <button
              key={r.id}
              onClick={() => setActiveReport(r.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                activeReport === r.id ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button 
            onClick={handleFetchAiInsights}
            disabled={isLoadingAi}
            className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 border border-indigo-200 transition-all shadow-sm"
          >
            {isLoadingAi ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
            AI Financial Insights
          </button>
          <button className="btn-primary py-2 text-xs uppercase tracking-wider flex items-center gap-2">
            <Download size={14} /> Download Report PDF
          </button>
        </div>
      </div>

      {/* AI Analysis Box */}
      {aiAnalysis && (
        <div className="card-brutal p-6 bg-indigo-50 border-indigo-200 space-y-2">
          <div className="flex items-center gap-2 text-indigo-700 font-black text-xs uppercase tracking-widest">
            <Sparkles size={16} /> AI Financial & CA Recommendation
          </div>
          <p className="text-xs text-indigo-900 font-medium leading-relaxed whitespace-pre-line">{aiAnalysis}</p>
        </div>
      )}

      {/* Report Body */}
      {activeReport === 'pnl' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="card-brutal p-8 lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Statement of Profit & Loss</h3>
              <p className="text-xs text-slate-500 font-medium">Q1 FY 2026–27 (1 April 2026 – 30 June 2026)</p>
            </div>

            <div className="space-y-3 font-mono text-sm">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="font-sans font-bold text-slate-700">Gross Sales / Operating Revenue</span>
                <span className="font-black text-emerald-600">₹12,40,000</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="font-sans font-medium text-slate-500">Less: Direct Service & Production Costs (COGS)</span>
                <span className="font-bold text-slate-600">- ₹3,20,000</span>
              </div>
              <div className="flex justify-between py-3 bg-emerald-50 px-4 rounded-xl font-sans">
                <span className="font-black text-emerald-900">Gross Profit (Margin: 74.2%)</span>
                <span className="font-black font-mono text-emerald-700 text-lg">₹9,20,000</span>
              </div>

              <div className="pt-4 space-y-2">
                <p className="font-sans font-black text-xs uppercase tracking-widest text-slate-400">Operating Expenses</p>
                <div className="flex justify-between text-xs py-1 text-slate-600">
                  <span className="font-sans">Software, Cloud & Tech Stack</span>
                  <span>₹50,400</span>
                </div>
                <div className="flex justify-between text-xs py-1 text-slate-600">
                  <span className="font-sans">Office Space Rent & Utilities</span>
                  <span>₹42,000</span>
                </div>
                <div className="flex justify-between text-xs py-1 text-slate-600">
                  <span className="font-sans">Freelancers & Contractor Payouts</span>
                  <span>₹68,000</span>
                </div>
                <div className="flex justify-between text-xs py-1 text-slate-600">
                  <span className="font-sans">Legal, CA Retainer & Compliance</span>
                  <span>₹49,600</span>
                </div>
              </div>

              <div className="flex justify-between py-3 bg-indigo-600 text-white px-6 rounded-2xl font-sans mt-6 shadow-xl shadow-indigo-100">
                <span className="font-black text-base">Net Profit Before Tax (NPBT)</span>
                <span className="font-black font-mono text-2xl">₹7,10,000</span>
              </div>
            </div>
          </div>

          <div className="card-brutal p-6 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Financial Ratios</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black uppercase text-slate-400">Gross Margin</p>
                <p className="text-2xl font-black text-slate-900 mt-1">74.2%</p>
                <p className="text-[10px] text-emerald-600 font-bold mt-1">Strong service margin</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black uppercase text-slate-400">Net Profit Margin</p>
                <p className="text-2xl font-black text-indigo-600 mt-1">57.2%</p>
                <p className="text-[10px] text-indigo-600 font-bold mt-1">High operating efficiency</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black uppercase text-slate-400">Operating Expense Ratio</p>
                <p className="text-2xl font-black text-slate-800 mt-1">16.9%</p>
                <p className="text-[10px] text-slate-500 font-medium mt-1">Low overhead burn rate</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeReport === 'balance' && (
        <div className="card-brutal p-8 space-y-6">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Balance Sheet Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <p className="text-xs font-black uppercase tracking-widest text-emerald-600">Assets (Total: ₹18,42,890)</p>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
                <div className="flex justify-between font-bold"><span>Bank Balance & Cash</span><span>₹14,20,000</span></div>
                <div className="flex justify-between text-slate-600"><span>Accounts Receivable</span><span>₹2,80,000</span></div>
                <div className="flex justify-between text-slate-600"><span>Inventory Value</span><span>₹1,42,890</span></div>
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-black uppercase tracking-widest text-amber-600">Liabilities & Equity (Total: ₹18,42,890)</p>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600"><span>GST & TDS Payable</span><span>₹57,720</span></div>
                <div className="flex justify-between text-slate-600"><span>Accounts Payable (Vendors)</span><span>₹15,000</span></div>
                <div className="flex justify-between font-bold text-slate-900"><span>Founder Retained Earnings</span><span>₹17,70,170</span></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeReport === 'aging' && (
        <div className="card-brutal p-8 space-y-6">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Accounts Receivable Aging Report</h3>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Total Outstanding</th>
                  <th>0–15 Days</th>
                  <th>16–30 Days</th>
                  <th>31–60 Days</th>
                  <th>60+ Days (Overdue)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-bold">Redback Digital</td>
                  <td className="font-black text-amber-600">₹42,500</td>
                  <td>₹42,500</td>
                  <td>₹0</td>
                  <td>₹0</td>
                  <td>₹0</td>
                </tr>
                <tr>
                  <td className="font-bold">MedNova Health</td>
                  <td className="font-black text-red-600">₹28,000</td>
                  <td>₹0</td>
                  <td>₹0</td>
                  <td>₹0</td>
                  <td className="font-black text-red-600">₹28,000</td>
                </tr>
                <tr>
                  <td className="font-bold">BluePeak Infra</td>
                  <td className="font-black text-amber-600">₹27,500</td>
                  <td>₹0</td>
                  <td>₹27,500</td>
                  <td>₹0</td>
                  <td>₹0</td>
                </tr>
                <tr>
                  <td className="font-bold">Tata Konsulting</td>
                  <td className="font-black text-slate-800">₹30,000</td>
                  <td>₹30,000</td>
                  <td>₹0</td>
                  <td>₹0</td>
                  <td>₹0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
