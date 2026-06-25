// ─── Finance Types ───────────────────────────────────────────

export type InvoiceType = "receivable" | "payable";
export type InvoiceStatus = "draft" | "pending" | "paid" | "overdue" | "cancelled";
export type TransactionType = "income" | "expense" | "transfer";
export type TransactionStatus = "completed" | "pending" | "failed" | "cancelled";
export type ExpenseStatus = "draft" | "pending" | "approved" | "rejected" | "paid";
export type AccountType = "asset" | "liability" | "equity" | "revenue" | "expense";

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  taxRate?: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  type: InvoiceType;
  status: InvoiceStatus;
  customerId?: string;
  customerName?: string;
  vendorId?: string;
  vendorName?: string;
  issueDate: string;
  dueDate: string;
  paidDate?: string;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  notes?: string;
  lineItems: InvoiceLineItem[];
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  category: string;
  description: string;
  amount: number;
  currency: string;
  date: string;
  referenceId?: string;
  referenceType?: string;
  accountId: string;
  accountName: string;
  status: TransactionStatus;
  tags?: string[];
  notes?: string;
  createdAt: string;
}

export interface LedgerEntry {
  id: string;
  date: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  debit: number;
  credit: number;
  balance: number;
  currency: string;
  referenceId?: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  title: string;
  category: string;
  amount: number;
  currency: string;
  date: string;
  status: ExpenseStatus;
  submittedBy: string;
  approvedBy?: string;
  receiptUrl?: string;
  notes?: string;
  createdAt: string;
}

export interface LedgerAccount {
  id: string;
  code: string;
  name: string;
  type: AccountType;
  balance: number;
  currency: string;
  description?: string;
  parentId?: string;
  isActive: boolean;
  createdAt: string;
}

export interface FinancialSummary {
  totalRevenue: number;
  totalExpenses: number;
  netIncome: number;
  grossProfit: number;
  operatingExpenses: number;
  ebitda: number;
  cashFlow: number;
  currency: string;
  period: string;
}
