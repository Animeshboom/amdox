import { useQuery } from "@tanstack/react-query";
import { inventoryService } from "@/services/inventory.service";

export const inventoryKeys = {
  all: ["inventory"] as const,
  items: (params: any) => [...inventoryKeys.all, "items", params] as const,
  purchaseOrders: (params: any) => [...inventoryKeys.all, "purchaseOrders", params] as const,
  suppliers: (params: any) => [...inventoryKeys.all, "suppliers", params] as const,
};

export function useInventoryItems(params: { limit?: number; page?: number; category?: string } = {}) {
  return useQuery({
    queryKey: inventoryKeys.items(params),
    queryFn: () => inventoryService.getItems(params),
  });
}

export function usePurchaseOrders(params: { limit?: number; page?: number; status?: string } = {}) {
  return useQuery({
    queryKey: inventoryKeys.purchaseOrders(params),
    queryFn: () => inventoryService.getPurchaseOrders(params),
  });
}

export function useSuppliers(params: { limit?: number; page?: number } = {}) {
  return useQuery({
    queryKey: inventoryKeys.suppliers(params),
    queryFn: () => inventoryService.getSuppliers(params),
  });
}
