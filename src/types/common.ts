// ─── Shared / Common Types ────────────────────────────────────

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  pagination?: Pagination;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

export type SortDirection = "asc" | "desc";

export interface SortConfig {
  key: string;
  direction: SortDirection;
}

export interface FilterConfig {
  key: string;
  value: string | string[] | boolean | number;
}

// ─── Dashboard Types ──────────────────────────────────────────

export interface KPICard {
  id: string;
  title: string;
  value: number;
  change: number;
  trend: "up" | "down" | "neutral";
  icon: string;
  color: "blue" | "red" | "green" | "purple" | "orange" | "teal" | "indigo";
  format: "currency" | "number" | "percent";
  period: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface ActivityItem {
  id: string;
  type: string;
  title: string;
  description: string;
  user: string;
  timestamp: string;
  icon: string;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  isRead: boolean;
  timestamp: string;
  actionUrl?: string;
  actionLabel?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: string;
  ipAddress?: string;
  userAgent?: string;
  status: "success" | "failure";
  timestamp: string;
}

export interface SearchResult {
  id: string;
  type: "employee" | "invoice" | "product" | "project" | "page";
  title: string;
  subtitle?: string;
  url: string;
}
