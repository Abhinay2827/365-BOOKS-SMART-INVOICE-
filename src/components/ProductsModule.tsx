import React, { useState } from 'react';
import { Package, Plus, Search, Sparkles, Tag, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductService } from '../types.ts';
import { getSmartHSNAndTaxAdvisor } from '../services/geminiService.ts';

export default function ProductsModule() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | 'Product' | 'Service'>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState<any>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const [items, setItems] = useState<ProductService[]>([
    { id: '1', name: 'SEO & Organic Growth Campaign', type: 'Service', sku: 'SVC-001', hsnSac: '998312', unit: 'Month', rate: 40000, gstPercent: 18, stock: 'N/A', category: 'Digital Marketing' },
    { id: '2', name: 'Google Performance Max Ads Mgmt', type: 'Service', sku: 'SVC-002', hsnSac: '998371', unit: 'Month', rate: 25000, gstPercent: 18, stock: 'N/A', category: 'Digital Marketing' },
    { id: '3', name: 'Executive Laptop Bag — 15 Inch', type: 'Product', sku: 'PRD-011', hsnSac: '420292', unit: 'Pcs', rate: 1200, gstPercent: 12, stock: 5, category: 'Accessories' },
    { id: '4', name: 'A4 Printing Paper Ream (75 GSM)', type: 'Product', sku: 'PRD-012', hsnSac: '480100', unit: 'Ream', rate: 320, gstPercent: 12, stock: 2, category: 'Stationery' },
    { id: '5', name: 'Custom Full-Stack Web Development', type: 'Service', sku: 'SVC-007', hsnSac: '998314', unit: 'Project', rate: 85000, gstPercent: 18, stock: 'N/A', category: 'Technology' },
    { id: '6', name: 'Multi-Port USB-C Hub 4-in-1', type: 'Product', sku: 'PRD-019', hsnSac: '847330', unit: 'Pcs', rate: 850, gstPercent: 18, stock: 4, category: 'Electronics' }
  ]);

  const [newItem, setNewItem] = useState({
    name: '',
    type: 'Service' as 'Product' | 'Service',
    sku: '',
    hsnSac: '998314',
    unit: 'Month',
    rate: 10000,
    gstPercent: 18,
    stock: 0,
    category: 'Technology'
  });

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.hsnSac.includes(searchTerm);
    const matchesType = typeFilter === 'All' || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleAiLookup = async () => {
    if (!aiQuery.trim()) return;
    setIsAiLoading(true);
    const res = await getSmartHSNAndTaxAdvisor(aiQuery);
    setAiSuggestion(res);
    setIsAiLoading(false);
    if (res && res.hsnSac) {
      setNewItem(prev => ({
        ...prev,
        hsnSac: res.hsnSac,
        gstPercent: res.gstPercent || 18
      }));
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name) return;
    const added: ProductService = {
      id: Date.now().toString(),
      name: newItem.name,
      type: newItem.type,
      sku: newItem.sku || `${newItem.type === 'Product' ? 'PRD' : 'SVC'}-0${items.length + 10}`,
      hsnSac: newItem.hsnSac,
      unit: newItem.unit,
      rate: Number(newItem.rate),
      gstPercent: Number(newItem.gstPercent),
      stock: newItem.type === 'Service' ? 'N/A' : Number(newItem.stock),
      category: newItem.category
    };
    setItems([added, ...items]);
    setShowAddModal(false);
    setNewItem({ name: '', type: 'Service', sku: '', hsnSac: '998314', unit: 'Month', rate: 10000, gstPercent: 18, stock: 0, category: 'Technology' });
    setAiSuggestion(null);
  };

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Catalog Items</p>
          <p className="text-3xl font-black mt-1 text-slate-900">{items.length}</p>
          <p className="text-xs text-slate-500 font-medium mt-1">Products & Services catalog</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Services Offered</p>
          <p className="text-3xl font-black mt-1 text-indigo-600">{items.filter(i => i.type === 'Service').length}</p>
          <p className="text-xs text-indigo-500 font-medium mt-1">18% GST Applicable</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Products Tracked</p>
          <p className="text-3xl font-black mt-1 text-emerald-600">{items.filter(i => i.type === 'Product').length}</p>
          <p className="text-xs text-emerald-600 font-bold mt-1">Live Inventory active</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Service Rate</p>
          <p className="text-3xl font-black mt-1 text-blue-600">₹50,000</p>
          <p className="text-xs text-blue-500 font-medium mt-1">Standard B2B pricing</p>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="card-brutal p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search catalog by name, SKU or HSN/SAC..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-600"
              />
            </div>
            <select 
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value as any)}
              className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-black uppercase text-slate-600 outline-none"
            >
              <option value="All">All Types</option>
              <option value="Product">Products</option>
              <option value="Service">Services</option>
            </select>
          </div>

          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center gap-2 shrink-0"
          >
            <Plus size={16} /> Add Product / Service
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Type</th>
                <th>SKU</th>
                <th>HSN / SAC</th>
                <th>Category</th>
                <th>Unit Price</th>
                <th>GST Rate</th>
                <th>Stock Level</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="font-bold text-slate-900 text-sm">{item.name}</td>
                  <td>
                    <span className={`bento-badge ${
                      item.type === 'Service' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="font-mono font-bold text-xs text-slate-600">{item.sku}</td>
                  <td className="font-mono font-bold text-xs text-indigo-600">{item.hsnSac}</td>
                  <td className="text-xs text-slate-500 font-medium">{item.category}</td>
                  <td className="font-mono font-black text-slate-900">₹{item.rate.toLocaleString()} / {item.unit}</td>
                  <td className="font-bold text-slate-700">{item.gstPercent}% GST</td>
                  <td>
                    {item.type === 'Service' ? (
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Service</span>
                    ) : (
                      <span className={`bento-badge ${
                        typeof item.stock === 'number' && item.stock <= 2 ? 'bg-red-100 text-red-700' :
                        typeof item.stock === 'number' && item.stock <= 5 ? 'bg-amber-100 text-amber-700' :
                        'bg-emerald-100 text-emerald-700'
                      }`}>
                        {item.stock} in stock
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product / Service Modal with AI HSN Advisor */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-xl w-full shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Add Product or Service</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              {/* AI HSN & GST Advisor Assistant */}
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-xs uppercase tracking-widest">
                  <Sparkles size={14} /> AI Smart HSN & GST Advisor
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={aiQuery}
                    onChange={e => setAiQuery(e.target.value)}
                    placeholder="Describe item e.g. 'Laptop repair' or 'Cotton shirt'" 
                    className="flex-1 px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs font-bold outline-none"
                  />
                  <button 
                    type="button"
                    onClick={handleAiLookup}
                    disabled={isAiLoading}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1 shadow-sm hover:bg-indigo-700"
                  >
                    {isAiLoading ? <RefreshCw size={12} className="animate-spin" /> : 'Find Code'}
                  </button>
                </div>
                {aiSuggestion && (
                  <p className="text-[10px] text-indigo-700 font-bold bg-white/80 p-2 rounded-lg">
                    Suggested Code: <span className="font-mono underline">{aiSuggestion.hsnSac}</span> ({aiSuggestion.gstPercent}% GST) — {aiSuggestion.explanation}
                  </p>
                )}
              </div>

              <form onSubmit={handleAddItem} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Item Name</label>
                  <input 
                    type="text" 
                    required
                    value={newItem.name}
                    onChange={e => setNewItem({...newItem, name: e.target.value})}
                    placeholder="e.g. Cloud Server Hosting" 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Item Type</label>
                    <select 
                      value={newItem.type}
                      onChange={e => setNewItem({...newItem, type: e.target.value as any})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value="Service">Service</option>
                      <option value="Product">Product</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">HSN or SAC Code</label>
                    <input 
                      type="text" 
                      required
                      value={newItem.hsnSac}
                      onChange={e => setNewItem({...newItem, hsnSac: e.target.value})}
                      placeholder="e.g. 998314" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Selling Rate (₹)</label>
                    <input 
                      type="number" 
                      required
                      value={newItem.rate}
                      onChange={e => setNewItem({...newItem, rate: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">GST Percentage</label>
                    <select 
                      value={newItem.gstPercent}
                      onChange={e => setNewItem({...newItem, gstPercent: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value={18}>18% Standard</option>
                      <option value={12}>12% Reduced</option>
                      <option value={5}>5% Essential</option>
                      <option value={28}>28% Luxury</option>
                      <option value={0}>0% Exempt</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Unit</label>
                    <input 
                      type="text" 
                      value={newItem.unit}
                      onChange={e => setNewItem({...newItem, unit: e.target.value})}
                      placeholder="e.g. Month / Pcs" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                {newItem.type === 'Product' && (
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Initial Stock Quantity</label>
                    <input 
                      type="number" 
                      value={newItem.stock}
                      onChange={e => setNewItem({...newItem, stock: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                )}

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
                    Save Item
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
