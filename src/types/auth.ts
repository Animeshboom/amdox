// ─── User & Auth Types ───────────────────────────────────────

export type UserRole = "super_admin" | "tenant_admin" | "manager" | "employee" | "viewer";

export interface Permission {
  module: string;
  actions: ("read" | "write" | "delete" | "export")[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: UserRole;
  tenantId: string;
  tenantName: string;
  department?: string;
  jobTitle?: string;
  phone?: string;
  permissions: Permission[];
  lastLogin?: string;
  createdAt: string;
  isActive: boolean;
  mfaEnabled: boolean;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: "light" | "dark" | "system";
  language: string;
  timezone: string;
  currency: string;
  notifications: NotificationPreferences;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  sms: boolean;
  digest: "realtime" | "hourly" | "daily" | "weekly";
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  plan: "starter" | "professional" | "enterprise";
  industry: string;
  country: string;
  currency: string;
  timezone: string;
  isActive: boolean;
  userCount: number;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
  tenantId?: string;
  rememberMe?: boolean;
}

export interface MfaVerification {
  code: string;
  sessionToken: string;
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  tenant: Tenant | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isMfaRequired: boolean;
  sessionToken?: string;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: "Super Admin",
  tenant_admin: "Tenant Admin",
  manager: "Manager",
  employee: "Employee",
  viewer: "Viewer",
};

export const ROLE_COLORS: Record<UserRole, string> = {
  super_admin: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
  tenant_admin: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  manager: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  employee: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  viewer: "bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30",
};
