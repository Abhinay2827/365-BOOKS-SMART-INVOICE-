export enum Module {
  DASHBOARD = 'dashboard',
  INVOICES = 'invoices',
  ESTIMATES = 'estimates',
  CUSTOMERS = 'customers',
  PRODUCTS = 'products',
  PAYMENTS = 'payments',
  EXPENSES = 'expenses',
  INVENTORY = 'inventory',
  GST = 'gst',
  REPORTS = 'reports',
  USERS = 'users',
  SETTINGS = 'settings',
  LANDING = 'landing',
  PRICING = 'pricing',
  GST_SAATHI = 'gst_saathi',
  TAX_MITRA = 'tax_mitra',
  INVESTOR_HUB = 'investor_hub',
  GROWTH_DESK = 'growth_desk',
  LOANS = 'loans',
  CRM = 'crm'
}

export interface UserProfile {
  userId: string;
  businessName: string;
  gstNumber?: string;
  email: string;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  hsnSac: string;
  quantity: number;
  rate: number;
  gstPercent: number;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  type: 'Tax Invoice' | 'Proforma' | 'Export' | 'Retail' | 'Service';
  clientName: string;
  clientGstin?: string;
  clientAddress?: string;
  clientState?: string;
  invoiceDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalAmount: number;
  status: 'draft' | 'sent' | 'paid' | 'partial' | 'overdue';
  irnStatus?: 'Generated' | 'Pending' | 'Not Applicable';
  irnNumber?: string;
  ownerId?: string;
  createdAt?: string;
}

export interface Estimate {
  id: string;
  estimateNumber: string;
  clientName: string;
  date: string;
  validTill: string;
  amount: number;
  status: 'sent' | 'accepted' | 'rejected' | 'converted';
  itemsCount: number;
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  gstin: string;
  email: string;
  phone: string;
  city: string;
  group: 'Enterprise' | 'SME' | 'Startup' | 'Retail';
  totalBilled: number;
  outstanding: number;
  segment?: 'lead' | 'customer' | 'vip';
  lastContact?: string;
}

export interface ProductService {
  id: string;
  name: string;
  type: 'Product' | 'Service';
  sku: string;
  hsnSac: string;
  unit: string;
  rate: number;
  gstPercent: number;
  stock: number | 'N/A';
  category: string;
}

export interface PaymentRecord {
  id: string;
  receiptNo: string;
  date: string;
  customerName: string;
  invoiceNo: string;
  amount: number;
  mode: 'UPI' | 'NEFT' | 'IMPS' | 'Cheque' | 'Cash';
  type: 'Full' | 'Partial' | 'Advance' | 'Refund';
  refNumber: string;
}

export interface ExpenseRecord {
  id: string;
  date: string;
  description: string;
  vendor: string;
  category: string;
  amount: number;
  gstPaid: number;
  itcAvailable: boolean;
  tdsAmount: number;
  status: 'Paid' | 'Due';
}

export interface InventoryItem {
  id: string;
  productName: string;
  sku: string;
  category: string;
  stock: number;
  reorderLevel: number;
  value: number;
  warehouse: string;
  status: 'In Stock' | 'Low Stock' | 'Critical';
}

export interface LoanApplication {
  id: string;
  userId: string;
  amountRequested: number;
  status: string;
  lender: string;
  createdAt: string;
}

export interface Deal {
  id: string;
  customerName: string;
  value: number;
  stage: 'discovery' | 'proposal' | 'negotiation' | 'closed';
  probability: number;
}

