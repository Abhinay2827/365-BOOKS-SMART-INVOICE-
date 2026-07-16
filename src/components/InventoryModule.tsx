import React, { useState } from 'react';
import { Building, Plus, Search, AlertTriangle, CheckCircle2, QrCode, RefreshCw, XCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { InventoryItem } from '../types.ts';

export default function InventoryModule() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBarcodeModal, setShowBarcodeModal] = useState(false);
  const [scannedSku, setScannedSku] = useState('PRD-011');

  const [items, setItems] = useState<InventoryItem[]>([
    { id: '1', productName: 'Executive Laptop Bag — 15 Inch', sku: 'PRD-011', category: 'Accessories', stock: 5, reorderLevel: 10, value: 6000, warehouse: 'Hyderabad Hub', status: 'Low Stock' },
    { id: '2', productName: 'A4 Printing Paper Ream (75 GSM)', sku: 'PRD-012', category: 'Stationery', stock: 2, reorderLevel: 20, value: 640, warehouse: 'Hyderabad Hub', status: 'Critical' },
    { id: '3', productName: 'Multi-Port USB-C Hub 4-in-1', sku: 'PRD-019', category: 'Electronics', stock: 4, reorderLevel: 8, value: 3400, warehouse: 'Hyderabad Hub', status: 'Low Stock' },
    { id: '4', productName: 'Laserjet Printer Ink Cartridge (Black)', sku: 'PRD-014', category: 'Stationery', stock: 1, reorderLevel: 5, value: 850, warehouse: 'Hyderabad Hub', status: 'Critical' },
    { id: '5', productName: 'HDMI Cable 2m Braided Gold', sku: 'PRD-022', category: 'Electronics', stock: 24, reorderLevel: 5, value: 14400, warehouse: 'Mumbai Central', status: 'In Stock' },
    { id: '6', productName: 'Spiral Hardbound Notebooks (Pack of 5)', sku: 'PRD-013', category: 'Stationery', stock: 48, reorderLevel: 10, value: 9600, warehouse: 'Hyderabad Hub', status: 'In Stock' },
  ]);

  const [newItem, setNewItem] = useState({
    productName: '',
    sku: '',
    category: 'Electronics',
    stock: 20,
    reorderLevel: 5,
    value: 5000,
    warehouse: 'Hyderabad Hub'
  });

  const handleStockAdjust = (id: string, delta: number) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const newStock = Math.max(0, item.stock + delta);
        let newStatus: 'In Stock' | 'Low Stock' | 'Critical' = 'In Stock';
        if (newStock <= 2) newStatus = 'Critical';
        else if (newStock <= item.reorderLevel) newStatus = 'Low Stock';
        return {
          ...item,
          stock: newStock,
          status: newStatus
        };
      }
      return item;
    }));
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.productName) return;
    const added: InventoryItem = {
      id: Date.now().toString(),
      productName: newItem.productName,
      sku: newItem.sku || `PRD-0${items.length + 30}`,
      category: newItem.category,
      stock: Number(newItem.stock),
      reorderLevel: Number(newItem.reorderLevel),
      value: Number(newItem.value),
      warehouse: newItem.warehouse,
      status: newItem.stock <= 2 ? 'Critical' : newItem.stock <= newItem.reorderLevel ? 'Low Stock' : 'In Stock'
    };
    setItems([added, ...items]);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Inventory Value</p>
          <p className="text-3xl font-black mt-1 text-slate-900">₹1,42,890</p>
          <p className="text-xs text-slate-500 font-medium mt-1">Across 2 warehouses</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Low Stock Alerts</p>
          <p className="text-3xl font-black mt-1 text-amber-600">4 SKUs</p>
          <p className="text-xs text-amber-500 font-medium mt-1">Below reorder threshold</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Critical Reorder</p>
          <p className="text-3xl font-black mt-1 text-red-600">2 SKUs</p>
          <p className="text-xs text-red-500 font-bold mt-1">Stock under 2 units</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Warehouses</p>
          <p className="text-3xl font-black mt-1 text-indigo-600">2 Hubs</p>
          <p className="text-xs text-indigo-500 font-medium mt-1">Hyderabad & Mumbai</p>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="card-brutal p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex gap-3">
            <button 
              onClick={() => setShowBarcodeModal(true)}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 border border-indigo-200 transition-all shadow-sm"
            >
              <QrCode size={16} /> Barcode Scanner Simulator
            </button>
          </div>

          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={16} /> Add Stock Item
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Warehouse</th>
                <th>Reorder Level</th>
                <th>Current Stock</th>
                <th>Est. Value</th>
                <th>Status</th>
                <th>Stock In / Out</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="font-bold text-slate-900">{item.productName}</td>
                  <td className="font-mono font-bold text-xs text-indigo-600">{item.sku}</td>
                  <td className="text-xs font-semibold text-slate-600">{item.category}</td>
                  <td className="text-xs text-slate-500">{item.warehouse}</td>
                  <td className="text-xs font-bold text-slate-500">{item.reorderLevel} units</td>
                  <td className="font-mono font-black text-slate-900 text-sm">{item.stock}</td>
                  <td className="font-mono font-bold text-slate-700">₹{item.value.toLocaleString()}</td>
                  <td>
                    <span className={`bento-badge ${
                      item.status === 'In Stock' ? 'bg-emerald-100 text-emerald-700' :
                      item.status === 'Low Stock' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => handleStockAdjust(item.id, -1)}
                        className="w-7 h-7 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg flex items-center justify-center font-bold text-xs transition-colors"
                        title="Stock Out (-1)"
                      >
                        -
                      </button>
                      <button 
                        onClick={() => handleStockAdjust(item.id, 1)}
                        className="w-7 h-7 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center font-bold text-xs transition-colors"
                        title="Stock In (+1)"
                      >
                        +
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Barcode Scanner Simulator Modal */}
      <AnimatePresence>
        {showBarcodeModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-sm w-full text-center shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <span className="text-xs font-black uppercase tracking-widest text-indigo-600 flex items-center gap-1">
                  <QrCode size={16} /> Barcode Scanner Simulator
                </span>
                <button onClick={() => setShowBarcodeModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={18} />
                </button>
              </div>

              <div className="p-6 bg-slate-900 text-white rounded-3xl relative overflow-hidden">
                <div className="w-full h-1 bg-red-500 absolute top-1/2 left-0 animate-pulse shadow-lg shadow-red-500"></div>
                <QrCode size={64} className="mx-auto text-indigo-400 opacity-80 mb-2" />
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Scanning Barcode SKU...</p>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Simulated Scanned SKU</label>
                <input 
                  type="text" 
                  value={scannedSku}
                  onChange={e => setScannedSku(e.target.value.toUpperCase())}
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold text-center outline-none focus:border-indigo-600"
                />
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    const matched = items.find(i => i.sku === scannedSku);
                    if (matched) {
                      handleStockAdjust(matched.id, 1);
                      alert(`Added +1 stock to ${matched.productName}!`);
                    } else {
                      alert(`SKU ${scannedSku} not found in inventory.`);
                    }
                  }}
                  className="w-full py-3 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 shadow-md"
                >
                  Confirm Stock In
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Stock Item Modal */}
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
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Add Inventory Stock Item</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              <form onSubmit={handleAddItem} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Product Name</label>
                  <input 
                    type="text" 
                    required
                    value={newItem.productName}
                    onChange={e => setNewItem({...newItem, productName: e.target.value})}
                    placeholder="e.g. Ergonomic Desk Chair" 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">SKU Barcode</label>
                    <input 
                      type="text" 
                      value={newItem.sku}
                      onChange={e => setNewItem({...newItem, sku: e.target.value.toUpperCase()})}
                      placeholder="e.g. PRD-099" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Category</label>
                    <select 
                      value={newItem.category}
                      onChange={e => setNewItem({...newItem, category: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value="Electronics">Electronics</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Stationery">Stationery</option>
                      <option value="Furniture">Furniture</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Initial Stock</label>
                    <input 
                      type="number" 
                      required
                      value={newItem.stock}
                      onChange={e => setNewItem({...newItem, stock: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Reorder Level</label>
                    <input 
                      type="number" 
                      required
                      value={newItem.reorderLevel}
                      onChange={e => setNewItem({...newItem, reorderLevel: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Total Value (₹)</label>
                    <input 
                      type="number" 
                      required
                      value={newItem.value}
                      onChange={e => setNewItem({...newItem, value: Number(e.target.value)})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Warehouse Location</label>
                  <select 
                    value={newItem.warehouse}
                    onChange={e => setNewItem({...newItem, warehouse: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  >
                    <option value="Hyderabad Hub">Hyderabad Hub (Main)</option>
                    <option value="Mumbai Central">Mumbai Central Hub</option>
                    <option value="Delhi NCR">Delhi NCR Hub</option>
                  </select>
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
                    Save Stock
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
