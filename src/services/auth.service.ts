import api from "./api";
import type { User, Tenant, Permission } from "@/types/auth";

export interface LoginPayload {
  email: string;
  password: string;
  tenantId?: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  activeTenant?: any;
  mfaRequired?: boolean;
  tempToken?: string;
}

export interface MfaPayload {
  code: string;
  tempToken: string;
}

function mapUser(backendUser: any, backendActiveTenant: any): User {
  const roleMap: Record<string, string> = {
    SuperAdmin: "super_admin",
    TenantAdmin: "tenant_admin",
    Manager: "manager",
    Employee: "employee",
    Viewer: "viewer",
  };

  const role = (roleMap[backendActiveTenant?.role] || "viewer") as any;

  const rawPermissions = backendActiveTenant?.permissions || [];
  const permissionsMap = new Map<string, Set<"read" | "write" | "delete" | "export">>();

  rawPermissions.forEach((p: string) => {
    const [action, module] = p.split(":");
    if (action && module) {
      if (!permissionsMap.has(module)) {
        permissionsMap.set(module, new Set());
      }
      const act = action as "read" | "write" | "delete" | "export";
      if (["read", "write", "delete", "export"].includes(act)) {
        permissionsMap.get(module)!.add(act);
      }
    }
  });

  const permissions: Permission[] = Array.from(permissionsMap.entries()).map(([module, actions]) => ({
    module,
    actions: Array.from(actions),
  }));

  return {
    id: backendUser.id,
    email: backendUser.email,
    name: `${backendUser.firstName || ""} ${backendUser.lastName || ""}`.trim() || backendUser.email,
    firstName: backendUser.firstName || "",
    lastName: backendUser.lastName || "",
    avatar: backendUser.avatar || "",
    role,
    tenantId: backendActiveTenant?.id || "",
    tenantName: backendActiveTenant?.name || "Global Tenant",
    permissions,
    isActive: backendUser.isActive ?? true,
    mfaEnabled: backendUser.isMfaEnabled ?? false,
    createdAt: backendUser.createdAt || new Date().toISOString(),
    preferences: {
      theme: "system",
      language: "en",
      timezone: "UTC",
      currency: "USD",
      notifications: {
        email: true,
        push: true,
        sms: false,
        digest: "realtime",
      },
    },
  };
}

export const authService = {
  async login(payload: LoginPayload): Promise<LoginResponse | { mfaRequired: boolean; tempToken: string }> {
    const res = await api.post("/auth/login", payload);
    const data = res.data.data;
    
    if (data.mfaRequired) {
      return {
        mfaRequired: true,
        tempToken: data.tempToken,
      };
    }

    const user = mapUser(data.user, data.activeTenant);

    if (typeof window !== "undefined") {
      localStorage.setItem("amdox_access_token", data.accessToken);
      localStorage.setItem("amdox_refresh_token", data.refreshToken);
      localStorage.setItem("amdox_user", JSON.stringify(user));
      if (data.activeTenant?.id) {
        localStorage.setItem("amdox_tenant_id", data.activeTenant.id);
      }
    }

    return {
      user,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      activeTenant: data.activeTenant,
    };
  },

  async verifyMfa(payload: MfaPayload): Promise<LoginResponse> {
    const res = await api.post("/auth/mfa/verify", payload);
    const data = res.data.data;

    const user = mapUser(data.user, data.activeTenant);

    if (typeof window !== "undefined") {
      localStorage.setItem("amdox_access_token", data.accessToken);
      localStorage.setItem("amdox_refresh_token", data.refreshToken);
      localStorage.setItem("amdox_user", JSON.stringify(user));
      if (data.activeTenant?.id) {
        localStorage.setItem("amdox_tenant_id", data.activeTenant.id);
      }
    }

    return {
      user,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      activeTenant: data.activeTenant,
    };
  },

  async logout(): Promise<void> {
    try {
      await api.post("/auth/logout");
    } catch (e) {
      console.warn("Logout request failed, clearing local storage anyway", e);
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("amdox_access_token");
        localStorage.removeItem("amdox_refresh_token");
        localStorage.removeItem("amdox_user");
        localStorage.removeItem("amdox_tenant_id");
      }
    }
  },

  async getMe(): Promise<User> {
    const res = await api.get("/auth/me");
    const data = res.data.data;
    const user = mapUser(data.user, data.activeTenant);
    if (typeof window !== "undefined") {
      localStorage.setItem("amdox_user", JSON.stringify(user));
    }
    return user;
  },

  async getTenants(): Promise<Tenant[]> {
    const res = await api.get("/auth/tenants");
    const data = res.data.data;
    
    return data.map((t: any) => ({
      id: t.id,
      name: t.name,
      slug: t.slug,
      logo: "",
      plan: "enterprise",
      industry: "General",
      country: "US",
      currency: "USD",
      timezone: "UTC",
      isActive: t.isActive ?? true,
      userCount: 1,
      createdAt: new Date().toISOString(),
    }));
  },

  isAuthenticated(): boolean {
    if (typeof window === "undefined") return false;
    return !!localStorage.getItem("amdox_access_token");
  },
};
