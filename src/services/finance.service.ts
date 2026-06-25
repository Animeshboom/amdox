import { sleep } from "@/lib/utils";
import {
  MOCK_INVOICES,
  MOCK_TRANSACTIONS,
  MOCK_LEDGER_ENTRIES,
  MOCK_EXPENSES,
  MOCK_AP_AR_SUMMARY,
} from "@/mock/finance";
import type { Invoice, Transaction, Expense } from "@/types/finance";

export const financeService = {
  async getInvoices() {
    await sleep(450);
    return MOCK_INVOICES;
  },

  async getInvoice(id: string) {
    await sleep(300);
    const inv = MOCK_INVOICES.find((i) => i.id === id);
    if (!inv) throw new Error("Invoice not found");
    return inv;
  },

  async createInvoice(data: Partial<Invoice>) {
    await sleep(600);
    return { ...data, id: `inv_${Date.now()}`, createdAt: new Date().toISOString() };
  },

  async getTransactions() {
    await sleep(400);
    return MOCK_TRANSACTIONS;
  },

  async getLedgerEntries() {
    await sleep(500);
    return MOCK_LEDGER_ENTRIES;
  },

  async getExpenses() {
    await sleep(400);
    return MOCK_EXPENSES;
  },

  async approveExpense(id: string) {
    await sleep(400);
    return MOCK_EXPENSES.find((e) => e.id === id);
  },

  async getAPARSummary() {
    await sleep(350);
    return MOCK_AP_AR_SUMMARY;
  },
};
