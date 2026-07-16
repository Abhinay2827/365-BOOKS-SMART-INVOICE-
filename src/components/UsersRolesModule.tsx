import React, { useState } from 'react';
import { Users, UserPlus, Shield, CheckCircle2, XCircle, Mail, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function UsersRolesModule() {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [members, setMembers] = useState([
    { id: '1', name: 'Abhi (You)', email: 'abhi@pixeliq.in', role: 'Admin', status: 'Active', lastActive: 'Now' },
    { id: '2', name: 'Priya V. CA', email: 'priya@pixeliq.in', role: 'Accountant', status: 'Active', lastActive: '1 hr ago' },
    { id: '3', name: 'Rahul Kumar', email: 'rahul@pixeliq.in', role: 'Sales', status: 'Active', lastActive: 'Yesterday' },
    { id: '4', name: 'Sneha Sharma', email: 'sneha@pixeliq.in', role: 'Staff', status: 'Invited', lastActive: 'Pending' },
  ]);

  const [invite, setInvite] = useState({ name: '', email: '', role: 'Accountant' });

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invite.email) return;
    setMembers([
      ...members,
      {
        id: Date.now().toString(),
        name: invite.name || invite.email.split('@')[0],
        email: invite.email,
        role: invite.role,
        status: 'Invited',
        lastActive: 'Pending'
      }
    ]);
    setShowInviteModal(false);
    setInvite({ name: '', email: '', role: 'Accountant' });
  };

  const permissions = [
    { feature: 'Create & Edit Invoices', admin: true, acct: true, sales: true, staff: false },
    { feature: 'Delete & Void Invoices', admin: true, acct: false, sales: false, staff: false },
    { feature: 'Record Payments & Receipts', admin: true, acct: true, sales: true, staff: false },
    { feature: 'View Financial Reports & P&L', admin: true, acct: true, sales: false, staff: false },
    { feature: 'File GST Returns & Download JSON', admin: true, acct: true, sales: false, staff: false },
    { feature: 'Manage Customers & Pricing', admin: true, acct: true, sales: true, staff: true },
    { feature: 'Record Expense Bills & OCR', admin: true, acct: true, sales: false, staff: true },
    { feature: 'Manage Users & Permissions', admin: true, acct: false, sales: false, staff: false },
  ];

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="card-brutal p-6 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Team Access & RBAC Controls</h3>
          <p className="text-xs text-slate-500 font-medium">Assign roles and granular permissions for your team members</p>
        </div>
        <button 
          onClick={() => setShowInviteModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <UserPlus size={16} /> Invite Team Member
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Members List */}
        <div className="card-brutal p-6 space-y-4">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Active Team Members</h3>
          <div className="space-y-3">
            {members.map(m => (
              <div key={m.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center">
                    {m.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{m.name}</p>
                    <p className="text-xs text-slate-500">{m.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`bento-badge ${
                    m.role === 'Admin' ? 'bg-indigo-100 text-indigo-700' :
                    m.role === 'Accountant' ? 'bg-blue-100 text-blue-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {m.role}
                  </span>
                  <span className={`text-[10px] font-bold uppercase ${m.status === 'Active' ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {m.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Permission Grid */}
        <div className="card-brutal p-6 space-y-4">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Role Permissions Matrix</h3>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Admin</th>
                  <th>Accountant</th>
                  <th>Sales</th>
                  <th>Staff</th>
                </tr>
              </thead>
              <tbody>
                {permissions.map((p, idx) => (
                  <tr key={idx}>
                    <td className="font-bold text-slate-800 text-xs">{p.feature}</td>
                    <td className="text-center font-bold text-emerald-600">{p.admin ? '✓' : '—'}</td>
                    <td className="text-center font-bold text-emerald-600">{p.acct ? '✓' : '—'}</td>
                    <td className="text-center font-bold text-emerald-600">{p.sales ? '✓' : '—'}</td>
                    <td className="text-center font-bold text-emerald-600">{p.staff ? '✓' : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Invite Member Modal */}
      <AnimatePresence>
        {showInviteModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Invite Team Member</h3>
                <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle size={20} />
                </button>
              </div>

              <form onSubmit={handleInvite} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={invite.name}
                    onChange={e => setInvite({...invite, name: e.target.value})}
                    placeholder="e.g. Ramesh Kumar" 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={invite.email}
                    onChange={e => setInvite({...invite, email: e.target.value})}
                    placeholder="ramesh@company.com" 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Assigned Role</label>
                  <select 
                    value={invite.role}
                    onChange={e => setInvite({...invite, role: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                  >
                    <option value="Accountant">Accountant (Full GST & Financials)</option>
                    <option value="Sales">Sales Manager (Invoices & Quotes)</option>
                    <option value="Staff">Staff (Data Entry & Stock)</option>
                    <option value="Admin">Admin (Full Control)</option>
                  </select>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setShowInviteModal(false)}
                    className="w-1/2 py-3 bg-slate-100 text-slate-700 rounded-2xl font-black text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                  >
                    Send Invitation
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
