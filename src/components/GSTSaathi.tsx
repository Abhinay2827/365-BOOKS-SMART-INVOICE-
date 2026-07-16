import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowDownToLine, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Calendar, 
  DollarSign, 
  Search, 
  Filter, 
  Zap, 
  Building2, 
  Download, 
  Layers, 
  TrendingUp,
  BarChart3,
  HelpCircle,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

export default function GSTSaathi() {
  const [activeTab, setActiveTab] = useState<'overview' | 'gstr1' | 'gstr3b' | 'itc' | 'hsn'>('overview');
  const [searchHsn, setSearchHsn] = useState('');
  const [filterMismatch, setFilterMismatch] = useState<'all' | 'mismatch' | 'matched'>('all');

  const hsnData = [
    { code: '998313', desc: 'Information technology (IT) consulting and support services', gstRate: '18%', type: 'Service' },
    { code: '998314', desc: 'Internet telecommunication and cloud infrastructure services', gstRate: '18%', type: 'Service' },
    { code: '847130', desc: 'Portable automatic data processing machines (Laptops/Notebooks)', gstRate: '18%', type: 'Product' },
    { code: '851762', desc: 'Machines for reception, conversion and transmission of data/routers', gstRate: '18%', type: 'Product' },
    { code: '998211', desc: 'Legal and paralegal advisory and representation services', gstRate: '18%', type: 'Service' },
    { code: '998311', desc: 'Management consulting and business process services', gstRate: '18%', type: 'Service' },
    { code: '482010', desc: 'Registers, account books, notebooks, order books, receipt books', gstRate: '12%', type: 'Product' },
  ];

  const filteredHsn = hsnData.filter(item => 
    item.code.includes(searchHsn) || item.desc.toLowerCase().includes(searchHsn.toLowerCase())
  );

  const reconciliationData = [
    { vendor: 'Amazon Web Services India Ltd', gstin: '29AABCA1234A1ZB', invoiceNo: 'INV-AWS-8821', date: '12 Jun 2026', portalGst: '₹4,500', booksGst: '₹4,500', diff: '₹0', status: 'matched' },
    { vendor: 'Uber Business Mobility Pvt Ltd', gstin: '27AABCU9876B1ZC', invoiceNo: 'UBER-99120', date: '15 Jun 2026', portalGst: '₹840', booksGst: '₹840', diff: '₹0', status: 'matched' },
    { vendor: 'Vardhaman Office Stationery', gstin: '36AABCV5544C1ZD', invoiceNo: 'VS-00431', date: '20 Jun 2026', portalGst: '₹0', booksGst: '₹450', diff: '₹450', status: 'missing_in_portal' },
    { vendor: 'Google Cloud India Pvt Ltd', gstin: '07AABCG4321E1ZE', invoiceNo: 'GCP-77129', date: '18 Jun 2026', portalGst: '₹2,100', booksGst: '₹2,120', diff: '₹20', status: 'mismatch' },
    { vendor: 'Airtel Enterprise Solutions', gstin: '07AAACA2016R1Z3', invoiceNo: 'AIR-99081', date: '22 Jun 2026', portalGst: '₹1,620', booksGst: '₹1,620', diff: '₹0', status: 'matched' },
    { vendor: 'KPMG Advisory India Services', gstin: '27AABCK1001A1ZX', invoiceNo: 'KPMG-4412', date: '25 Jun 2026', portalGst: '₹18,000', booksGst: '₹18,000', diff: '₹0', status: 'matched' },
  ];

  const filteredRecon = reconciliationData.filter(row => {
    if (filterMismatch === 'mismatch') return row.status !== 'matched';
    if (filterMismatch === 'matched') return row.status === 'matched';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 z-10 relative">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-400/30">
                GST Compliance Suite
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-400/30 flex items-center gap-1">
                <CheckCircle2 size={12} /> GSTIN Active: 36AAACG1234A1Z5
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">GSTSaathi Compliance</h1>
            <p className="text-slate-300 text-xs mt-1 max-w-xl font-medium">
              365 Books Smart Invoice automated GSTR-1, GSTR-3B filing, real-time GSTR-2B ITC reconciliation, and HSN/SAC management platform.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-all shadow-lg flex items-center gap-2">
              <RefreshCw size={14} className="animate-spin" /> Sync Portal Data
            </button>
            <button className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl backdrop-blur-md transition-all flex items-center gap-2 border border-white/10">
              <Download size={14} /> Export All GST Returns
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mt-8 border-b border-slate-800/80 pb-0 overflow-x-auto">
          {[
            { id: 'overview', label: 'GST Dashboard & Reminders', icon: BarChart3 },
            { id: 'gstr1', label: 'GSTR-1 Tracking', icon: FileText },
            { id: 'gstr3b', label: 'GSTR-3B & Payments', icon: DollarSign },
            { id: 'itc', label: 'ITC Reconciliation (GSTR-2B)', icon: ShieldCheck },
            { id: 'hsn', label: 'HSN/SAC & GST Reports', icon: Layers },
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

      {/* TAB 1: OVERVIEW & REMINDERS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card-brutal p-6 bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200">Output GST Liability</p>
                  <p className="text-3xl font-black tracking-tight mt-1">₹1,84,200</p>
                </div>
                <div className="p-2 bg-white/10 rounded-xl">
                  <TrendingUp size={20} className="text-indigo-200" />
                </div>
              </div>
              <p className="text-[10px] text-indigo-100 mt-4 font-bold flex items-center gap-1">
                CGST: ₹92,100 | SGST: ₹92,100
              </p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-emerald-500">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Available ITC (GSTR-2B)</p>
                  <p className="text-3xl font-black text-slate-900 tracking-tight mt-1">₹1,24,500</p>
                </div>
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                  <CheckCircle2 size={20} />
                </div>
              </div>
              <p className="text-[10px] text-emerald-600 mt-4 font-bold flex items-center gap-1">
                <RefreshCw size={12} className="animate-spin" /> Auto-synced from GST Portal
              </p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-amber-500">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Net Tax Payable (Cash)</p>
                  <p className="text-3xl font-black text-amber-600 tracking-tight mt-1">₹59,700</p>
                </div>
                <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                  <DollarSign size={20} />
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-4 font-bold">
                Due Date: 20th July 2026 (19 days left)
              </p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-indigo-500">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">GSTR-1 Status</p>
                  <p className="text-2xl font-black text-indigo-600 tracking-tight mt-1">Ready for Filing</p>
                </div>
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <FileText size={20} />
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-4 font-bold">
                B2B Invoices: 42 | B2C: 118
              </p>
            </div>
          </div>

          {/* Timeline & Due Date Reminders */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Filing Status Timeline */}
            <div className="lg:col-span-2 card-brutal p-6 space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-black text-lg text-slate-900">GST Compliance Filing Timeline</h3>
                  <p className="text-xs text-slate-500 font-medium">Monthly cycle timeline for June 2026 Return Period</p>
                </div>
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full">FY 2026-27 Q1</span>
              </div>

              <div className="space-y-6 relative pl-6 border-l-2 border-indigo-100">
                {[
                  { title: 'Sales Invoice Data Locking & Validation', desc: '42 B2B invoices and 118 B2C bills verified without errors.', date: 'July 5, 2026', status: 'completed' },
                  { title: 'GSTR-1 Filing Due Date', desc: 'Outward supplies details to be submitted on GST Portal.', date: 'July 11, 2026', status: 'pending', urgent: true },
                  { title: 'GSTR-2B Auto-Drafted ITC Statement', desc: 'Auto-computed Input Tax Credit statement generated by GSTN.', date: 'July 14, 2026', status: 'upcoming' },
                  { title: 'GSTR-3B Tax Offset & Payment', desc: 'Pay net tax liability via PMT-06 challan and file GSTR-3B return.', date: 'July 20, 2026', status: 'upcoming' }
                ].map((item, idx) => (
                  <div key={idx} className="relative group">
                    <div className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-2 border-white ${
                      item.status === 'completed' ? 'bg-emerald-500' :
                      item.urgent ? 'bg-amber-500 animate-pulse' : 'bg-slate-300'
                    }`} />
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          {item.title}
                          {item.urgent && <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[9px] font-black uppercase rounded">Next Due</span>}
                        </h4>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">{item.desc}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-black text-slate-800">{item.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* GST Compliance Alerts & Reminders Widget */}
            <div className="card-brutal p-6 space-y-4 bg-slate-900 text-white">
              <div className="flex items-center gap-2 text-amber-400 font-black text-xs uppercase tracking-widest">
                <AlertTriangle size={16} /> GST Smart Alerts
              </div>
              <h3 className="text-xl font-black text-white">Action Items Required</h3>
              <div className="space-y-3 pt-2">
                <div className="p-3 bg-white/10 rounded-2xl border border-white/10 text-xs space-y-1">
                  <p className="font-bold text-amber-300 flex items-center gap-1">
                    <Clock size={12} /> GSTR-1 Due in 10 Days
                  </p>
                  <p className="text-slate-300 text-[11px]">Generate e-Invoices IRN for 3 pending invoices above ₹50,000 threshold.</p>
                </div>
                <div className="p-3 bg-white/10 rounded-2xl border border-white/10 text-xs space-y-1">
                  <p className="font-bold text-indigo-300 flex items-center gap-1">
                    <ShieldCheck size={12} /> 2 Mismatched Vendors in GSTR-2A
                  </p>
                  <p className="text-slate-300 text-[11px]">Vardhaman Stationery hasn't uploaded invoice VS-00431 worth ₹450 tax credit.</p>
                </div>
                <div className="p-3 bg-white/10 rounded-2xl border border-white/10 text-xs space-y-1">
                  <p className="font-bold text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 size={12} /> HSN Code Compliance 100%
                  </p>
                  <p className="text-slate-300 text-[11px]">All 6-digit HSN codes are valid as per CBIC guidelines.</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveTab('gstr1')}
                className="w-full mt-4 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition-all"
              >
                Review & File GSTR-1 →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GSTR-1 TRACKING */}
      {activeTab === 'gstr1' && (
        <div className="space-y-6">
          <div className="card-brutal p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-black text-xl text-slate-900">GSTR-1 Outward Supplies Tracker</h3>
                <p className="text-xs text-slate-500 font-medium">B2B, B2C, Exports & Credit Notes summary for filing</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-indigo-50 text-indigo-600 font-bold text-xs rounded-xl hover:bg-indigo-100 flex items-center gap-2">
                  <Download size={14} /> Download GSTR-1 JSON
                </button>
                <button className="btn-primary py-2 px-4 text-xs font-black uppercase tracking-wider">
                  Upload to GST Portal
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-black uppercase">B2B Taxable Value</p>
                <p className="text-xl font-black text-slate-900 mt-1">₹8,45,000</p>
                <p className="text-[10px] text-slate-500 mt-1">42 Invoices registered</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-black uppercase">B2C Taxable Value</p>
                <p className="text-xl font-black text-slate-900 mt-1">₹1,78,000</p>
                <p className="text-[10px] text-slate-500 mt-1">118 Small retail invoices</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-black uppercase">Total Output Tax (CGST+SGST+IGST)</p>
                <p className="text-xl font-black text-indigo-600 mt-1">₹1,84,200</p>
                <p className="text-[10px] text-indigo-600 mt-1 font-bold">18% Average Rate</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-black uppercase">Filing Readiness</p>
                <p className="text-xl font-black text-emerald-600 mt-1">100% Verified</p>
                <p className="text-[10px] text-emerald-600 mt-1 font-bold">No validation errors</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="data-table w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold">
                    <th>GSTIN / Client Name</th>
                    <th>Invoice No</th>
                    <th>Date</th>
                    <th>Place of Supply</th>
                    <th>Taxable Value</th>
                    <th>IGST</th>
                    <th>CGST</th>
                    <th>SGST</th>
                    <th>Total Tax</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { client: 'Tata Consultancy Services', gstin: '27AAACT1234A1ZB', inv: 'INV-0089', date: '01 Jun 2026', pos: '27-Maharashtra', val: '₹1,00,000', igst: '₹18,000', cgst: '₹0', sgst: '₹0', total: '₹18,000' },
                    { client: 'Redback Digital Systems', gstin: '36AABCR9911C1ZD', inv: 'INV-0088', date: '04 Jun 2026', pos: '36-Telangana', val: '₹42,500', igst: '₹0', cgst: '₹3,825', sgst: '₹3,825', total: '₹7,650' },
                    { client: 'MedNova Health Technologies', gstin: '29AABCM5512E1ZF', inv: 'INV-0087', date: '08 Jun 2026', pos: '29-Karnataka', val: '₹23,728', igst: '₹4,272', cgst: '₹0', sgst: '₹0', total: '₹4,272' },
                    { client: 'InfraCorp Solutions India', gstin: '36AAACI9001D1ZH', inv: 'INV-0086', date: '12 Jun 2026', pos: '36-Telangana', val: '₹2,50,000', igst: '₹0', cgst: '₹22,500', sgst: '₹22,500', total: '₹45,000' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 border-b border-slate-100">
                      <div>
                        <p className="font-bold text-slate-900">{row.client}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{row.gstin}</p>
                      </div>
                      <td className="font-mono font-bold text-indigo-600">{row.inv}</td>
                      <td>{row.date}</td>
                      <td>{row.pos}</td>
                      <td className="font-mono font-bold">{row.val}</td>
                      <td className="font-mono text-slate-600">{row.igst}</td>
                      <td className="font-mono text-slate-600">{row.cgst}</td>
                      <td className="font-mono text-slate-600">{row.sgst}</td>
                      <td className="font-mono font-black text-slate-900">{row.total}</td>
                      <td>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full">
                          Ready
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

      {/* TAB 3: GSTR-3B & PAYMENTS */}
      {activeTab === 'gstr3b' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 card-brutal p-6 space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-black text-xl text-slate-900">GSTR-3B Monthly Return Summary</h3>
                  <p className="text-xs text-slate-500 font-medium">Computed Outward vs Inward Supplies for Net Tax Calculation</p>
                </div>
                <span className="px-3 py-1 bg-amber-100 text-amber-800 font-bold text-xs rounded-full">Period: June 2026</span>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <p className="font-bold text-xs text-slate-500 uppercase">3.1 Outward Taxable Supplies</p>
                  <div className="grid grid-cols-4 gap-4 mt-2 font-mono text-xs">
                    <div><span className="text-[10px] text-slate-400 block">Total Value</span><b>₹10,23,000</b></div>
                    <div><span className="text-[10px] text-slate-400 block">IGST</span><b>₹22,272</b></div>
                    <div><span className="text-[10px] text-slate-400 block">CGST</span><b>₹80,964</b></div>
                    <div><span className="text-[10px] text-slate-400 block">SGST</span><b>₹80,964</b></div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <p className="font-bold text-xs text-emerald-600 uppercase">4. Eligible Input Tax Credit (ITC)</p>
                  <div className="grid grid-cols-4 gap-4 mt-2 font-mono text-xs">
                    <div><span className="text-[10px] text-slate-400 block">Total ITC Claimed</span><b>₹1,24,500</b></div>
                    <div><span className="text-[10px] text-slate-400 block">IGST Credit</span><b>₹14,500</b></div>
                    <div><span className="text-[10px] text-slate-400 block">CGST Credit</span><b>₹55,000</b></div>
                    <div><span className="text-[10px] text-slate-400 block">SGST Credit</span><b>₹55,000</b></div>
                  </div>
                </div>

                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200">
                  <p className="font-black text-xs text-amber-900 uppercase">5. Net Tax Payable in Cash (Offset by ITC)</p>
                  <div className="grid grid-cols-3 gap-4 mt-2 font-mono text-sm">
                    <div><span className="text-[10px] text-amber-700 block font-sans">Net IGST</span><b className="text-amber-900">₹7,772</b></div>
                    <div><span className="text-[10px] text-amber-700 block font-sans">Net CGST</span><b className="text-amber-900">₹25,964</b></div>
                    <div><span className="text-[10px] text-amber-700 block font-sans">Net SGST</span><b className="text-amber-900">₹25,964</b></div>
                  </div>
                </div>
              </div>
            </div>

            {/* PMT-06 Challan Generator */}
            <div className="card-brutal p-6 space-y-4 bg-gradient-to-br from-indigo-900 to-slate-900 text-white">
              <h3 className="text-xl font-black text-white">Generate PMT-06 Challan</h3>
              <p className="text-xs text-slate-300 font-medium">Create GST payment challan for net cash liability</p>
              
              <div className="space-y-3 pt-2 font-mono text-xs">
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-slate-400 font-sans">Cash Ledger Balance:</span>
                  <span className="font-bold text-emerald-400">₹12,400</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-slate-400 font-sans">Required Cash Deposit:</span>
                  <span className="font-bold text-amber-400">₹47,300</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-slate-400 font-sans">Payment Mode:</span>
                  <span className="font-bold text-white font-sans">Net Banking / NEFT</span>
                </div>
              </div>

              <button className="w-full mt-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg">
                Create & Pay PMT-06 Challan →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ITC RECONCILIATION */}
      {activeTab === 'itc' && (
        <div className="space-y-6">
          <div className="card-brutal p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h3 className="font-black text-xl text-slate-900">GSTR-2B Input Tax Credit (ITC) Reconciliation</h3>
                <p className="text-xs text-slate-500 font-medium">Compare purchase invoices in your 365 Books ledger with GST Portal GSTR-2B</p>
              </div>
              <div className="flex gap-2">
                <select 
                  value={filterMismatch} 
                  onChange={(e) => setFilterMismatch(e.target.value as any)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                >
                  <option value="all">All Records (6)</option>
                  <option value="mismatch">Mismatches / Missing Only (2)</option>
                  <option value="matched">Matched Only (4)</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="data-table w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold">
                    <th>Vendor Name</th>
                    <th>GSTIN</th>
                    <th>Invoice No</th>
                    <th>Date</th>
                    <th>GST in Portal (GSTR-2B)</th>
                    <th>GST in Books</th>
                    <th>Difference</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecon.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 border-b border-slate-100">
                      <td className="font-bold text-slate-900">{row.vendor}</td>
                      <td className="font-mono text-slate-500 text-[10px]">{row.gstin}</td>
                      <td className="font-mono">{row.invoiceNo}</td>
                      <td>{row.date}</td>
                      <td className="font-mono font-bold text-slate-800">{row.portalGst}</td>
                      <td className="font-mono font-bold text-slate-800">{row.booksGst}</td>
                      <td className={`font-mono font-black ${row.diff === '₹0' ? 'text-slate-400' : 'text-red-600'}`}>{row.diff}</td>
                      <td>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          row.status === 'matched' ? 'bg-emerald-100 text-emerald-800' :
                          row.status === 'mismatch' ? 'bg-red-100 text-red-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {row.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td>
                        {row.status !== 'matched' && (
                          <button className="text-[10px] font-bold text-indigo-600 hover:underline">
                            Nudge Vendor
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: HSN/SAC & GST REPORTS */}
      {activeTab === 'hsn' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card-brutal p-6 space-y-4">
              <h3 className="font-black text-xl text-slate-900">HSN/SAC Directory & Rate Finder</h3>
              <p className="text-xs text-slate-500 font-medium">Search official CBIC 6-digit HSN/SAC codes for invoicing</p>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text"
                  placeholder="Search HSN code or description (e.g., IT consulting, Laptop)..."
                  value={searchHsn}
                  onChange={(e) => setSearchHsn(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none focus:border-indigo-600"
                />
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {filteredHsn.map((item, i) => (
                  <div key={i} className="p-3 bg-slate-50 hover:bg-indigo-50/50 rounded-xl border border-slate-100 transition-colors flex justify-between items-center">
                    <div>
                      <span className="font-mono font-black text-indigo-600 text-xs px-2 py-0.5 bg-indigo-100/60 rounded">
                        {item.code}
                      </span>
                      <p className="text-xs font-bold text-slate-900 mt-1">{item.desc}</p>
                      <span className="text-[10px] text-slate-400 font-medium uppercase">{item.type}</span>
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-black text-xs rounded-xl">
                      {item.gstRate}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-brutal p-6 space-y-4">
              <h3 className="font-black text-xl text-slate-900">GST Compliance Reports Export</h3>
              <p className="text-xs text-slate-500 font-medium">Download ready-to-audit GST statements for CA submission</p>

              <div className="space-y-3">
                {[
                  { name: 'GSTR-1 Outward Supply Register', desc: 'Detailed invoice-level sales register with tax split', format: 'Excel / CSV / JSON' },
                  { name: 'GSTR-3B Summary Report', desc: 'Consolidated tax liability vs ITC claim report', format: 'PDF / Excel' },
                  { name: 'GSTR-2B Purchase Reconciliation', desc: 'Vendor-wise matched and unmatched ITC register', format: 'Excel' },
                  { name: 'HSN Summary Statement', desc: 'Product/Service category-wise HSN summary report', format: 'CSV / JSON' },
                ].map((rep, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{rep.name}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{rep.desc}</p>
                      <span className="text-[9px] font-mono text-indigo-600 font-bold">{rep.format}</span>
                    </div>
                    <button className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-1">
                      <Download size={14} /> Export
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
