import { sleep } from "@/lib/utils";
import {
  MOCK_PRODUCTS,
  MOCK_WAREHOUSES,
  MOCK_VENDORS,
  MOCK_PURCHASE_ORDERS,
  MOCK_STOCK_ALERTS,
  MOCK_INVENTORY_STATS,
} from "@/mock/inventory";

export const inventoryService = {
  async getProducts() {
    await sleep(450);
    return MOCK_PRODUCTS;
  },

  async getProduct(id: string) {
    await sleep(300);
    const p = MOCK_PRODUCTS.find((p) => p.id === id);
    if (!p) throw new Error("Product not found");
    return p;
  },

  async getWarehouses() {
    await sleep(350);
    return MOCK_WAREHOUSES;
  },

  async getVendors() {
    await sleep(400);
    return MOCK_VENDORS;
  },

  async getPurchaseOrders() {
    await sleep(450);
    return MOCK_PURCHASE_ORDERS;
  },

  async getStockAlerts() {
    await sleep(300);
    return MOCK_STOCK_ALERTS;
  },

  async getStats() {
    await sleep(300);
    return MOCK_INVENTORY_STATS;
  },
};
