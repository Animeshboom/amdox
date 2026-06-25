// ─── Inventory & Supply Chain Types ─────────────────────────

export type ProductStatus = "active" | "low_stock" | "out_of_stock" | "discontinued";
export type PurchaseOrderStatus = "draft" | "pending" | "approved" | "received" | "cancelled";

export interface Product {
  id: string;
  sku: string;
  name: string;
  description?: string;
  category: string;
  subCategory?: string;
  unit: string;
  unitPrice: number;
  costPrice: number;
  currency: string;
  stock: number;
  minStock: number;
  maxStock: number;
  warehouseId?: string;
  warehouseName?: string;
  vendorId?: string;
  vendorName?: string;
  status: ProductStatus;
  reorderPoint: number;
  reorderQuantity: number;
  barcode?: string;
  tags?: string[];
  createdAt: string;
}

export interface Warehouse {
  id: string;
  name: string;
  code: string;
  location: string;
  capacity: number;
  usedCapacity: number;
  isActive: boolean;
  manager?: string;
  createdAt: string;
}

export interface Vendor {
  id: string;
  name: string;
  email: string;
  phone?: string;
  country: string;
  category: string;
  rating: number;
  isActive: boolean;
  paymentTerms: string;
  contactPerson?: string;
  createdAt: string;
}

export interface PurchaseOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
  receivedQty?: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  vendorId: string;
  vendorName: string;
  status: PurchaseOrderStatus;
  issueDate: string;
  expectedDate: string;
  receivedDate?: string;
  items: PurchaseOrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  currency: string;
  notes?: string;
  createdBy?: string;
  createdAt: string;
}

export type StockAlertSeverity = "low" | "medium" | "high" | "critical";
export type StockAlertType = "low_stock" | "out_of_stock" | "expiring";

export interface StockAlert {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  type: StockAlertType;
  currentStock: number;
  threshold: number;
  warehouseName: string;
  severity: StockAlertSeverity;
  createdAt: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: "in" | "out" | "transfer" | "adjustment";
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  reference?: string;
  warehouseId: string;
  warehouseName: string;
  createdBy: string;
  createdAt: string;
}
