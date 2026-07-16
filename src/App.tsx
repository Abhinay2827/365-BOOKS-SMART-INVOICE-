import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Receipt, 
  Calculator, 
  Wallet, 
  Users, 
  TrendingUp,
  Settings,
  Bell,
  Menu,
  X,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  Tag,
  CreditCard,
  Building,
  BarChart2,
  UserCheck,
  Package,
  Globe,
  ShieldCheck,
  Sparkles,
  Building2,
  Rocket,
  Landmark,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Module } from './types.ts';
import { auth } from './firebase.ts';
import { onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

import SmartInvoice from './components/SmartInvoice.tsx';
import EstimatesModule from './components/EstimatesModule.tsx';
import CustomerModule from './components/CustomerModule.tsx';
import ProductsModule from './components/ProductsModule.tsx';
import PaymentsModule from './components/PaymentsModule.tsx';
import ExpensesModule from './components/ExpensesModule.tsx';
import InventoryModule from './components/InventoryModule.tsx';
import GSTModule from './components/GSTModule.tsx';
import ReportsModule from './components/ReportsModule.tsx';
import UsersRolesModule from './components/UsersRolesModule.tsx';
import SettingsModule from './components/SettingsModule.tsx';
import LandingPage from './components/LandingPage.tsx';

import InvestorHub from './components/InvestorHub.tsx';
import CashBridge from './components/CashBridge.tsx';
import TaxMitra from './components/TaxMitra.tsx';
import GSTSaathi from './components/GSTSaathi.tsx';
import GrowthDesk from './components/GrowthDesk.tsx';
import CRM from './components/CRM.tsx';

import BusinessDashboard from './components/BusinessDashboard.tsx';
import OnboardingTutorial from './components/OnboardingTutorial.tsx';

// Main Bento Dashboard
const MainBentoDashboard = ({ onNavigate }: { onNavigate: (m: Module) => void }) => (
  <div className="grid grid-cols-12 gap-4 sm:gap-6">
    {/* Revenue Large Bento */}
    <div className="col-span-12 lg:col-span-8 card-brutal p-6 sm:p-8 flex flex-col justify-between">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Net Revenue (Q1 FY27)</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter">₹12,45,600</h2>
        </div>
        <div className="bento-badge bg-emerald-100 text-emerald-700 self-start sm:self-auto">+22.4% MoM Growth</div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-6 sm:mt-8 pt-6 border-t border-slate-100">
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">Uncollected Invoices</p>
          <p className="text-lg sm:text-xl font-black text-amber-600">₹1,78,450</p>
        </div>
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">ITC Credit (GSTR-2B)</p>
          <p className="text-lg sm:text-xl font-black text-emerald-600">₹1,24,500</p>
        </div>
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">Operating Expenses</p>
          <p className="text-lg sm:text-xl font-black text-slate-900">₹1,18,400</p>
        </div>
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">Net Profit Margin</p>
          <p className="text-lg sm:text-xl font-black text-indigo-600">57.2%</p>
        </div>
      </div>
    </div>

    {/* GSTSaathi Highlight Bento */}
    <div className="col-span-12 lg:col-span-4 bg-indigo-600 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 text-white flex flex-col justify-between overflow-hidden relative shadow-xl shadow-indigo-200 min-h-[220px]">
      <div className="z-10">
        <div className="flex items-center gap-2 mb-1">
          <ShieldCheck size={20} />
          <h3 className="text-lg font-black uppercase tracking-tight">GST Saathi Compliance</h3>
        </div>
        <p className="text-indigo-100 text-xs font-medium">GSTR-1 & 3B Auto-Reconciliation</p>
      </div>
      <div className="z-10 py-4">
        <p className="text-2xl sm:text-3xl font-black mb-1 leading-none">GSTR-1 Ready</p>
        <p className="text-xs text-indigo-200 font-bold">Due Date: July 11, 2026</p>
      </div>
      <button 
        onClick={() => onNavigate(Module.GST_SAATHI)}
        className="z-10 w-full py-3 bg-white text-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-transform"
      >
        Open GST Saathi →
      </button>
    </div>

    {/* New Premium Business Modules Highlights */}
    <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Tax Mitra Card */}
      <div 
        onClick={() => onNavigate(Module.TAX_MITRA)}
        className="card-brutal p-6 bg-gradient-to-br from-indigo-50 to-white hover:border-indigo-300 transition-all cursor-pointer group space-y-3"
      >
        <div className="flex justify-between items-center">
          <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-2xl group-hover:scale-110 transition-transform">
            <Sparkles size={20} />
          </div>
          <span className="text-[9px] font-black uppercase text-indigo-600 tracking-wider bg-indigo-50 px-2 py-1 rounded-full">AI Powered</span>
        </div>
        <div>
          <h4 className="font-black text-slate-900 text-sm">Tax Mitra AI Assistant</h4>
          <p className="text-[11px] text-slate-500 mt-0.5">Section 44ADA savings, TDS 26AS matching & CA collaboration.</p>
        </div>
        <div className="text-xs font-bold text-indigo-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
          Optimize Taxes <ArrowRight size={12} />
        </div>
      </div>

      {/* Investor Hub Card */}
      <div 
        onClick={() => onNavigate(Module.INVESTOR_HUB)}
        className="card-brutal p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white hover:border-slate-700 transition-all cursor-pointer group space-y-3"
      >
        <div className="flex justify-between items-center">
          <div className="p-2.5 bg-white/10 text-emerald-400 rounded-2xl group-hover:scale-110 transition-transform">
            <Building2 size={20} />
          </div>
          <span className="text-[9px] font-black uppercase text-emerald-400 tracking-wider bg-emerald-500/20 px-2 py-1 rounded-full">Pre-Series A</span>
        </div>
        <div>
          <h4 className="font-black text-white text-sm">Investor Hub</h4>
          <p className="text-[11px] text-slate-300 mt-0.5">Investor CRM, Cap table, Valuation & AI pitch deck generator.</p>
        </div>
        <div className="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
          Fundraising Suite <ArrowRight size={12} />
        </div>
      </div>

      {/* Growth Desk Card */}
      <div 
        onClick={() => onNavigate(Module.GROWTH_DESK)}
        className="card-brutal p-6 bg-gradient-to-br from-indigo-900 to-indigo-950 text-white hover:border-indigo-700 transition-all cursor-pointer group space-y-3"
      >
        <div className="flex justify-between items-center">
          <div className="p-2.5 bg-white/10 text-indigo-300 rounded-2xl group-hover:scale-110 transition-transform">
            <Rocket size={20} />
          </div>
          <span className="text-[9px] font-black uppercase text-indigo-300 tracking-wider bg-indigo-500/20 px-2 py-1 rounded-full">+22.4% MoM</span>
        </div>
        <div>
          <h4 className="font-black text-white text-sm">Growth Desk</h4>
          <p className="text-[11px] text-slate-300 mt-0.5">Executive analytics, sales quota tracking & OKR goals.</p>
        </div>
        <div className="text-xs font-bold text-indigo-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
          View Growth Metrics <ArrowRight size={12} />
        </div>
      </div>

      {/* Loan On Invoice Card */}
      <div 
        onClick={() => onNavigate(Module.LOANS)}
        className="card-brutal p-6 bg-gradient-to-br from-emerald-50 to-white hover:border-emerald-300 transition-all cursor-pointer group space-y-3"
      >
        <div className="flex justify-between items-center">
          <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-2xl group-hover:scale-110 transition-transform">
            <Wallet size={20} />
          </div>
          <span className="text-[9px] font-black uppercase text-emerald-700 tracking-wider bg-emerald-100 px-2 py-1 rounded-full">50+ Lenders</span>
        </div>
        <div>
          <h4 className="font-black text-slate-900 text-sm">Loan On Invoice</h4>
          <p className="text-[11px] text-slate-500 mt-0.5">Instant invoice discounting up to 90% upfront cash.</p>
        </div>
        <div className="text-xs font-bold text-emerald-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
          Get Invoice Loan <ArrowRight size={12} />
        </div>
      </div>
    </div>

    {/* Quick Action Bento Grid */}
    <div className="col-span-12 lg:col-span-4 card-brutal p-6 space-y-4">
      <p className="font-black text-xs uppercase tracking-widest text-slate-400">Quick Actions</p>
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => onNavigate(Module.INVOICES)} className="p-4 bg-indigo-50 hover:bg-indigo-100 rounded-2xl text-left border border-indigo-100">
          <FileText size={20} className="text-indigo-600 mb-2" />
          <p className="text-xs font-black text-slate-900">New Invoice</p>
          <p className="text-[10px] text-slate-500 font-medium">GST & E-Invoice</p>
        </button>
        <button onClick={() => onNavigate(Module.ESTIMATES)} className="p-4 bg-emerald-50 hover:bg-emerald-100 rounded-2xl text-left border border-emerald-100">
          <Receipt size={20} className="text-emerald-600 mb-2" />
          <p className="text-xs font-black text-slate-900">Quotation</p>
          <p className="text-[10px] text-slate-500 font-medium">Send Proforma</p>
        </button>
        <button onClick={() => onNavigate(Module.EXPENSES)} className="p-4 bg-amber-50 hover:bg-amber-100 rounded-2xl text-left border border-amber-100">
          <Tag size={20} className="text-amber-600 mb-2" />
          <p className="text-xs font-black text-slate-900">Scan Bill</p>
          <p className="text-[10px] text-slate-500 font-medium">AI OCR Reader</p>
        </button>
        <button onClick={() => onNavigate(Module.PAYMENTS)} className="p-4 bg-blue-50 hover:bg-blue-100 rounded-2xl text-left border border-blue-100">
          <CreditCard size={20} className="text-blue-600 mb-2" />
          <p className="text-xs font-black text-slate-900">UPI Receipt</p>
          <p className="text-[10px] text-slate-500 font-medium">Record Payment</p>
        </button>
      </div>
    </div>

    {/* Recent Invoices Card */}
    <div className="col-span-12 lg:col-span-4 card-brutal p-6 space-y-4">
      <div className="flex justify-between items-center">
        <span className="font-black text-xs uppercase tracking-widest text-slate-400">Recent Invoices</span>
        <button onClick={() => onNavigate(Module.INVOICES)} className="text-[10px] text-indigo-600 font-bold uppercase">View All</button>
      </div>
      <div className="space-y-3">
        {[
          { inv: 'INV-0089', client: 'Tata Consultancy Services', amount: '₹1,00,300', status: 'Paid', color: 'emerald' },
          { inv: 'INV-0088', client: 'Redback Digital Systems', amount: '₹50,150', status: 'Pending', color: 'amber' },
          { inv: 'INV-0087', client: 'MedNova Health', amount: '₹28,000', status: 'Overdue', color: 'red' }
        ].map((item, idx) => (
          <div key={idx} className="p-3 bg-slate-50 rounded-2xl flex justify-between items-center border border-slate-100">
            <div>
              <p className="text-xs font-bold text-slate-900">{item.client}</p>
              <p className="text-[10px] text-slate-400 font-mono font-bold">{item.inv}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-black text-slate-900">{item.amount}</p>
              <span className={`text-[10px] font-bold ${item.color === 'emerald' ? 'text-emerald-600' : item.color === 'amber' ? 'text-amber-600' : 'text-red-600'}`}>
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Low Stock Warning Bento */}
    <div className="col-span-12 lg:col-span-4 card-brutal p-6 space-y-4">
      <div className="flex justify-between items-center">
        <span className="font-black text-xs uppercase tracking-widest text-slate-400">Inventory Alert</span>
        <button onClick={() => onNavigate(Module.INVENTORY)} className="text-[10px] text-indigo-600 font-bold uppercase">Manage Stock</button>
      </div>
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-3">
        <AlertCircle size={24} className="text-amber-600 shrink-0" />
        <div>
          <p className="text-xs font-black text-amber-900">4 Items Low in Stock</p>
          <p className="text-[10px] text-amber-700 font-medium mt-0.5">Laptop Bags & Printing Paper Reams reorder needed.</p>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [showLanding, setShowLanding] = useState(false);
  const [activeModule, setActiveModule] = useState<Module>(Module.DASHBOARD);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // Show tutorial automatically for first-time users
    const hasSeenTutorial = localStorage.getItem('365books_tutorial_seen');
    if (!hasSeenTutorial) {
      setShowTutorial(true);
    }
  }, []);

  const handleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      if (error.code !== 'auth/popup-closed-by-user') {
        console.error("Authentication error:", error);
      }
    }
  };

  const navigationItems = [
    { id: Module.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: Module.INVOICES, label: 'Invoices', icon: FileText },
    { id: Module.ESTIMATES, label: 'Estimates & Quotes', icon: Receipt },
    { id: Module.GST_SAATHI, label: 'GST Saathi', icon: ShieldCheck },
    { id: Module.TAX_MITRA, label: 'Tax Mitra', icon: Sparkles },
    { id: Module.INVESTOR_HUB, label: 'Investor Hub', icon: Building2 },
    { id: Module.GROWTH_DESK, label: 'Growth Desk', icon: Rocket },
    { id: Module.LOANS, label: 'Loan On Invoice', icon: Wallet },
    { id: Module.CUSTOMERS, label: 'Customers', icon: Users },
    { id: Module.PRODUCTS, label: 'Products & Services', icon: Package },
    { id: Module.PAYMENTS, label: 'Payments', icon: CreditCard },
    { id: Module.EXPENSES, label: 'Expenses & OCR', icon: Tag },
    { id: Module.INVENTORY, label: 'Inventory Stock', icon: Building },
    { id: Module.GST, label: 'GST & Tax Reports', icon: Calculator },
    { id: Module.REPORTS, label: 'Reports & Analytics', icon: BarChart2 },
    { id: Module.USERS, label: 'Users & Roles', icon: UserCheck },
    { id: Module.SETTINGS, label: 'Settings', icon: Settings },
  ];

  if (showLanding) {
    return (
      <LandingPage 
        onLaunchApp={() => setShowLanding(false)} 
        onOpenAuth={(mode) => handleSignIn()}
      />
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-100 font-sans text-slate-900 overflow-x-hidden">
      {/* Desktop Sidebar Navigation */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="hidden lg:flex bg-white border-r border-slate-200 flex-col z-40 sticky top-0 h-screen shadow-sm shrink-0"
      >
        <div className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden cursor-pointer" onClick={() => setShowLanding(true)}>
            <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xs shrink-0 shadow-md shadow-indigo-200">
              365
            </div>
            {isSidebarOpen && (
              <div className="truncate">
                <span className="font-black text-base tracking-tight text-slate-900 block leading-tight">365 Books</span>
                <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600">Smart Invoice</span>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-2 overflow-y-auto">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`sidebar-item w-full ${activeModule === item.id ? 'active' : ''} ${!isSidebarOpen ? 'justify-center px-0' : ''}`}
            >
              <item.icon size={18} className="shrink-0" />
              {isSidebarOpen && <span className="font-bold text-xs truncate">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-100 space-y-1">
          <button 
            onClick={() => setShowLanding(true)}
            className={`sidebar-item w-full text-indigo-600 hover:bg-indigo-50 ${!isSidebarOpen ? 'justify-center px-0' : ''}`}
          >
            <Globe size={18} className="shrink-0" />
            {isSidebarOpen && <span className="font-bold text-xs">Landing Page</span>}
          </button>
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className={`sidebar-item w-full ${!isSidebarOpen ? 'justify-center px-0' : ''}`}
          >
            {isSidebarOpen ? <X size={18} className="shrink-0" /> : <Menu size={18} className="shrink-0" />}
            {isSidebarOpen && <span className="font-bold text-xs">Collapse Sidebar</span>}
          </button>
        </div>
      </motion.aside>

      {/* Mobile Drawer Overlay (< lg breakpoint) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Slide-over Drawer */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-80 max-w-[85vw] bg-white h-full flex flex-col z-10 shadow-2xl"
            >
              <div className="p-5 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setShowLanding(true); setMobileMenuOpen(false); }}>
                  <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xs shrink-0 shadow-md">
                    365
                  </div>
                  <div>
                    <span className="font-black text-base tracking-tight text-slate-900 block leading-tight">365 Books</span>
                    <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600">Smart Invoice</span>
                  </div>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 rounded-xl"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveModule(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`sidebar-item w-full ${activeModule === item.id ? 'active' : ''}`}
                  >
                    <item.icon size={18} className="shrink-0" />
                    <span className="font-bold text-xs truncate">{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="p-4 border-t border-slate-100 space-y-2">
                <button 
                  onClick={() => { setShowLanding(true); setMobileMenuOpen(false); }}
                  className="sidebar-item w-full text-indigo-600 hover:bg-indigo-50"
                >
                  <Globe size={18} className="shrink-0" />
                  <span className="font-bold text-xs">Landing Page</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Screen */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50">
        {/* Header Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-3 flex-1">
            {/* Mobile Hamburger Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
              aria-label="Open Navigation Menu"
            >
              <Menu size={22} />
            </button>

            <div className="relative max-w-xs sm:max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search invoices, clients, GSTIN..." 
                className="w-full pl-9 pr-3 py-1.5 sm:py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none focus:border-indigo-600"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button 
              onClick={() => setShowTutorial(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl font-bold text-xs border border-indigo-100 transition-colors cursor-pointer"
              title="Open Guided Onboarding Tutorial"
            >
              <Sparkles size={14} className="text-indigo-600" />
              <span>Onboarding Tour</span>
            </button>

            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-600 rounded-full" />
            </button>
            <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-slate-200">
              {user ? (
                <>
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold leading-none text-slate-900">{user.displayName || 'PixelIQ Admin'}</p>
                    <p 
                      onClick={() => signOut(auth)}
                      className="text-[9px] text-red-500 mt-1 uppercase tracking-wider font-black cursor-pointer hover:underline"
                    >
                      Sign Out
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs uppercase overflow-hidden">
                    {user.photoURL ? <img src={user.photoURL} alt="" referrerPolicy="no-referrer" /> : user.email?.substring(0, 2).toUpperCase()}
                  </div>
                </>
              ) : (
                <button 
                  onClick={handleSignIn}
                  className="btn-primary py-2 px-3 sm:px-4 text-[11px] sm:text-xs font-black uppercase tracking-wider"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Content View */}
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">365 Books Smart Invoice • {activeModule}</p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                {activeModule === Module.DASHBOARD ? "Business Dashboard" : 
                 navigationItems.find(m => m.id === activeModule)?.label}
              </h2>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeModule === Module.DASHBOARD && (
                <BusinessDashboard 
                  onNavigate={setActiveModule} 
                  onOpenTutorial={() => setShowTutorial(true)} 
                />
              )}
              {activeModule === Module.INVOICES && <SmartInvoice />}
              {activeModule === Module.ESTIMATES && <EstimatesModule />}
              {activeModule === Module.GST_SAATHI && <GSTSaathi />}
              {activeModule === Module.TAX_MITRA && <TaxMitra />}
              {activeModule === Module.INVESTOR_HUB && <InvestorHub />}
              {activeModule === Module.GROWTH_DESK && <GrowthDesk />}
              {activeModule === Module.LOANS && <CashBridge />}
              {activeModule === Module.CUSTOMERS && <CustomerModule />}
              {activeModule === Module.PRODUCTS && <ProductsModule />}
              {activeModule === Module.PAYMENTS && <PaymentsModule />}
              {activeModule === Module.EXPENSES && <ExpensesModule />}
              {activeModule === Module.INVENTORY && <InventoryModule />}
              {activeModule === Module.GST && <GSTModule />}
              {activeModule === Module.REPORTS && <ReportsModule />}
              {activeModule === Module.USERS && <UsersRolesModule />}
              {activeModule === Module.SETTINGS && <SettingsModule />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <OnboardingTutorial 
        isOpen={showTutorial} 
        onClose={() => {
          setShowTutorial(false);
          localStorage.setItem('365books_tutorial_seen', 'true');
        }} 
        onNavigateToModule={(mod) => setActiveModule(mod)} 
      />
    </div>
  );
}
