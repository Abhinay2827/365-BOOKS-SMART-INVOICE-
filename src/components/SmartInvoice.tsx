import React, { useState } from 'react';
import { Plus, Search, FileText, Send, CheckCircle2, Clock, AlertCircle, Sparkles, Printer, QrCode, Share2, XCircle, RefreshCw, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Invoice, InvoiceItem } from '../types.ts';
import { generateAIInvoiceData } from '../services/geminiService.ts';

export default function SmartInvoice() {
  const [activeTab, setActiveTab] = useState<'all' | 'draft' | 'sent' | 'paid' | 'partial' | 'overdue'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: '1',
      invoiceNumber: 'INV-0089',
      type: 'Tax Invoice',
      clientName: 'Tata Konsulting Pvt Ltd',
      clientGstin: '27AABCT1234A1Z5',
      clientAddress: 'Bandra Kurla Complex, Mumbai 400051',
      clientState: '27 - Maharashtra',
      invoiceDate: '2026-06-28',
      dueDate: '2026-06-30',
      items: [
        { id: '1', description: 'SEO & Organic Growth Services - Jun', hsnSac: '998312', quantity: 1, rate: 40000, gstPercent: 18, amount: 47200 },
        { id: '2', description: 'Google Performance Max Ads Mgmt', hsnSac: '998371', quantity: 1, rate: 25000, gstPercent: 18, amount: 29500 },
        { id: '3', description: 'Meta Ads Management', hsnSac: '998371', quantity: 1, rate: 20000, gstPercent: 18, amount: 23600 }
      ],
      subtotal: 85000,
      cgst: 7650,
      sgst: 7650,
      igst: 0,
      totalAmount: 100300,
      status: 'paid',
      irnStatus: 'Generated',
      irnNumber: '9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d'
    },
    {
      id: '2',
      invoiceNumber: 'INV-0088',
      type: 'Tax Invoice',
      clientName: 'Redback Digital',
      clientGstin: '29AABCR9012C3Z8',
      clientAddress: 'Indiranagar, Bengaluru 560038',
      clientState: '29 - Karnataka',
      invoiceDate: '2026-06-25',
      dueDate: '2026-07-10',
      items: [
        { id: '1', description: 'UI/UX Design Contract', hsnSac: '998314', quantity: 1, rate: 42500, gstPercent: 18, amount: 50150 }
      ],
      subtotal: 42500,
      cgst: 0,
      sgst: 0,
      igst: 7650,
      totalAmount: 50150,
      status: 'sent',
      irnStatus: 'Generated',
      irnNumber: '11223344556677889900aabbccddeeff'
    },
    {
      id: '3',
      invoiceNumber: 'INV-0087',
      type: 'Export',
      clientName: 'MedNova Health Care',
      clientGstin: '36AAACM3456D4Z2',
      clientAddress: 'Banjara Hills, Hyderabad 500034',
      clientState: '36 - Telangana',
      invoiceDate: '2026-06-10',
      dueDate: '2026-06-25',
      items: [
        { id: '1', description: 'Medical Records SaaS License', hsnSac: '998313', quantity: 1, rate: 28000, gstPercent: 0, amount: 28000 }
      ],
      subtotal: 28000,
      cgst: 0,
      sgst: 0,
      igst: 0,
      totalAmount: 28000,
      status: 'overdue',
      irnStatus: 'Not Applicable'
    }
  ]);

  // Form State for manual creation
  const [form, setForm] = useState({
    clientName: 'Swarna Ventures',
    clientGstin: '36AAASV5678B2Z1',
    clientAddress: 'Kondapur, Hyderabad 500084',
    clientState: '36 - Telangana',
    type: 'Tax Invoice' as const,
    invoiceDate: '2026-07-01',
    dueDate: '2026-07-15',
    itemDesc: 'Full Stack App Development',
    hsnSac: '998314',
    rate: 50000,
    gstPercent: 18
  });

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          inv.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || inv.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const handleGenerateAiInvoice = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    const data = await generateAIInvoiceData(aiPrompt);
    setIsAiLoading(false);

    if (data && data.items) {
      const itemsList: InvoiceItem[] = data.items.map((it: any, idx: number) => {
        const itemSub = (it.quantity || 1) * (it.rate || 10000);
        const itemTax = itemSub * ((it.gstPercent || 18) / 100);
        return {
          id: idx.toString(),
          description: it.description || 'Service',
          hsnSac: it.hsnSac || '998314',
          quantity: it.quantity || 1,
          rate: it.rate || 10000,
          gstPercent: it.gstPercent || 18,
          amount: itemSub + itemTax
        };
      });

      const sub = itemsList.reduce((acc, i) => acc + (i.quantity * i.rate), 0);
      const tax = itemsList.reduce((acc, i) => acc + (i.quantity * i.rate * (i.gstPercent / 100)), 0);

      const created: Invoice = {
        id: Date.now().toString(),
        invoiceNumber: `INV-00${invoices.length + 90}`,
        type: (data.invoiceType as any) || 'Tax Invoice',
        clientName: data.clientName || 'AI Generated Client',
        clientGstin: data.clientGstin || '27AABCA1234A1Z5',
        clientAddress: 'BKC, Mumbai',
        clientState: '27 - Maharashtra',
        invoiceDate: new Date().toISOString().split('T')[0],
        dueDate: '2026-07-15',
        items: itemsList,
        subtotal: sub,
        cgst: tax / 2,
        sgst: tax / 2,
        igst: 0,
        totalAmount: sub + tax,
        status: 'sent',
        irnStatus: 'Generated',
        irnNumber: `irn_${Math.floor(Math.random()*100000000)}`
      };

      setInvoices([created, ...invoices]);
      setShowAiModal(false);
      setAiPrompt('');
    }
  };

  const handleCreateManual = (e: React.FormEvent) => {
    e.preventDefault();
    const sub = Number(form.rate);
    const tax = sub * (Number(form.gstPercent) / 100);
    const isInterstate = form.clientState.startsWith('27');

    const created: Invoice = {
      id: Date.now().toString(),
      invoiceNumber: `INV-00${invoices.length + 90}`,
      type: form.type,
      clientName: form.clientName,
      clientGstin: form.clientGstin,
      clientAddress: form.clientAddress,
      clientState: form.clientState,
      invoiceDate: form.invoiceDate,
      dueDate: form.dueDate,
      items: [
        {
          id: '1',
          description: form.itemDesc,
          hsnSac: form.hsnSac,
          quantity: 1,
          rate: Number(form.rate),
          gstPercent: Number(form.gstPercent),
          amount: sub + tax
        }
      ],
      subtotal: sub,
      cgst: isInterstate ? 0 : tax / 2,
      sgst: isInterstate ? 0 : tax / 2,
      igst: isInterstate ? tax : 0,
      totalAmount: sub + tax,
      status: 'sent',
      irnStatus: 'Generated',
      irnNumber: `irn_${Math.floor(Math.random()*100000000)}`
    };

    setInvoices([created, ...invoices]);
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Receivables Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-brutal p-6 bg-indigo-600 text-white">
          <p className="text-[10px] uppercase font-black tracking-widest opacity-80">Total Receivables</p>
          <p className="text-3xl font-black mt-1 italic tracking-tight">₹1,78,450</p>
          <div className="mt-3 flex items-center gap-1 text-[10px] bg-white/20 px-2.5 py-1 rounded-full w-fit font-bold uppercase">
            3 Unpaid Invoices
          </div>
        </div>

        <div className="card-brutal p-6 border-l-8 border-l-red-500">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Overdue Amount</p>
          <p className="text-3xl font-black mt-1 text-red-600 italic tracking-tight">₹28,000</p>
          <p className="text-[10px] text-red-500 font-black uppercase tracking-widest mt-2 flex items-center gap-1">
            <AlertCircle size={12} /> MedNova Health
          </p>
        </div>

        <div className="card-brutal p-6 border-l-8 border-l-emerald-500">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Collected This Month</p>
          <p className="text-3xl font-black mt-1 text-emerald-600 italic tracking-tight">₹1,00,300</p>
          <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-2">Tata Konsulting Paid</p>
        </div>

        <div className="card-brutal p-6 flex flex-col justify-center items-center text-center">
          <button 
            onClick={() => setShowAiModal(true)}
            className="w-full py-3 bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-sm"
          >
            <Sparkles size={16} /> AI Invoice Generator
          </button>
        </div>
      </div>

      {/* Main Invoices Data Card */}
      <div className="card-brutal p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          {/* Status Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Invoices' },
              { id: 'paid', label: 'Paid' },
              { id: 'sent', label: 'Sent / Pending' },
              { id: 'overdue', label: 'Overdue' }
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

          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search invoice # or client..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-600"
              />
            </div>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="btn-primary flex items-center gap-2 shrink-0"
            >
              <Plus size={16} /> New GST Invoice
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Type</th>
                <th>Client</th>
                <th>GSTIN</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>E-Invoice IRN</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map(inv => (
                <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                  <td className="font-mono font-bold text-indigo-600">{inv.invoiceNumber}</td>
                  <td>
                    <span className="bento-badge bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {inv.type}
                    </span>
                  </td>
                  <td className="font-bold text-slate-900">{inv.clientName}</td>
                  <td className="font-mono text-xs text-slate-500">{inv.clientGstin || 'Unregistered'}</td>
                  <td className="text-xs text-slate-500">{inv.invoiceDate}</td>
                  <td className="font-mono font-black text-slate-900">₹{inv.totalAmount.toLocaleString()}</td>
                  <td>
                    <span className={`bento-badge ${
                      inv.status === 'paid' ? 'bg-emerald-100 text-emerald-700' :
                      inv.status === 'sent' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                      {inv.irnStatus || 'Generated'}
                    </span>
                  </td>
                  <td>
                    <button 
                      onClick={() => {
                        setSelectedInvoice(inv);
                        setShowPreviewModal(true);
                      }}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors flex items-center gap-1"
                    >
                      <Eye size={12} /> View Invoice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Invoice Generator Modal */}
      <AnimatePresence>
        {showAiModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <Sparkles size={20} className="text-indigo-600 shrink-0" /> AI Prompt Invoice Generator
                </h3>
                <button onClick={() => setShowAiModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-slate-500 font-medium">
                  Describe what you want to invoice in plain English. Gemini AI will extract line items, calculate GST rates, select SAC/HSN codes, and structure a formal Tax Invoice!
                </p>

                <textarea 
                  rows={4}
                  value={aiPrompt}
                  onChange={e => setAiPrompt(e.target.value)}
                  placeholder="e.g. Invoice Acme Corp for 2 mobile app UI designs at 45,000 each and 1 year hosting at 12,000 with 18% GST."
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-medium outline-none focus:border-indigo-600 resize-none"
                />

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setShowAiModal(false)}
                    className="w-1/2 py-3 bg-slate-100 text-slate-700 rounded-2xl font-black text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button 
                    type="button"
                    onClick={handleGenerateAiInvoice}
                    disabled={isAiLoading}
                    className="w-1/2 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
                  >
                    {isAiLoading ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
                    {isAiLoading ? 'Generating...' : 'Generate Invoice'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Manual Create Invoice Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">Create GST Tax Invoice</h3>
                <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              <form onSubmit={handleCreateManual} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Invoice Type</label>
                    <select 
                      value={form.type}
                      onChange={e => setForm({...form, type: e.target.value as any})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value="Tax Invoice">Tax Invoice</option>
                      <option value="Proforma">Proforma Invoice</option>
                      <option value="Export">Export Invoice</option>
                      <option value="Retail">Retail Invoice</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Due Date</label>
                    <input 
                      type="date" 
                      value={form.dueDate}
                      onChange={e => setForm({...form, dueDate: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Customer / Client Name</label>
                  <input 
                    type="text" 
                    required
                    value={form.clientName}
                    onChange={e => setForm({...form, clientName: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Client GSTIN</label>
                    <input 
                      type="text" 
                      value={form.clientGstin}
                      onChange={e => setForm({...form, clientGstin: e.target.value.toUpperCase()})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Place of Supply (State)</label>
                    <select 
                      value={form.clientState}
                      onChange={e => setForm({...form, clientState: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value="36 - Telangana">36 - Telangana (CGST+SGST)</option>
                      <option value="27 - Maharashtra">27 - Maharashtra (IGST)</option>
                      <option value="29 - Karnataka">29 - Karnataka (IGST)</option>
                      <option value="07 - Delhi">07 - Delhi (IGST)</option>
                    </select>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Service / Item Description</label>
                  <input 
                    type="text" 
                    required
                    value={form.itemDesc}
                    onChange={e => setForm({...form, itemDesc: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">SAC/HSN Code</label>
                    <input 
                      type="text" 
                      value={form.hsnSac}
                      onChange={e => setForm({...form, hsnSac: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Rate (₹)</label>
                    <input 
                      type="number" 
                      required
                      value={form.rate}
                      onChange={e => setForm({...form, rate: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">GST Rate</label>
                    <select 
                      value={form.gstPercent}
                      onChange={e => setForm({...form, gstPercent: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value={18}>18%</option>
                      <option value={12}>12%</option>
                      <option value={5}>5%</option>
                      <option value={0}>0%</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setShowCreateModal(false)}
                    className="w-1/2 py-3 bg-slate-100 text-slate-700 rounded-2xl font-black text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                  >
                    Save & Issue Invoice
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Invoice Preview Modal */}
      <AnimatePresence>
        {showPreviewModal && selectedInvoice && (
          <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-8 space-y-6 text-slate-900"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <span className="text-xs font-black uppercase tracking-widest text-indigo-600">TAX INVOICE PREVIEW</span>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => window.print()}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1"
                  >
                    <Printer size={14} /> Print / PDF
                  </button>
                  <button onClick={() => setShowPreviewModal(false)} className="text-slate-400 hover:text-slate-600">
                    <XCircle size={20} />
                  </button>
                </div>
              </div>

              {/* Invoice Layout */}
              <div className="p-8 border border-slate-200 rounded-3xl space-y-6 font-sans">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-black text-indigo-900 tracking-tight">365 Books Smart Invoice</h2>
                    <p className="text-xs text-slate-500 font-bold">PixelIQ Innovation Pvt Ltd</p>
                    <p className="text-xs text-slate-500 font-mono">GSTIN: 36AABCP1234A1Z5</p>
                    <p className="text-xs text-slate-500">Hyderabad, Telangana 500072</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-slate-900">{selectedInvoice.invoiceNumber}</p>
                    <p className="text-xs text-slate-500 font-bold">Date: {selectedInvoice.invoiceDate}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-black uppercase tracking-wider">
                      {selectedInvoice.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-black uppercase tracking-widest text-slate-400 text-[10px]">Billed To</p>
                    <p className="font-bold text-slate-900 mt-1">{selectedInvoice.clientName}</p>
                    <p className="font-mono text-slate-600">GSTIN: {selectedInvoice.clientGstin}</p>
                    <p className="text-slate-600">{selectedInvoice.clientAddress}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black uppercase tracking-widest text-slate-400 text-[10px]">E-Invoice Details</p>
                    <p className="font-mono text-[10px] text-slate-600 truncate mt-1">IRN: {selectedInvoice.irnNumber || '9a8b7c6d5e4f'}</p>
                    <p className="text-slate-600">Ack Date: {selectedInvoice.invoiceDate}</p>
                  </div>
                </div>

                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-black uppercase text-[10px]">
                      <th className="py-2">Item</th>
                      <th className="py-2">SAC/HSN</th>
                      <th className="py-2 text-right">Rate</th>
                      <th className="py-2 text-right">GST</th>
                      <th className="py-2 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.items.map((it, idx) => (
                      <tr key={idx} className="border-b border-slate-100">
                        <td className="py-2 font-bold text-slate-800">{it.description}</td>
                        <td className="py-2 font-mono text-slate-600">{it.hsnSac}</td>
                        <td className="py-2 text-right font-mono">₹{it.rate.toLocaleString()}</td>
                        <td className="py-2 text-right font-mono">{it.gstPercent}%</td>
                        <td className="py-2 text-right font-mono font-bold">₹{it.amount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="border-t-2 border-indigo-900 pt-4 flex justify-between items-end">
                  <div className="text-[10px] text-slate-500 space-y-1">
                    <p className="font-bold text-slate-700">Bank: HDFC Bank Ltd | A/C: 50200012345678 | IFSC: HDFC0001234</p>
                    <p>UPI ID: 365books@icici</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Subtotal: ₹{selectedInvoice.subtotal.toLocaleString()}</p>
                    <p className="text-xs text-slate-500">CGST+SGST/IGST: ₹{(selectedInvoice.totalAmount - selectedInvoice.subtotal).toLocaleString()}</p>
                    <p className="text-xl font-black text-indigo-950 mt-1">Grand Total: ₹{selectedInvoice.totalAmount.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
