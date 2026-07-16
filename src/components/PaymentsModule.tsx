import React, { useState } from 'react';
import { CreditCard, Plus, Search, QrCode, ArrowDownRight, CheckCircle2, RefreshCw, XCircle, Download, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PaymentRecord } from '../types.ts';

export default function PaymentsModule() {
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [upiAmount, setUpiAmount] = useState('100300');
  const [upiInvoice, setUpiInvoice] = useState('INV-0089');

  const [payments, setPayments] = useState<PaymentRecord[]>([
    { id: '1', receiptNo: 'RCP-0041', date: '2026-06-30', customerName: 'Tata Konsulting Pvt Ltd', invoiceNo: 'INV-0089', amount: 100300, mode: 'NEFT', type: 'Full', refNumber: 'HDFC8834221' },
    { id: '2', receiptNo: 'RCP-0040', date: '2026-06-28', customerName: 'BluePeak Infra', invoiceNo: 'INV-0085', amount: 27500, mode: 'UPI', type: 'Partial', refNumber: 'UPI2026062891' },
    { id: '3', receiptNo: 'RCP-0039', date: '2026-06-25', customerName: 'Swarna Ventures', invoiceNo: 'ADV-005', amount: 25000, mode: 'IMPS', type: 'Advance', refNumber: 'IMPS2025011' },
    { id: '4', receiptNo: 'RCP-0038', date: '2026-06-20', customerName: 'Prism Studios', invoiceNo: 'INV-0084', amount: 21830, mode: 'NEFT', type: 'Full', refNumber: 'ICIC9921003' },
    { id: '5', receiptNo: 'REF-0004', date: '2026-06-15', customerName: 'Redback Digital', invoiceNo: 'CN-0003', amount: 5000, mode: 'Cheque', type: 'Refund', refNumber: 'CHQ0091234' },
  ]);

  const [newPay, setNewPay] = useState({
    customerName: 'Redback Digital',
    invoiceNo: 'INV-0088',
    amount: 42500,
    mode: 'UPI' as const,
    type: 'Full' as const,
    refNumber: 'UPI9988776655'
  });

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const created: PaymentRecord = {
      id: Date.now().toString(),
      receiptNo: `RCP-00${payments.length + 42}`,
      date: new Date().toISOString().split('T')[0],
      customerName: newPay.customerName,
      invoiceNo: newPay.invoiceNo,
      amount: Number(newPay.amount),
      mode: newPay.mode,
      type: newPay.type,
      refNumber: newPay.refNumber || `TXN${Math.floor(Math.random()*10000000)}`
    };
    setPayments([created, ...payments]);
    setShowRecordModal(false);
  };

  return (
    <div className="space-y-6">
      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Collected (This Month)</p>
          <p className="text-3xl font-black mt-1 text-emerald-600">₹1,74,630</p>
          <p className="text-xs text-emerald-600 font-bold mt-1">↑ 22% increase in collections</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">UPI Instant Receipts</p>
          <p className="text-3xl font-black mt-1 text-indigo-600">₹52,500</p>
          <p className="text-xs text-indigo-500 font-medium mt-1">Zero payment gateway fees</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Advance Balance</p>
          <p className="text-3xl font-black mt-1 text-blue-600">₹25,000</p>
          <p className="text-xs text-blue-500 font-medium mt-1">Held in deposit</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Refunds / Adjustments</p>
          <p className="text-3xl font-black mt-1 text-slate-700">₹5,000</p>
          <p className="text-xs text-slate-500 font-medium mt-1">1 credit note settled</p>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="card-brutal p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex gap-3">
            <button 
              onClick={() => setShowUpiModal(true)}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 border border-indigo-200 transition-all"
            >
              <QrCode size={16} /> Generate UPI QR Code
            </button>
          </div>

          <button 
            onClick={() => setShowRecordModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={16} /> Record Payment Receipt
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Receipt #</th>
                <th>Date</th>
                <th>Customer Name</th>
                <th>Linked Invoice</th>
                <th>Payment Mode</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Ref / UTR Number</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(p => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="font-mono font-bold text-indigo-600">{p.receiptNo}</td>
                  <td className="text-slate-500 text-xs">{p.date}</td>
                  <td className="font-bold text-slate-900">{p.customerName}</td>
                  <td className="font-mono text-xs text-slate-600">{p.invoiceNo}</td>
                  <td>
                    <span className={`bento-badge ${
                      p.mode === 'UPI' ? 'bg-indigo-100 text-indigo-700' :
                      p.mode === 'NEFT' ? 'bg-blue-100 text-blue-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {p.mode}
                    </span>
                  </td>
                  <td>
                    <span className={`bento-badge ${
                      p.type === 'Full' ? 'bg-emerald-100 text-emerald-700' :
                      p.type === 'Partial' ? 'bg-amber-100 text-amber-700' :
                      p.type === 'Advance' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {p.type}
                    </span>
                  </td>
                  <td className={`font-mono font-black text-sm ${p.type === 'Refund' ? 'text-red-600' : 'text-emerald-600'}`}>
                    {p.type === 'Refund' ? '-' : '+'}₹{p.amount.toLocaleString()}
                  </td>
                  <td className="font-mono text-xs text-slate-500">{p.refNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      <AnimatePresence>
        {showRecordModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-lg w-full shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Record Received Payment</h3>
                <button onClick={() => setShowRecordModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              <form onSubmit={handleRecordPayment} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Customer Name</label>
                  <input 
                    type="text" 
                    required
                    value={newPay.customerName}
                    onChange={e => setNewPay({...newPay, customerName: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Invoice / Reference #</label>
                    <input 
                      type="text" 
                      required
                      value={newPay.invoiceNo}
                      onChange={e => setNewPay({...newPay, invoiceNo: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Amount Received (₹)</label>
                    <input 
                      type="number" 
                      required
                      value={newPay.amount}
                      onChange={e => setNewPay({...newPay, amount: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Payment Mode</label>
                    <select 
                      value={newPay.mode}
                      onChange={e => setNewPay({...newPay, mode: e.target.value as any})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                      <option value="NEFT">NEFT / RTGS Bank Transfer</option>
                      <option value="IMPS">IMPS Instant Transfer</option>
                      <option value="Cheque">Cheque</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Payment Type</label>
                    <select 
                      value={newPay.type}
                      onChange={e => setNewPay({...newPay, type: e.target.value as any})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value="Full">Full Settlement</option>
                      <option value="Partial">Partial Payment</option>
                      <option value="Advance">Advance Deposit</option>
                      <option value="Refund">Refund / Credit Note</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Bank UTR / Transaction Ref</label>
                  <input 
                    type="text" 
                    value={newPay.refNumber}
                    onChange={e => setNewPay({...newPay, refNumber: e.target.value})}
                    placeholder="e.g. UTR1234567890" 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setShowRecordModal(false)}
                    className="w-1/2 py-3 bg-slate-100 text-slate-700 rounded-2xl font-black text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 py-3 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 shadow-lg shadow-emerald-200"
                  >
                    Save Payment
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* UPI QR Code Generator Modal */}
      <AnimatePresence>
        {showUpiModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-sm w-full text-center shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <span className="text-xs font-black uppercase tracking-widest text-indigo-600 flex items-center gap-1">
                  <QrCode size={16} /> Instant UPI Payment
                </span>
                <button onClick={() => setShowUpiModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={18} />
                </button>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Scan with GPay, PhonePe, Paytm</p>
                <h4 className="text-3xl font-black text-slate-900 tracking-tight">₹{Number(upiAmount).toLocaleString()}</h4>
                <p className="text-xs font-bold text-slate-500">For Invoice #{upiInvoice}</p>
              </div>

              <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl inline-block shadow-inner">
                {/* SVG Mock UPI QR Code */}
                <svg className="w-48 h-48 mx-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="100" height="100" rx="12" fill="white"/>
                  <rect x="10" y="10" width="25" height="25" rx="4" fill="#1E1B4B"/>
                  <rect x="15" y="15" width="15" height="15" fill="white"/>
                  <rect x="18" y="18" width="9" height="9" fill="#1E1B4B"/>
                  
                  <rect x="65" y="10" width="25" height="25" rx="4" fill="#1E1B4B"/>
                  <rect x="70" y="15" width="15" height="15" fill="white"/>
                  <rect x="73" y="18" width="9" height="9" fill="#1E1B4B"/>
                  
                  <rect x="10" y="65" width="25" height="25" rx="4" fill="#1E1B4B"/>
                  <rect x="15" y="70" width="15" height="15" fill="white"/>
                  <rect x="18" y="73" width="9" height="9" fill="#1E1B4B"/>

                  <path d="M40 10H60V20H40V10Z" fill="#4338CA"/>
                  <path d="M40 30H50V50H40V30Z" fill="#4338CA"/>
                  <path d="M60 30H80V40H60V30Z" fill="#4338CA"/>
                  <path d="M10 40H30V50H10V40Z" fill="#4338CA"/>
                  <path d="M40 60H60V80H40V60Z" fill="#4338CA"/>
                  <path d="M70 60H90V90H70V60Z" fill="#4338CA"/>
                </svg>
                <p className="text-[10px] font-bold text-slate-400 mt-2">UPI ID: 365books@icici</p>
              </div>

              <div className="pt-2 flex gap-2">
                <button 
                  onClick={() => setShowUpiModal(false)}
                  className="w-full py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-md"
                >
                  Done Collecting
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
