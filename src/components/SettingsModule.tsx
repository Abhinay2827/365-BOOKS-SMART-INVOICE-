import React, { useState } from 'react';
import { Settings, Building, FileText, Bell, CheckCircle2, Save } from 'lucide-react';

export default function SettingsModule() {
  const [profile, setProfile] = useState({
    companyName: 'PixelIQ Innovation Pvt Ltd',
    gstin: '36AABCP1234A1Z5',
    pan: 'AABCP1234A',
    address: 'KPHB Phase 1, Kukatpally, Hyderabad, Telangana 500072',
    phone: '+91 98765 43210',
    email: 'contact@pixeliq.in',
    bankName: 'HDFC Bank Ltd',
    accNo: '50200012345678',
    ifsc: 'HDFC0001234',
    branch: 'KPHB Hyderabad'
  });

  const [selectedTemplate, setSelectedTemplate] = useState('Classic');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSave} className="space-y-6">
        <div className="card-brutal p-6 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Business Profile & Settings</h3>
            <p className="text-xs text-slate-500 font-medium">Configure company info, GST details, invoice templates & bank accounts</p>
          </div>
          <button 
            type="submit"
            className="btn-primary flex items-center gap-2"
          >
            {isSaved ? <CheckCircle2 size={16} /> : <Save size={16} />}
            {isSaved ? 'Saved Successfully!' : 'Save All Settings'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Company & Tax Profile */}
          <div className="card-brutal p-6 space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Company & Tax Profile</h3>
            
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Company Registered Name</label>
              <input 
                type="text" 
                value={profile.companyName}
                onChange={e => setProfile({...profile, companyName: e.target.value})}
                className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">GSTIN Number</label>
                <input 
                  type="text" 
                  value={profile.gstin}
                  onChange={e => setProfile({...profile, gstin: e.target.value.toUpperCase()})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">PAN Number</label>
                <input 
                  type="text" 
                  value={profile.pan}
                  onChange={e => setProfile({...profile, pan: e.target.value.toUpperCase()})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Registered Address</label>
              <input 
                type="text" 
                value={profile.address}
                onChange={e => setProfile({...profile, address: e.target.value})}
                className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:border-indigo-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Phone Number</label>
                <input 
                  type="text" 
                  value={profile.phone}
                  onChange={e => setProfile({...profile, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Support Email</label>
                <input 
                  type="email" 
                  value={profile.email}
                  onChange={e => setProfile({...profile, email: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:border-indigo-600"
                />
              </div>
            </div>
          </div>

          {/* Bank Account Details for Invoices */}
          <div className="card-brutal p-6 space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Bank Account Details (Printed on Invoices)</h3>

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Bank Name</label>
              <input 
                type="text" 
                value={profile.bankName}
                onChange={e => setProfile({...profile, bankName: e.target.value})}
                className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-indigo-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">Account Number</label>
                <input 
                  type="text" 
                  value={profile.accNo}
                  onChange={e => setProfile({...profile, accNo: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-1">IFSC Code</label>
                <input 
                  type="text" 
                  value={profile.ifsc}
                  onChange={e => setProfile({...profile, ifsc: e.target.value.toUpperCase()})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-xs font-mono font-bold outline-none focus:border-indigo-600"
                />
              </div>
            </div>

            {/* Template Chooser */}
            <div className="pt-4 space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">Select PDF Invoice Template</label>
              <div className="grid grid-cols-3 gap-3">
                {['Classic', 'Modern', 'Minimal'].map(t => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setSelectedTemplate(t)}
                    className={`p-4 rounded-2xl text-center border-2 transition-all ${
                      selectedTemplate === t ? 'border-indigo-600 bg-indigo-50 font-black text-indigo-700' : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-wider">{t}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
