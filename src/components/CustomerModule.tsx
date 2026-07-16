import React, { useState } from 'react';
import { Users, UserPlus, Search, Building, CheckCircle2, FileText, Phone, Mail, MapPin, ExternalLink, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Customer } from '../types.ts';

export default function CustomerModule() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const [customers, setCustomers] = useState<Customer[]>([
    { id: '1', name: 'Arjun Mehta', company: 'Tata Konsulting Pvt Ltd', gstin: '27AABCT1234A1Z5', email: 'arjun@tatakonsulting.in', phone: '+91 98765 43210', city: 'Mumbai', group: 'Enterprise', totalBilled: 420000, outstanding: 30000, segment: 'vip' },
    { id: '2', name: 'Priya Sharma', company: 'Swarna Ventures', gstin: '36AAASV5678B2Z1', email: 'priya@swarna.in', phone: '+91 87654 32109', city: 'Hyderabad', group: 'SME', totalBilled: 280000, outstanding: 0, segment: 'customer' },
    { id: '3', name: 'Kabir Das', company: 'Redback Digital', gstin: '29AABCR9012C3Z8', email: 'kabir@redback.io', phone: '+91 76543 21098', city: 'Bengaluru', group: 'SME', totalBilled: 190000, outstanding: 42500, segment: 'vip' },
    { id: '4', name: 'Dr. Anita Roy', company: 'MedNova Health', gstin: '36AAACM3456D4Z2', email: 'anita@mednova.org', phone: '+91 91234 56789', city: 'Hyderabad', group: 'Startup', totalBilled: 84000, outstanding: 28000, segment: 'customer' },
    { id: '5', name: 'Vikram Singh', company: 'BluePeak Infra', gstin: '07AAABP7890E5Z9', email: 'vikram@bluepeak.in', phone: '+91 99887 76655', city: 'Delhi', group: 'Enterprise', totalBilled: 55000, outstanding: 27500, segment: 'customer' },
  ]);

  const [newCust, setNewCust] = useState({
    name: '',
    company: '',
    gstin: '',
    email: '',
    phone: '',
    city: 'Hyderabad',
    group: 'SME' as const
  });

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.gstin.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = selectedGroup === 'All' || c.group === selectedGroup;
    return matchesSearch && matchesGroup;
  });

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCust.company) return;
    const added: Customer = {
      id: Date.now().toString(),
      name: newCust.name || newCust.company,
      company: newCust.company,
      gstin: newCust.gstin || '36AABCP9999X1Z1',
      email: newCust.email || 'contact@business.in',
      phone: newCust.phone || '+91 98000 00000',
      city: newCust.city,
      group: newCust.group,
      totalBilled: 0,
      outstanding: 0,
      segment: 'lead'
    };
    setCustomers([added, ...customers]);
    setShowAddModal(false);
    setNewCust({ name: '', company: '', gstin: '', email: '', phone: '', city: 'Hyderabad', group: 'SME' });
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Clients</p>
          <p className="text-3xl font-black mt-1 text-slate-900">{customers.length}</p>
          <p className="text-xs text-slate-500 font-medium mt-1">48 registered overall</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Outstanding</p>
          <p className="text-3xl font-black mt-1 text-amber-600">₹1,28,000</p>
          <p className="text-xs text-amber-500 font-medium mt-1">Across 4 client accounts</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GST Verified</p>
          <p className="text-3xl font-black mt-1 text-emerald-600">100%</p>
          <p className="text-xs text-emerald-600 font-bold mt-1">All GSTINs validated</p>
        </div>
        <div className="card-brutal p-6">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Enterprise Share</p>
          <p className="text-3xl font-black mt-1 text-indigo-600">58%</p>
          <p className="text-xs text-indigo-500 font-medium mt-1">High-value contracts</p>
        </div>
      </div>

      {/* Directory Section */}
      <div className="card-brutal p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search by company, GSTIN, or contact..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-600"
              />
            </div>
            <select 
              value={selectedGroup}
              onChange={e => setSelectedGroup(e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-black uppercase text-slate-600 outline-none"
            >
              <option value="All">All Groups</option>
              <option value="Enterprise">Enterprise</option>
              <option value="SME">SME</option>
              <option value="Startup">Startup</option>
            </select>
          </div>

          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center gap-2 shrink-0"
          >
            <UserPlus size={16} /> Add New Client
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Company / Client</th>
                <th>GSTIN</th>
                <th>Group</th>
                <th>City</th>
                <th>Contact Info</th>
                <th>Total Billed</th>
                <th>Outstanding</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map(c => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-black text-xs">
                        {c.company.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 text-sm">{c.company}</p>
                        <p className="text-[10px] text-slate-400 font-bold">{c.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="font-mono font-bold text-xs text-slate-600">{c.gstin}</td>
                  <td>
                    <span className={`bento-badge ${
                      c.group === 'Enterprise' ? 'bg-indigo-100 text-indigo-700' :
                      c.group === 'SME' ? 'bg-blue-100 text-blue-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {c.group}
                    </span>
                  </td>
                  <td className="text-xs text-slate-600 font-medium">{c.city}</td>
                  <td>
                    <div className="text-[11px] text-slate-500 font-medium space-y-0.5">
                      <p className="flex items-center gap-1"><Mail size={12} className="text-slate-400" /> {c.email}</p>
                      <p className="flex items-center gap-1"><Phone size={12} className="text-slate-400" /> {c.phone}</p>
                    </div>
                  </td>
                  <td className="font-mono font-black text-slate-900">₹{c.totalBilled.toLocaleString()}</td>
                  <td className={`font-mono font-black ${c.outstanding > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                    ₹{c.outstanding.toLocaleString()}
                  </td>
                  <td>
                    <button className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors flex items-center gap-1">
                      Statement <ExternalLink size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Client Modal */}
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
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Add New Business Client</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              <form onSubmit={handleAddCustomer} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Company / Business Name</label>
                  <input 
                    type="text" 
                    required
                    value={newCust.company}
                    onChange={e => setNewCust({...newCust, company: e.target.value})}
                    placeholder="e.g. Nexa Digital Labs Pvt Ltd" 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">GSTIN Number</label>
                    <input 
                      type="text" 
                      value={newCust.gstin}
                      onChange={e => setNewCust({...newCust, gstin: e.target.value.toUpperCase()})}
                      placeholder="e.g. 36AABCP1234A1Z5" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Primary Contact Person</label>
                    <input 
                      type="text" 
                      value={newCust.name}
                      onChange={e => setNewCust({...newCust, name: e.target.value})}
                      placeholder="e.g. Rajesh Kumar" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Email Address</label>
                    <input 
                      type="email" 
                      value={newCust.email}
                      onChange={e => setNewCust({...newCust, email: e.target.value})}
                      placeholder="accounts@client.com" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Phone Number</label>
                    <input 
                      type="text" 
                      value={newCust.phone}
                      onChange={e => setNewCust({...newCust, phone: e.target.value})}
                      placeholder="+91 98765 43210" 
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">City / State</label>
                    <input 
                      type="text" 
                      value={newCust.city}
                      onChange={e => setNewCust({...newCust, city: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Client Group</label>
                    <select 
                      value={newCust.group}
                      onChange={e => setNewCust({...newCust, group: e.target.value as any})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                    >
                      <option value="Enterprise">Enterprise</option>
                      <option value="SME">SME</option>
                      <option value="Startup">Startup</option>
                      <option value="Retail">Retail</option>
                    </select>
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
                    Save Client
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
