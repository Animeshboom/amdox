import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import type { User, Tenant } from "@/types/auth";
import { authService } from "@/services/auth.service";

interface AuthState {
  user: User | null;
  tenant: Tenant | null;
  accessToken: string | null;
  refreshToken: string | null;
  token: string | null;
  permissions: string[] | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  isMfaRequired: boolean;
  tempToken: string | null;
}

interface AuthActions {
  login: (email: string, password: string, tenantId?: string) => Promise<any>;
  verifyMfa: (code: string) => Promise<void>;
  logout: () => Promise<void>;
  setTenant: (tenantId: string) => Promise<void>;
  selectTenant: (tenantId: string) => Promise<void>;
  setUser: (user: User) => void;
  setAuth: (user: User | null, token: string | null) => void;
  clearError: () => void;
  initialize: () => Promise<void>;
  checkSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    immer((set, get) => ({
      user: null,
      tenant: null,
      accessToken: null,
      refreshToken: null,
      token: null,
      permissions: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      isMfaRequired: false,
      tempToken: null,

      initialize: async () => {
        if (!authService.isAuthenticated()) {
          set((s) => {
            s.isAuthenticated = false;
            s.isLoading = false;
          });
          return;
        }
        try {
          set((s) => { s.isLoading = true; });
          const user = await authService.getMe();
          set((s) => {
            s.user = user;
            s.isAuthenticated = true;
            s.isLoading = false;
            s.accessToken = typeof window !== "undefined" ? localStorage.getItem("amdox_access_token") : null;
            s.token = s.accessToken;
            s.refreshToken = typeof window !== "undefined" ? localStorage.getItem("amdox_refresh_token") : null;
            s.permissions = user.permissions.flatMap((p) => p.actions.map((a) => `${a}:${p.module}`));
            
            s.tenant = {
              id: user.tenantId,
              name: user.tenantName,
              slug: user.tenantName.toLowerCase().replace(/\s+/g, "-"),
              logo: "",
              plan: "enterprise",
              industry: "General",
              country: "US",
              currency: "USD",
              timezone: "UTC",
              isActive: true,
              userCount: 1,
              createdAt: new Date().toISOString(),
            };
          });
        } catch (err) {
          set((s) => {
            s.isLoading = false;
            s.isAuthenticated = false;
          });
        }
      },

      checkSession: async () => {
        await get().initialize();
      },

      login: async (email, password, tenantId) => {
        set((s) => { s.isLoading = true; s.error = null; });
        try {
          const result = await authService.login({ email, password, tenantId });
          
          if ("mfaRequired" in result && result.mfaRequired) {
            set((s) => {
              s.isMfaRequired = true;
              s.tempToken = result.tempToken || null;
              s.isLoading = false;
            });
            return { mfaRequired: true, tempToken: result.tempToken };
          }

          const loginRes = result as any;
          set((s) => {
            s.user = loginRes.user;
            s.isAuthenticated = true;
            s.isLoading = false;
            s.error = null;
            s.accessToken = loginRes.accessToken;
            s.token = loginRes.accessToken;
            s.refreshToken = loginRes.refreshToken;
            s.permissions = loginRes.user.permissions.flatMap((p: any) => p.actions.map((a: any) => `${a}:${p.module}`));
            s.isMfaRequired = false;
            s.tempToken = null;
            
            s.tenant = {
              id: loginRes.user.tenantId,
              name: loginRes.user.tenantName,
              slug: loginRes.user.tenantName.toLowerCase().replace(/\s+/g, "-"),
              logo: "",
              plan: "enterprise",
              industry: "General",
              country: "US",
              currency: "USD",
              timezone: "UTC",
              isActive: true,
              userCount: 1,
              createdAt: new Date().toISOString(),
            };
          });
          return { success: true };
        } catch (err) {
          set((s) => {
            s.isLoading = false;
            s.error = err instanceof Error ? err.message : "Login failed";
          });
          throw err;
        }
      },

      verifyMfa: async (code) => {
        const tempToken = get().tempToken;
        if (!tempToken) throw new Error("No active MFA verification session found");

        set((s) => { s.isLoading = true; s.error = null; });
        try {
          const result = await authService.verifyMfa({ code, tempToken });
          set((s) => {
            s.user = result.user;
            s.isAuthenticated = true;
            s.isLoading = false;
            s.error = null;
            s.accessToken = result.accessToken;
            s.token = result.accessToken;
            s.refreshToken = result.refreshToken;
            s.permissions = result.user.permissions.flatMap((p) => p.actions.map((a) => `${a}:${p.module}`));
            s.isMfaRequired = false;
            s.tempToken = null;

            s.tenant = {
              id: result.user.tenantId,
              name: result.user.tenantName,
              slug: result.user.tenantName.toLowerCase().replace(/\s+/g, "-"),
              logo: "",
              plan: "enterprise",
              industry: "General",
              country: "US",
              currency: "USD",
              timezone: "UTC",
              isActive: true,
              userCount: 1,
              createdAt: new Date().toISOString(),
            };
          });
        } catch (err) {
          set((s) => {
            s.isLoading = false;
            s.error = err instanceof Error ? err.message : "MFA verification failed";
          });
          throw err;
        }
      },

      logout: async () => {
        await authService.logout();
        set((s) => {
          s.user = null;
          s.tenant = null;
          s.accessToken = null;
          s.refreshToken = null;
          s.token = null;
          s.permissions = null;
          s.isAuthenticated = false;
          s.isMfaRequired = false;
          s.tempToken = null;
          s.error = null;
        });
      },

      setTenant: async (tenantId) => {
        if (typeof window !== "undefined") {
          localStorage.setItem("amdox_tenant_id", tenantId);
        }
        await get().initialize();
      },

      selectTenant: async (tenantId) => {
        await get().setTenant(tenantId);
      },

      setUser: (user) => set((s) => { s.user = user; }),

      setAuth: (user, token) => set((s) => {
        s.user = user;
        s.token = token;
        s.accessToken = token;
        s.isAuthenticated = !!user && !!token;
      }),

      clearError: () => set((s) => { s.error = null; }),
    })),
    {
      name: "amdox_auth",
      partialize: (s) => ({
        user: s.user,
        tenant: s.tenant,
        accessToken: s.accessToken,
        refreshToken: s.refreshToken,
        token: s.token,
        permissions: s.permissions,
        isAuthenticated: s.isAuthenticated,
      }),
    }
  )
);
