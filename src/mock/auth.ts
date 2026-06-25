import type { User, Tenant, Role, Permission } from "@/types/auth";

export const MOCK_PERMISSIONS: Permission[] = [
  { id: "p1", resource: "finance", action: "read" },
  { id: "p2", resource: "finance", action: "write" },
  { id: "p3", resource: "hr", action: "read" },
  { id: "p4", resource: "hr", action: "write" },
  { id: "p5", resource: "inventory", action: "read" },
  { id: "p6", resource: "inventory", action: "write" },
  { id: "p7", resource: "projects", action: "read" },
  { id: "p8", resource: "projects", action: "write" },
  { id: "p9", resource: "ai", action: "read" },
  { id: "p10", resource: "settings", action: "read" },
  { id: "p11", resource: "settings", action: "write" },
  { id: "p12", resource: "audit", action: "read" },
  { id: "p13", resource: "reports", action: "read" },
  { id: "p14", resource: "users", action: "write" },
];

export const MOCK_ROLES: Role[] = [
  {
    id: "role_admin",
    name: "Administrator",
    description: "Full system access",
    permissions: MOCK_PERMISSIONS,
  },
  {
    id: "role_finance",
    name: "Finance Manager",
    description: "Finance module access",
    permissions: MOCK_PERMISSIONS.filter((p) =>
      ["finance", "reports", "ai"].includes(p.resource)
    ),
  },
  {
    id: "role_hr",
    name: "HR Manager",
    description: "HR module access",
    permissions: MOCK_PERMISSIONS.filter((p) =>
      ["hr", "reports"].includes(p.resource)
    ),
  },
  {
    id: "role_viewer",
    name: "Viewer",
    description: "Read-only access",
    permissions: MOCK_PERMISSIONS.filter((p) => p.action === "read"),
  },
];

export const MOCK_TENANTS: Tenant[] = [
  {
    id: "tenant_001",
    name: "Amdox Technologies",
    slug: "amdox",
    plan: "enterprise",
    logo: "/logos/amdox.svg",
    primaryColor: "#2563EB",
    isActive: true,
    createdAt: "2022-01-01T00:00:00Z",
  },
  {
    id: "tenant_002",
    name: "Nexus Corp",
    slug: "nexus",
    plan: "pro",
    isActive: true,
    createdAt: "2023-03-15T00:00:00Z",
  },
  {
    id: "tenant_003",
    name: "Vertex Solutions",
    slug: "vertex",
    plan: "starter",
    isActive: true,
    createdAt: "2024-06-01T00:00:00Z",
  },
];

export const MOCK_USERS: User[] = [
  {
    id: "user_001",
    email: "admin@amdox.com",
    firstName: "Aryan",
    lastName: "Mehta",
    fullName: "Aryan Mehta",
    avatar: "",
    role: MOCK_ROLES[0],
    tenantId: "tenant_001",
    tenantName: "Amdox Technologies",
    department: "IT",
    jobTitle: "System Administrator",
    phone: "+1 (555) 000-0001",
    isActive: true,
    isMfaEnabled: true,
    lastLoginAt: "2026-05-12T14:23:00Z",
    createdAt: "2022-01-01T00:00:00Z",
  },
  {
    id: "user_002",
    email: "finance@amdox.com",
    firstName: "Priya",
    lastName: "Sharma",
    fullName: "Priya Sharma",
    avatar: "",
    role: MOCK_ROLES[1],
    tenantId: "tenant_001",
    tenantName: "Amdox Technologies",
    department: "Finance",
    jobTitle: "Finance Manager",
    isActive: true,
    isMfaEnabled: false,
    lastLoginAt: "2026-05-12T09:15:00Z",
    createdAt: "2022-06-01T00:00:00Z",
  },
  {
    id: "user_003",
    email: "hr@amdox.com",
    firstName: "Rahul",
    lastName: "Verma",
    fullName: "Rahul Verma",
    avatar: "",
    role: MOCK_ROLES[2],
    tenantId: "tenant_001",
    tenantName: "Amdox Technologies",
    department: "HR",
    jobTitle: "HR Manager",
    isActive: true,
    isMfaEnabled: true,
    lastLoginAt: "2026-05-11T16:40:00Z",
    createdAt: "2023-01-15T00:00:00Z",
  },
  {
    id: "user_004",
    email: "manager@amdox.com",
    firstName: "Sarah",
    lastName: "Connor",
    fullName: "Sarah Connor",
    avatar: "",
    role: MOCK_ROLES[1],
    tenantId: "tenant_001",
    tenantName: "Amdox Technologies",
    department: "Operations",
    jobTitle: "Operations Manager",
    isActive: true,
    isMfaEnabled: false,
    lastLoginAt: "2026-05-13T09:00:00Z",
    createdAt: "2024-02-10T00:00:00Z",
  },
];

export const DEFAULT_CREDENTIALS = {
  email: "admin@amdox.com",
  password: "password123",
};
