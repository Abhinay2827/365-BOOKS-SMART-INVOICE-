import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  RefreshCw, 
  FileText, 
  UserCheck, 
  Upload, 
  Award, 
  Calendar, 
  CheckCircle2, 
  Send, 
  DollarSign, 
  HelpCircle,
  Clock,
  Download,
  Building2,
  ChevronRight
} from 'lucide-react';
import { getTaxAdvice } from '../services/geminiService.ts';

export default function TaxMitra() {
  const [activeTab, setActiveTab] = useState<'ai_assistant' | 'income_tax' | 'tds' | 'ca_collab' | 'documents'>('ai_assistant');
  const [advice, setAdvice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [customQuery, setCustomQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: 'Hello! I am Tax Mitra, your 365 Books AI tax and accounting strategist. Based on your current FY27 revenue of ₹12,45,600, here are your top tax savings and compliance priorities.' }
  ]);

  const [caNotes, setCaNotes] = useState('');
  const [caLogs, setCaLogs] = useState([
    { author: 'CA Rajesh Mehta (FCMA)', role: 'External Auditor', time: 'Yesterday at 4:30 PM', text: 'Reviewed June 2026 sales register. Advance tax payment for Q2 due by Sep 15.' }
  ]);

  const fetchAdvice = async (promptText?: string) => {
    setIsLoading(true);
    try {
      const q = promptText || 'Monthly Revenue: ₹4.5L, Expenses: ₹2.1L, GST Paid: ₹18.2k, Sector: Tech Services, Opting for Section 44ADA presumptive taxation.';
      const res = await getTaxAdvice(q);
      setAdvice(res);
      if (promptText) {
        setChatHistory(prev => [...prev, { sender: 'ai', text: res }]);
      }
    } catch (e) {
      console.error(e);
      setAdvice('Ensure you claim all business expense deductions under Section 37(1) including cloud hosting, office rent, and software subscriptions. Under Section 44ADA, tech consultants can declare 50% as taxable profit.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  const handleAskAi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) return;
    const userText = customQuery;
    setCustomQuery('');
    setChatHistory(prev => [...prev, { sender: 'user', text: userText }]);
    fetchAdvice(userText);
  };

  const handleAddCaNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caNotes.trim()) return;
    setCaLogs(prev => [
      ...prev,
      { author: 'PixelIQ Admin (You)', role: 'Business Owner', time: 'Just now', text: caNotes }
    ]);
    setCaNotes('');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 z-10 relative">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-400/30 flex items-center gap-1">
                <Sparkles size={12} /> AI Tax & Accounting Mitra
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-400/30">
                FY 2026-27 Active
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">Tax Mitra Intelligence</h1>
            <p className="text-slate-300 text-xs mt-1 max-w-xl font-medium">
              365 Books Smart Invoice AI tax optimizer, TDS reconciliation, Income Tax calculator, and Chartered Accountant collaboration hub.
            </p>
          </div>

          {/* Financial Health Score Badge */}
          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-400 flex flex-col items-center justify-center text-white shrink-0 shadow-lg">
              <span className="text-xs font-black uppercase">Score</span>
              <span className="text-xl font-black leading-none">92</span>
            </div>
            <div>
              <p className="text-xs font-black text-white">Tax Health: Excellent</p>
              <p className="text-[10px] text-slate-300">TDS 26AS 100% matched. No pending tax notices.</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mt-8 border-b border-slate-800/80 pb-0 overflow-x-auto">
          {[
            { id: 'ai_assistant', label: 'AI Tax Assistant & Savings', icon: Sparkles },
            { id: 'income_tax', label: 'Income Tax & Advance Tax', icon: Calculator },
            { id: 'tds', label: 'TDS Tracker & Form 26AS', icon: ShieldCheck },
            { id: 'ca_collab', label: 'CA Collaboration Hub', icon: UserCheck },
            { id: 'documents', label: 'Tax Document Vault', icon: FileText },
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

      {/* TAB 1: AI ASSISTANT & TAX SAVING INSIGHTS */}
      {activeTab === 'ai_assistant' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* AI Assistant Chat Card */}
            <div className="card-brutal p-6 bg-gradient-to-br from-indigo-50/50 to-white border-indigo-100 space-y-4">
              <div className="flex justify-between items-center border-b border-indigo-100 pb-3">
                <div className="flex items-center gap-2 text-indigo-700 font-black text-xs uppercase tracking-widest">
                  <Sparkles size={16} /> Tax Mitra AI Strategy Advisor
                </div>
                <button 
                  onClick={() => fetchAdvice()}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                >
                  <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} /> Refresh Analysis
                </button>
              </div>

              {/* Chat Stream */}
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {chatHistory.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.sender === 'ai' && (
                      <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                        TM
                      </div>
                    )}
                    <div className={`p-4 rounded-2xl text-xs leading-relaxed max-w-lg ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white font-medium'
                        : 'bg-white border border-indigo-100 text-slate-800 shadow-sm whitespace-pre-line font-medium'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold animate-pulse">
                    <Sparkles size={14} /> Tax Mitra AI is computing tax optimization options...
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleAskAi} className="flex gap-2 pt-2">
                <input 
                  type="text"
                  placeholder="Ask Tax Mitra (e.g., How much tax can I save under Section 44ADA vs normal booking?)"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-medium outline-none focus:border-indigo-600 shadow-sm"
                />
                <button type="submit" className="btn-primary px-5 py-3 text-xs font-black uppercase tracking-wider flex items-center gap-2">
                  <Send size={14} /> Ask AI
                </button>
              </form>
            </div>

            {/* Tax Saving Insights Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-brutal p-6 border-l-4 border-l-emerald-500">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-2">
                  <Award size={16} /> Section 44ADA Presumptive Tax Scheme
                </div>
                <p className="text-2xl font-black text-slate-900">Declare 50% Profit</p>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  Ideal for IT consultants, software freelancers, and technical service providers with revenue under ₹75 Lakhs. No detailed book audits required.
                </p>
                <p className="text-xs font-black text-emerald-600 mt-3">Potential Tax Saved: ~₹1,42,000 / year</p>
              </div>

              <div className="card-brutal p-6 border-l-4 border-l-indigo-500">
                <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs uppercase tracking-wider mb-2">
                  <Calculator size={16} /> Business Expenses Deductions
                </div>
                <p className="text-2xl font-black text-slate-900">100% Tax Deductible</p>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  Software subscriptions, cloud server bills, client dinners, coworking spaces, and laptop hardware purchases can be fully deducted under Section 37.
                </p>
                <p className="text-xs font-black text-indigo-600 mt-3">Tracked Expenses: ₹2,18,400 in 365 Books</p>
              </div>
            </div>
          </div>

          {/* Sidebar Deadlines & Alerts */}
          <div className="space-y-6">
            <div className="card-brutal p-6 bg-slate-900 text-white">
              <div className="flex items-center gap-2 text-amber-400 font-black text-xs uppercase tracking-widest mb-4">
                <AlertTriangle size={16} /> Tax Deadline Calendar
              </div>
              <div className="space-y-3">
                {[
                  { title: 'TDS Payment for June', date: 'July 07, 2026', type: 'TDS 194C/194J', days: '6 days left' },
                  { title: 'GSTR-1 Sales Return', date: 'July 11, 2026', type: 'GST Return', days: '10 days left' },
                  { title: 'Q2 Advance Tax Installment', date: 'Sept 15, 2026', type: 'Income Tax', days: '76 days left' },
                  { title: 'ITR Filing (Audit Cases)', date: 'Oct 31, 2026', type: 'Annual ITR', days: '122 days left' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-white/10 rounded-xl border border-white/10 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-white">{item.title}</p>
                      <span className="text-[10px] text-slate-400 font-mono">{item.type}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-amber-300">{item.date}</p>
                      <span className="text-[9px] text-slate-400">{item.days}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all">
                Sync Deadlines to Google Calendar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INCOME TAX & ADVANCE TAX */}
      {activeTab === 'income_tax' && (
        <div className="space-y-6">
          <div className="card-brutal p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-black text-xl text-slate-900">Income Tax Calculation & Advance Tax Schedule</h3>
                <p className="text-xs text-slate-500 font-medium">Estimated tax liability for Assessment Year 2027-28</p>
              </div>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 font-bold text-xs rounded-full">New Tax Regime u/s 115BAC</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-black uppercase">Gross Business Turnover</p>
                <p className="text-xl font-black text-slate-900 mt-1">₹12,45,600</p>
                <p className="text-[10px] text-slate-500 mt-1">From 365 Books Invoices</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-black uppercase">Net Taxable Income (44ADA)</p>
                <p className="text-xl font-black text-indigo-600 mt-1">₹6,22,800</p>
                <p className="text-[10px] text-indigo-600 mt-1 font-bold">50% Presumptive Profit</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-black uppercase">Estimated Annual Tax</p>
                <p className="text-xl font-black text-slate-900 mt-1">₹24,560</p>
                <p className="text-[10px] text-slate-500 mt-1">Includes 4% Cess</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-black uppercase">TDS Already Deducted</p>
                <p className="text-xl font-black text-emerald-600 mt-1">₹12,450</p>
                <p className="text-[10px] text-emerald-600 mt-1 font-bold">Form 26AS Matched</p>
              </div>
            </div>

            {/* Advance Tax Installments */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm text-slate-900">Advance Tax Installment Breakdown (Section 208)</h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { quarter: 'Q1 (15% Tax)', due: '15 June 2026', amount: '₹3,684', status: 'Paid' },
                  { quarter: 'Q2 (45% Tax)', due: '15 Sept 2026', amount: '₹7,368', status: 'Pending' },
                  { quarter: 'Q3 (75% Tax)', due: '15 Dec 2026', amount: '₹7,368', status: 'Pending' },
                  { quarter: 'Q4 (100% Tax)', due: '15 March 2027', amount: '₹6,140', status: 'Pending' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-900">{item.quarter}</span>
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                        item.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-lg font-black text-slate-900 mt-2">{item.amount}</p>
                    <p className="text-[10px] text-slate-500 mt-1">Due Date: {item.due}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TDS TRACKER */}
      {activeTab === 'tds' && (
        <div className="space-y-6">
          <div className="card-brutal p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-black text-xl text-slate-900">TDS Deduction & Form 26AS Reconciliation</h3>
                <p className="text-xs text-slate-500 font-medium">Track Tax Deducted at Source by clients under Sections 194C, 194J, 194Q</p>
              </div>
              <button className="btn-primary py-2 px-4 text-xs font-black uppercase tracking-wider flex items-center gap-1">
                <RefreshCw size={14} /> Fetch Form 26AS from TRACES
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="data-table w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold">
                    <th>Deductor Client Name</th>
                    <th>TAN Number</th>
                    <th>Section</th>
                    <th>Amount Paid</th>
                    <th>TDS Deducted</th>
                    <th>26AS Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { client: 'Tata Consultancy Services', tan: 'MUMT12345A', sec: '194J (10%)', amount: '₹1,00,000', tds: '₹10,000', status: 'matched' },
                    { client: 'Redback Digital Systems', tan: 'HYDR98765B', sec: '194C (1%)', amount: '₹50,000', tds: '₹500', status: 'matched' },
                    { client: 'MedNova Health Technologies', tan: 'BANG44123C', sec: '194J (10%)', amount: '₹28,000', tds: '₹2,800', status: 'matched' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 border-b border-slate-100">
                      <td className="font-bold text-slate-900">{row.client}</td>
                      <td className="font-mono text-slate-500 text-[10px]">{row.tan}</td>
                      <td>{row.sec}</td>
                      <td className="font-mono font-bold">{row.amount}</td>
                      <td className="font-mono font-black text-emerald-600">{row.tds}</td>
                      <td>
                        <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase rounded-full flex items-center gap-1 w-fit">
                          <CheckCircle2 size={12} /> Matched in 26AS
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CA COLLABORATION */}
      {activeTab === 'ca_collab' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card-brutal p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-black text-xl text-slate-900">CA & Auditor Collaboration Space</h3>
                <p className="text-xs text-slate-500 font-medium">Shared audit notes, review requests, and tax filing approvals with your CA</p>
              </div>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full">CA Verified Access</span>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center">
                  RM
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">CA Rajesh Mehta & Associates</p>
                  <p className="text-[10px] text-slate-500">M.No: 049812 | ICAI Registered Practitioner</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">Active Access</span>
            </div>

            {/* CA Activity Logs */}
            <div className="space-y-4">
              <h4 className="font-bold text-xs text-slate-400 uppercase tracking-widest">Shared Activity & Audit Notes</h4>
              <div className="space-y-3">
                {caLogs.map((log, i) => (
                  <div key={i} className="p-4 bg-white rounded-2xl border border-slate-200 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-xs text-slate-900">{log.author} <span className="text-slate-400 font-normal">({log.role})</span></span>
                      <span className="text-[10px] text-slate-400">{log.time}</span>
                    </div>
                    <p className="text-xs text-slate-700 mt-1">{log.text}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddCaNote} className="flex gap-2 pt-2">
                <input 
                  type="text"
                  placeholder="Type a message or note for your Chartered Accountant..."
                  value={caNotes}
                  onChange={(e) => setCaNotes(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none focus:border-indigo-600"
                />
                <button type="submit" className="btn-primary px-4 py-2.5 text-xs font-black uppercase">
                  Send Note
                </button>
              </form>
            </div>
          </div>

          <div className="card-brutal p-6 space-y-4">
            <h3 className="font-bold text-lg text-slate-900">CA Review Approvals</h3>
            <div className="space-y-3">
              {[
                { task: 'June 2026 GST Return Data', status: 'Approved by CA' },
                { task: 'Q1 TDS Return Form 26Q', status: 'Approved by CA' },
                { task: 'Annual ITR-3 Draft', status: 'Under Review' },
              ].map((task, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                  <span className="font-medium text-slate-900">{task.task}</span>
                  <span className={`text-[10px] font-bold ${task.status.includes('Approved') ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: TAX DOCUMENT VAULT */}
      {activeTab === 'documents' && (
        <div className="card-brutal p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-black text-xl text-slate-900">Tax Document Vault</h3>
              <p className="text-xs text-slate-500 font-medium">Secure storage for Form 26AS, GST Certificates, ITR Acknowledgements & Audit Reports</p>
            </div>
            <button className="btn-primary py-2.5 px-4 text-xs font-black uppercase tracking-wider flex items-center gap-2">
              <Upload size={14} /> Upload Tax Document
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Form 26AS FY 2025-26.pdf', category: 'TDS Credit', size: '1.2 MB', date: '15 May 2026' },
              { name: 'GST Registration Certificate REG-06.pdf', category: 'GST Document', size: '850 KB', date: '01 Jan 2025' },
              { name: 'ITR-3 Acknowledgement AY 2026-27.pdf', category: 'Income Tax', size: '2.4 MB', date: '12 Oct 2025' },
              { name: 'Tax Audit Report 3CA/3CD.pdf', category: 'CA Audit', size: '4.1 MB', date: '28 Oct 2025' },
              { name: 'Form 16A Q4 Certificates.pdf', category: 'TDS Certificate', size: '920 KB', date: '10 Jun 2026' },
            ].map((doc, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 hover:border-indigo-300 transition-all">
                <div className="flex items-start justify-between">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                    <FileText size={20} />
                  </div>
                  <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full uppercase">
                    {doc.category}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 truncate">{doc.name}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{doc.size} • Uploaded {doc.date}</p>
                </div>
                <button className="w-full py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-100 flex items-center justify-center gap-1">
                  <Download size={12} /> Download
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
