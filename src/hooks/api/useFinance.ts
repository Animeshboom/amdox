import { useQuery } from "@tanstack/react-query";
import { financeService } from "@/services/finance.service";

export const financeKeys = {
  all: ["finance"] as const,
  invoices: (params: any) => [...financeKeys.all, "invoices", params] as const,
  transactions: (params: any) => [...financeKeys.all, "transactions", params] as const,
};

export function useInvoices(params: { limit?: number; page?: number } = {}) {
  return useQuery({
    queryKey: financeKeys.invoices(params),
    queryFn: () => financeService.getInvoices(params),
  });
}

export function useTransactions(params: { limit?: number; page?: number } = {}) {
  return useQuery({
    queryKey: financeKeys.transactions(params),
    queryFn: () => financeService.getTransactions(params),
  });
}
