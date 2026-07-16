import React, { useState } from 'react';
import { Tag, Plus, Search, Sparkles, FileText, Upload, CheckCircle2, RefreshCw, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ExpenseRecord } from '../types.ts';
import { scanReceiptWithAI } from '../services/geminiService.ts';

export default function ExpensesModule() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showOcrModal, setShowOcrModal] = useState(false);
  const [ocrText, setOcrText] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const [expenses, setExpenses] = useState<ExpenseRecord[]>([
    { id: '1', date: '2026-06-30', description: 'AWS Cloud Hosting & Dedicated Server', vendor: 'Amazon Web Services India', category: 'Software', amount: 42000, gstPaid: 7559, itcAvailable: true, tdsAmount: 0, status: 'Paid' },
    { id: '2', date: '2026-06-28', description: 'Office Space Rent — KPHB Hub June', vendor: 'Krishna Commercial Properties', category: 'Rent', amount: 35000, gstPaid: 0, itcAvailable: false, tdsAmount: 3500, status: 'Paid' },
    { id: '3', date: '2026-06-25', description: 'UI/UX Design Contract Work', vendor: 'Shruti Studio Designs', category: 'HR', amount: 18000, gstPaid: 0, itcAvailable: false, tdsAmount: 1800, status: 'Paid' },
    { id: '4', date: '2026-06-20', description: 'Google Workspace Enterprise Emails', vendor: 'Google India Pvt Ltd', category: 'Software', amount: 8400, gstPaid: 1281, itcAvailable: true, tdsAmount: 0, status: 'Paid' },
    { id: '5', date: '2026-06-15', description: 'CA Audit & Legal Retainer Services', vendor: 'Mehta & Associates CA Firm', category: 'Legal', amount: 15000, gstPaid: 2700, itcAvailable: true, tdsAmount: 1500, status: 'Due' },
  ]);

  const [newExp, setNewExp] = useState({
    description: '',
    vendor: '',
    category: 'Software',
    amount: 10000,
    gstPaid: 1800,
    itcAvailable: true,
    tdsAmount: 0,
    status: 'Paid' as const
  });

  const handleRunOcr = async () => {
    if (!ocrText.trim()) return;
    setIsScanning(true);
    const result = await scanReceiptWithAI(ocrText);
    setIsScanning(false);
    if (result) {
      const scanned: ExpenseRecord = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        description: result.description || 'Scanned Expense Bill',
        vendor: result.vendor || 'Vendor',
        category: result.category || 'Software',
        amount: Number(result.amount) || 5000,
        gstPaid: Number(result.gstPaid) || 0,
        itcAvailable: Boolean(result.itcAvailable),
        tdsAmount: Number(result.tdsAmount) || 0,
        status: 'Paid'
      };
      setExpenses([scanned, ...expenses]);
      setShowOcrModal(false);
      setOcrText('');
    }
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExp.description) return;
    const added: ExpenseRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      description: newExp.description,
      vendor: newExp.vendor || 'General Vendor',
      category: newExp.category,
      amount: Number(newExp.amount),
      gstPaid: Number(newExp.gstPaid),
      itcAvailable: newExp.itcAvailable,
      tdsAmount: Number(newExp.tdsAmount),
      status: newExp.status
    };
    setExpenses([added, ...expenses]);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Expenses (Jun)</p>
          <p className="text-3xl font-black mt-1 text-slate-900">₹1,18,400</p>
          <p className="text-xs text-slate-500 font-medium mt-1">Operating costs</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ITC Claimable (GST Credit)</p>
          <p className="text-3xl font-black mt-1 text-emerald-600">₹11,540</p>
          <p className="text-xs text-emerald-600 font-bold mt-1">Available in GSTR-2B</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">TDS Deducted</p>
          <p className="text-3xl font-black mt-1 text-amber-600">₹6,800</p>
          <p className="text-xs text-amber-500 font-medium mt-1">Section 194J & 194I</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pending Bills</p>
          <p className="text-3xl font-black mt-1 text-indigo-600">₹15,000</p>
          <p className="text-xs text-indigo-500 font-medium mt-1">1 vendor bill due</p>
        </div>
      </div>

      {/* Action Row */}
      <div className="card-brutal p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex gap-3">
            <button 
              onClick={() => setShowOcrModal(true)}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 border border-indigo-200 transition-all shadow-sm"
            >
              <Sparkles size={16} /> AI Bill OCR Scanner
            </button>
          </div>

          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={16} /> Record Expense
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Vendor</th>
                <th>Category</th>
                <th>Amount</th>
                <th>GST Paid (ITC)</th>
                <th>TDS</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map(exp => (
                <tr key={exp.id} className="hover:bg-slate-50 transition-colors">
                  <td className="text-slate-500 text-xs">{exp.date}</td>
                  <td className="font-bold text-slate-900">{exp.description}</td>
                  <td className="text-xs font-semibold text-slate-600">{exp.vendor}</td>
                  <td>
                    <span className="bento-badge bg-slate-100 text-slate-700">
                      {exp.category}
                    </span>
                  </td>
                  <td className="font-mono font-black text-slate-900">₹{exp.amount.toLocaleString()}</td>
                  <td>
                    {exp.itcAvailable ? (
                      <span className="text-xs font-bold text-emerald-600 font-mono">+₹{exp.gstPaid.toLocaleString()} ITC</span>
                    ) : (
                      <span className="text-xs text-slate-400 font-medium">—</span>
                    )}
                  </td>
                  <td>
                    {exp.tdsAmount > 0 ? (
                      <span className="text-xs font-bold text-amber-600 font-mono">₹{exp.tdsAmount.toLocaleString()}</span>
                    ) : (
                      <span className="text-xs text-slate-400 font-medium">—</span>
                    )}
                  </td>
                  <td>
                    <span className={`bento-badge ${exp.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {exp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI OCR Bill Reader Modal */}
      <AnimatePresence>
        {showOcrModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-lg w-full shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <Sparkles size={20} className="text-indigo-600" /> AI OCR Receipt & Bill Reader
                </h3>
                <button onClick={() => setShowOcrModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-slate-500 font-medium">
                  Paste bill text, email invoice copy, or type details below. Our Gemini AI engine will parse vendor name, total bill, GST tax, and TDS automatically!
                </p>

                <textarea 
                  rows={4}
                  value={ocrText}
                  onChange={e => setOcrText(e.target.value)}
                  placeholder="e.g. Invoice from Amazon Web Services India for AWS Cloud Hosting. Total amount ₹42,000 including 18% IGST ₹6,406 on SAC 998315..."
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-medium outline-none focus:border-indigo-600 resize-none"
                />

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setShowOcrModal(false)}
                    className="w-1/2 py-3 bg-slate-100 text-slate-700 rounded-2xl font-black text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button 
                    type="button"
                    onClick={handleRunOcr}
                    disabled={isScanning}
                    className="w-1/2 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
                  >
                    {isScanning ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
                    {isScanning ? 'Extracting...' : 'Parse & Save'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Manual Record Expense Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-lg w-full shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Record Business Expense</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              <form onSubmit={handleAddExpense} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Expense Description</label>
                  <input 
                    type="text" 
                    required
                    value={newExp.description}
                    onChange={e => setNewExp({...newExp, description: e.target.value})}
                    placeholder="e.g. Internet Broadband Bill June" 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Vendor Name</label>
                    <input 
                      type="text" 
                      value={newExp.vendor}
                      onChange={e => setNewExp({...newExp, vendor: e.target.value})}
                      placeholder="e.g. Airtel Fibernet" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Category</label>
                    <select 
                      value={newExp.category}
                      onChange={e => setNewExp({...newExp, category: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value="Software">Software & Cloud</option>
                      <option value="Rent">Office Rent</option>
                      <option value="Legal">Legal & Professional</option>
                      <option value="HR">HR & Freelancers</option>
                      <option value="Utilities">Utilities & Bills</option>
                      <option value="Marketing">Marketing & Ads</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Total Bill (₹)</label>
                    <input 
                      type="number" 
                      required
                      value={newExp.amount}
                      onChange={e => setNewExp({...newExp, amount: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">GST Paid (₹)</label>
                    <input 
                      type="number" 
                      value={newExp.gstPaid}
                      onChange={e => setNewExp({...newExp, gstPaid: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">TDS Amount (₹)</label>
                    <input 
                      type="number" 
                      value={newExp.tdsAmount}
                      onChange={e => setNewExp({...newExp, tdsAmount: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setShowAddModal(false)}
                    className="w-1/2 py-3 bg-slate-100 text-slate-700 rounded-2xl font-black text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                  >
                    Save Expense
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
