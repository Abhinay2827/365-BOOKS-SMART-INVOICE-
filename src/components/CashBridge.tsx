import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Building, 
  Wallet, 
  FileText, 
  CheckCircle2, 
  Plus, 
  DollarSign, 
  Calculator, 
  CreditCard, 
  Clock, 
  TrendingUp, 
  Building2, 
  AlertCircle,
  HelpCircle,
  Percent,
  RefreshCw,
  Award
} from 'lucide-react';

export default function CashBridge() {
  const [activeTab, setActiveTab] = useState<'financing' | 'dashboard' | 'emi' | 'partners' | 'credit_score'>('financing');
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>(['INV-0089', 'INV-0088']);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  const eligibleInvoices = [
    { id: 'INV-0089', client: 'Tata Consultancy Services', amount: '₹1,00,300', dueDate: '15 July 2026', eligibleLoan: '₹90,270 (90%)', status: 'Eligible' },
    { id: 'INV-0088', client: 'Redback Digital Systems', amount: '₹50,150', dueDate: '20 July 2026', eligibleLoan: '₹45,135 (90%)', status: 'Eligible' },
    { id: 'INV-0087', client: 'MedNova Health Technologies', amount: '₹28,000', dueDate: '28 July 2026', eligibleLoan: '₹25,200 (90%)', status: 'Eligible' },
    { id: 'INV-0086', client: 'InfraCorp Solutions India', amount: '₹2,50,000', dueDate: '05 Aug 2026', eligibleLoan: '₹2,25,000 (90%)', status: 'Eligible' },
  ];

  const toggleInvoiceSelect = (id: string) => {
    if (selectedInvoices.includes(id)) {
      setSelectedInvoices(selectedInvoices.filter(x => x !== id));
    } else {
      setSelectedInvoices([...selectedInvoices, id]);
    }
  };

  const calculateTotalEligible = () => {
    return selectedInvoices.length * 75000;
  };

  const handleApplyNow = () => {
    setAppliedSuccess(true);
    setTimeout(() => {
      setAppliedSuccess(false);
      alert('Application submitted to 50+ RBI-registered NBFC lending partners! You will receive instant approval within 10 minutes.');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 z-10 relative">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-400/30 flex items-center gap-1">
                <Wallet size={12} /> Loan On Invoice & Credit Desk
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-400/30">
                RBI Regulated Account Aggregator
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">Loan On Invoice Financing</h1>
            <p className="text-slate-300 text-xs mt-1 max-w-xl font-medium">
              365 Books Smart Invoice instant invoice discounting and working capital loan system with 50+ lending partners.
            </p>
          </div>

          {/* CIBIL Score Card */}
          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-indigo-500 flex flex-col items-center justify-center text-white shrink-0 shadow-lg">
              <span className="text-[9px] font-black uppercase">CIBIL</span>
              <span className="text-xl font-black leading-none">785</span>
            </div>
            <div>
              <p className="text-xs font-black text-white">Commercial Credit: Excellent</p>
              <p className="text-[10px] text-slate-300">Pre-approved up to ₹50.0 Lakhs</p>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mt-8 border-b border-slate-800/80 pb-0 overflow-x-auto">
          {[
            { id: 'financing', label: 'Eligible Invoice Financing', icon: FileText },
            { id: 'dashboard', label: 'Loan Dashboard & Active Credit', icon: Wallet },
            { id: 'emi', label: 'EMI & Repayment Tracker', icon: Clock },
            { id: 'partners', label: 'Lending Partners (50+)', icon: Building2 },
            { id: 'credit_score', label: 'Business Credit Score', icon: Award },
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

      {/* TAB 1: ELIGIBLE INVOICE FINANCING */}
      {activeTab === 'financing' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 card-brutal p-6 space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-black text-xl text-slate-900">Select Invoices for Instant Financing</h3>
                  <p className="text-xs text-slate-500 font-medium">Get up to 90% upfront cash against unpaid client invoices</p>
                </div>
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full">1.2% / month Interest</span>
              </div>

              <div className="overflow-x-auto">
                <table className="data-table w-full text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 font-bold">
                      <th>Select</th>
                      <th>Invoice ID</th>
                      <th>Client Name</th>
                      <th>Invoice Amount</th>
                      <th>Due Date</th>
                      <th>Max Eligible Advance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {eligibleInvoices.map((inv, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 border-b border-slate-100">
                        <td>
                          <input 
                            type="checkbox" 
                            checked={selectedInvoices.includes(inv.id)}
                            onChange={() => toggleInvoiceSelect(inv.id)}
                            className="w-4 h-4 text-indigo-600 rounded"
                          />
                        </td>
                        <td className="font-mono font-bold text-indigo-600">{inv.id}</td>
                        <td className="font-bold text-slate-900">{inv.client}</td>
                        <td className="font-mono font-bold">{inv.amount}</td>
                        <td className="text-slate-500">{inv.dueDate}</td>
                        <td className="font-mono font-black text-emerald-600">{inv.eligibleLoan}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Instant Application Widget */}
            <div className="card-brutal p-6 bg-slate-900 text-white space-y-4">
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Selected Invoices Summary</p>
              <h3 className="text-2xl font-black text-white">{selectedInvoices.length} Invoices Selected</h3>
              
              <div className="p-4 bg-white/10 rounded-2xl border border-white/10 space-y-2 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-300 font-sans">Total Disbursal:</span>
                  <span className="font-bold text-emerald-400">₹{selectedInvoices.length * 85000}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300 font-sans">Processing Fee:</span>
                  <span className="font-bold text-white">₹1,200</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300 font-sans">Disbursal Time:</span>
                  <span className="font-bold text-amber-300 font-sans">Under 2 Hours</span>
                </div>
              </div>

              <button 
                onClick={handleApplyNow}
                disabled={appliedSuccess || selectedInvoices.length === 0}
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
              >
                {appliedSuccess ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" /> Submitting to Lenders...
                  </>
                ) : (
                  <>
                    Apply Instant Funding <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LOAN DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card-brutal p-6 bg-gradient-to-br from-indigo-600 to-indigo-700 text-white">
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200">Active Credit Limit</p>
              <p className="text-3xl font-black mt-1">₹50,00,000</p>
              <p className="text-[10px] text-indigo-100 font-bold mt-2">Pre-approved limit</p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-emerald-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Borrowed</p>
              <p className="text-3xl font-black text-slate-900 mt-1">₹8,50,000</p>
              <p className="text-[10px] text-emerald-600 font-bold mt-2">2 Active Loans</p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-amber-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Outstanding Principal</p>
              <p className="text-3xl font-black text-amber-600 mt-1">₹3,20,000</p>
              <p className="text-[10px] text-slate-500 mt-2 font-medium">Next EMI: 10 July 2026</p>
            </div>

            <div className="card-brutal p-6 border-l-4 border-l-indigo-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Interest Rate</p>
              <p className="text-3xl font-black text-slate-900 mt-1">13.5% p.a.</p>
              <p className="text-[10px] text-indigo-600 font-bold mt-2">Lowest Market Rate</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EMI & REPAYMENT TRACKER */}
      {activeTab === 'emi' && (
        <div className="card-brutal p-6 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-black text-xl text-slate-900">EMI & Loan Repayment Schedule</h3>
            <p className="text-xs text-slate-500 font-medium">Automated NACH debit schedule across active loans</p>
          </div>

          <div className="overflow-x-auto">
            <table className="data-table w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold">
                  <th>Lender Name</th>
                  <th>Loan Type</th>
                  <th>EMI Amount</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>NACH Bank Account</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { lender: 'Lendingkart Finance', type: 'Invoice Financing', emi: '₹28,500', due: '10 July 2026', status: 'Upcoming', bank: 'HDFC Bank (A/c ...8812)' },
                  { lender: 'Indifi Capital', type: 'Working Capital', emi: '₹18,200', due: '15 July 2026', status: 'Upcoming', bank: 'ICICI Bank (A/c ...4321)' },
                  { lender: 'NeoGrowth Credit', type: 'Term Loan', emi: '₹32,000', due: '10 June 2026', status: 'Paid', bank: 'HDFC Bank (A/c ...8812)' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 border-b border-slate-100">
                    <td className="font-bold text-slate-900">{row.lender}</td>
                    <td className="text-slate-500 font-medium">{row.type}</td>
                    <td className="font-mono font-black text-slate-900">{row.emi}</td>
                    <td>{row.due}</td>
                    <td>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        row.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="font-medium text-slate-600">{row.bank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: LENDING PARTNERS */}
      {activeTab === 'partners' && (
        <div className="card-brutal p-6 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-black text-xl text-slate-900">Integrated RBI-Regulated Lending Partners</h3>
            <p className="text-xs text-slate-500 font-medium">Top NBFCs and Banks offering instant credit through 365 Books</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Lendingkart', rate: '13.5% p.a', maxLoan: 'Up to ₹50 L', badge: 'Fast Disbursal' },
              { name: 'Indifi Capital', rate: '14.0% p.a', maxLoan: 'Up to ₹35 L', badge: 'No Collateral' },
              { name: 'NeoGrowth Credit', rate: '14.5% p.a', maxLoan: 'Up to ₹40 L', badge: 'Daily Repayment' },
              { name: 'Tata Capital MSME', rate: '12.8% p.a', maxLoan: 'Up to ₹75 L', badge: 'Lowest ROI' },
              { name: 'Oxyzo Financial', rate: '13.2% p.a', maxLoan: 'Up to ₹1 Cr', badge: 'Raw Material Loan' },
              { name: 'Razorpay Capital', rate: '13.8% p.a', maxLoan: 'Up to ₹25 L', badge: 'Instant UPI Approval' },
            ].map((p, i) => (
              <div key={i} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-start">
                  <span className="font-black text-slate-900 text-sm">{p.name}</span>
                  <span className="text-[9px] font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full uppercase">
                    {p.badge}
                  </span>
                </div>
                <div className="space-y-1 font-mono text-xs">
                  <p className="text-slate-500 font-sans">Interest Rate: <b className="text-emerald-600">{p.rate}</b></p>
                  <p className="text-slate-500 font-sans">Max Loan: <b className="text-slate-900">{p.maxLoan}</b></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: BUSINESS CREDIT SCORE */}
      {activeTab === 'credit_score' && (
        <div className="card-brutal p-6 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-black text-xl text-slate-900">Commercial Credit Score Analysis</h3>
            <p className="text-xs text-slate-500 font-medium">CIBIL Commercial & Experian Business credit health breakdown</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-900 text-white rounded-2xl space-y-3">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">CIBIL Rank</span>
              <p className="text-4xl font-black text-emerald-400">CMR-2 (High Credit Quality)</p>
              <p className="text-xs text-slate-300">Your credit rank is in the top 5% of Indian businesses. Zero default history.</p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Key Credit Factors</span>
              <ul className="space-y-2 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-2 text-emerald-600"><CheckCircle2 size={14} /> 100% On-time GST filing history</li>
                <li className="flex items-center gap-2 text-emerald-600"><CheckCircle2 size={14} /> Low credit utilization (&lt; 20%)</li>
                <li className="flex items-center gap-2 text-emerald-600"><CheckCircle2 size={14} /> Verified GSTIN turnover in 365 Books</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
