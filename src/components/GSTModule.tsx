import React, { useState } from 'react';
import { ShieldCheck, FileCheck, CheckCircle2, AlertCircle, RefreshCw, Download, ArrowRight } from 'lucide-react';

export default function GSTModule() {
  const [activeReturn, setActiveReturn] = useState<'GSTR1' | 'GSTR3B' | 'GSTR2B'>('GSTR1');

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-brutal p-6 bg-indigo-600 text-white">
          <p className="text-[10px] uppercase font-black tracking-widest opacity-80">GSTIN Active</p>
          <p className="text-2xl font-black mt-1 font-mono tracking-tight">36AABCP1234A1Z5</p>
          <div className="mt-3 flex items-center gap-1 text-[10px] bg-white/20 px-2.5 py-1 rounded-full w-fit font-bold uppercase">
            <CheckCircle2 size={12} /> Regular Taxpayer
          </div>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Output GST (Jun)</p>
          <p className="text-3xl font-black mt-1 text-slate-900">₹62,450</p>
          <p className="text-xs text-slate-500 font-medium mt-1">Collected from B2B clients</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Input Tax Credit (ITC)</p>
          <p className="text-3xl font-black mt-1 text-emerald-600">₹11,530</p>
          <p className="text-xs text-emerald-600 font-bold mt-1">Reconciled in GSTR-2B</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Net Payable Tax</p>
          <p className="text-3xl font-black mt-1 text-amber-600">₹50,920</p>
          <p className="text-xs text-amber-500 font-bold mt-1">Due Date: July 20, 2026</p>
        </div>
      </div>

      {/* Tax Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card-brutal p-6 lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">GST Statutory Filings Status</h3>
              <p className="text-xs text-slate-500 font-medium">Financial Year 2026–27 (Q1 Apr-Jun)</p>
            </div>
            <button className="btn-primary py-2 text-xs uppercase tracking-wider">
              File GSTR-1 Return →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Return Form</th>
                  <th>Period</th>
                  <th>Due Date</th>
                  <th>Filed Date</th>
                  <th>Tax Liability</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-amber-50/50">
                  <td className="font-bold text-slate-900">GSTR-1 (Outward Sales)</td>
                  <td className="text-xs font-semibold">June 2026</td>
                  <td className="text-xs font-bold text-amber-600">11 July 2026</td>
                  <td className="text-xs text-slate-400">—</td>
                  <td className="font-mono font-black">₹62,450</td>
                  <td><span className="bento-badge bg-amber-100 text-amber-800">Due Soon</span></td>
                </tr>
                <tr className="bg-amber-50/50">
                  <td className="font-bold text-slate-900">GSTR-3B (Summary Return)</td>
                  <td className="text-xs font-semibold">June 2026</td>
                  <td className="text-xs font-bold text-amber-600">20 July 2026</td>
                  <td className="text-xs text-slate-400">—</td>
                  <td className="font-mono font-black">₹50,920</td>
                  <td><span className="bento-badge bg-amber-100 text-amber-800">Due Soon</span></td>
                </tr>
                <tr>
                  <td className="font-bold text-slate-900">GSTR-1 (Outward Sales)</td>
                  <td className="text-xs font-semibold">May 2026</td>
                  <td className="text-xs font-medium">11 June 2026</td>
                  <td className="text-xs font-bold text-emerald-600">10 June 2026</td>
                  <td className="font-mono font-black">₹54,200</td>
                  <td><span className="bento-badge bg-emerald-100 text-emerald-800">Filed ✓</span></td>
                </tr>
                <tr>
                  <td className="font-bold text-slate-900">GSTR-3B (Summary Return)</td>
                  <td className="text-xs font-semibold">May 2026</td>
                  <td className="text-xs font-medium">20 June 2026</td>
                  <td className="text-xs font-bold text-emerald-600">19 June 2026</td>
                  <td className="font-mono font-black">₹42,800</td>
                  <td><span className="bento-badge bg-emerald-100 text-emerald-800">Filed ✓</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* HSN & SAC Summary */}
        <div className="card-brutal p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">HSN / SAC Summary</h3>
            <button className="text-[10px] text-indigo-600 font-bold uppercase">Export JSON</button>
          </div>

          <div className="space-y-3">
            {[
              { code: '998314', desc: 'IT & Software Development', taxable: '₹1,85,000', tax: '₹33,300', rate: '18%' },
              { code: '998371', desc: 'Advertising & Marketing', taxable: '₹1,20,000', tax: '₹21,600', rate: '18%' },
              { code: '998312', desc: 'SEO Services', taxable: '₹40,000', tax: '₹7,200', rate: '18%' },
              { code: '420292', desc: 'Leather & Tech Bags', taxable: '₹6,000', tax: '₹720', rate: '12%' },
            ].map((hsn, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center text-xs">
                <div>
                  <p className="font-mono font-bold text-indigo-600">{hsn.code} ({hsn.rate})</p>
                  <p className="text-[10px] text-slate-500 font-medium">{hsn.desc}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-black text-slate-900">{hsn.taxable}</p>
                  <p className="text-[10px] text-emerald-600 font-bold">GST: {hsn.tax}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
