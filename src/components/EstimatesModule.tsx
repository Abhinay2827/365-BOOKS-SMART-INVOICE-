import React, { useState } from 'react';
import { Plus, Search, FileText, CheckCircle2, ArrowRight, XCircle, Clock, Copy, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Estimate } from '../types.ts';

export default function EstimatesModule() {
  const [activeTab, setActiveTab] = useState<'all' | 'sent' | 'accepted' | 'rejected' | 'converted'>('all');
  const [showNewModal, setShowNewModal] = useState(false);
  const [estimates, setEstimates] = useState<Estimate[]>([
    { id: '1', estimateNumber: 'EST-0021', clientName: 'BluePeak Infra Pvt Ltd', date: '2026-06-30', validTill: '2026-07-14', amount: 240000, status: 'sent', itemsCount: 4 },
    { id: '2', estimateNumber: 'EST-0020', clientName: 'NexKart E-Commerce', date: '2026-06-22', validTill: '2026-07-06', amount: 85000, status: 'accepted', itemsCount: 2 },
    { id: '3', estimateNumber: 'EST-0019', clientName: 'Prism Creative Studios', date: '2026-06-10', validTill: '2026-06-24', amount: 55000, status: 'converted', itemsCount: 3 },
    { id: '4', estimateNumber: 'EST-0018', clientName: 'Zara Retail Stores', date: '2026-06-01', validTill: '2026-06-15', amount: 120000, status: 'rejected', itemsCount: 5 },
    { id: '5', estimateNumber: 'EST-0017', clientName: 'Tata Konsulting Pvt Ltd', date: '2026-05-25', validTill: '2026-06-08', amount: 180000, status: 'converted', itemsCount: 3 }
  ]);

  const [newEstimate, setNewEstimate] = useState({
    clientName: '',
    validTill: '2026-07-20',
    amount: 50000,
    itemsCount: 2
  });

  const filteredEstimates = estimates.filter(e => {
    if (activeTab === 'all') return true;
    return e.status === activeTab;
  });

  const handleConvert = (id: string) => {
    setEstimates(prev => prev.map(e => e.id === id ? { ...e, status: 'converted' } : e));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEstimate.clientName) return;
    const created: Estimate = {
      id: Date.now().toString(),
      estimateNumber: `EST-00${estimates.length + 22}`,
      clientName: newEstimate.clientName,
      date: new Date().toISOString().split('T')[0],
      validTill: newEstimate.validTill,
      amount: Number(newEstimate.amount),
      status: 'sent',
      itemsCount: Number(newEstimate.itemsCount)
    };
    setEstimates([created, ...estimates]);
    setShowNewModal(false);
    setNewEstimate({ clientName: '', validTill: '2026-07-20', amount: 50000, itemsCount: 2 });
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Quotations</p>
          <p className="text-3xl font-black mt-1 text-slate-900">₹6,80,000</p>
          <p className="text-xs text-slate-500 font-medium mt-1">14 estimates created</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Awaiting Acceptance</p>
          <p className="text-3xl font-black mt-1 text-indigo-600">₹2,40,000</p>
          <p className="text-xs text-indigo-500 font-medium mt-1">6 pending proposals</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Accepted & Ready</p>
          <p className="text-3xl font-black mt-1 text-emerald-600">₹85,000</p>
          <p className="text-xs text-emerald-600 font-bold mt-1">Ready to convert to Tax Invoice</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Conversion Rate</p>
          <p className="text-3xl font-black mt-1 text-blue-600">68%</p>
          <p className="text-xs text-blue-500 font-medium mt-1">Above industry benchmark</p>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="card-brutal p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All (14)' },
              { id: 'sent', label: 'Sent (6)' },
              { id: 'accepted', label: 'Accepted (1)' },
              { id: 'converted', label: 'Converted (2)' },
              { id: 'rejected', label: 'Rejected (1)' }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                  activeTab === t.id ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setShowNewModal(true)}
            className="btn-primary flex items-center gap-2 shrink-0"
          >
            <Plus size={16} /> Create Quotation
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Estimate #</th>
                <th>Client Name</th>
                <th>Created Date</th>
                <th>Valid Until</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEstimates.map(est => (
                <tr key={est.id} className="hover:bg-slate-50 transition-colors">
                  <td className="font-mono font-bold text-indigo-600">{est.estimateNumber}</td>
                  <td className="font-bold text-slate-800">{est.clientName}</td>
                  <td className="text-slate-500 text-xs">{est.date}</td>
                  <td className="text-slate-500 text-xs">{est.validTill}</td>
                  <td className="text-slate-600 font-bold">{est.itemsCount} items</td>
                  <td className="font-mono font-black text-slate-900">₹{est.amount.toLocaleString()}</td>
                  <td>
                    <span className={`bento-badge ${
                      est.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' :
                      est.status === 'sent' ? 'bg-indigo-100 text-indigo-700' :
                      est.status === 'converted' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {est.status}
                    </span>
                  </td>
                  <td>
                    {est.status === 'accepted' || est.status === 'sent' ? (
                      <button 
                        onClick={() => handleConvert(est.id)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm transition-all"
                      >
                        Convert to Invoice <ArrowRight size={12} />
                      </button>
                    ) : (
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        {est.status === 'converted' ? 'Invoice Linked' : 'Archived'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Estimate Modal */}
      <AnimatePresence>
        {showNewModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-lg w-full shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Create Quotation / Estimate</h3>
                <button onClick={() => setShowNewModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Client / Business Name</label>
                  <input 
                    type="text" 
                    required
                    value={newEstimate.clientName}
                    onChange={e => setNewEstimate({...newEstimate, clientName: e.target.value})}
                    placeholder="e.g. Acme Corporation" 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Estimated Total (₹)</label>
                    <input 
                      type="number" 
                      required
                      value={newEstimate.amount}
                      onChange={e => setNewEstimate({...newEstimate, amount: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Valid Until</label>
                    <input 
                      type="date" 
                      required
                      value={newEstimate.validTill}
                      onChange={e => setNewEstimate({...newEstimate, validTill: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setShowNewModal(false)}
                    className="w-1/2 py-3 bg-slate-100 text-slate-700 rounded-2xl font-black text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                  >
                    Send Quotation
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
