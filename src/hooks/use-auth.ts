import { useAuthStore } from "@/store/auth-store"

export function useAuth() {
  const user = useAuthStore((state) => state.user)
  const tenant = useAuthStore((state) => state.tenant)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const isLoading = useAuthStore((state) => state.isLoading)
  const token = useAuthStore((state) => state.token)
  const permissions = useAuthStore((state) => state.permissions)
  const isMfaRequired = useAuthStore((state) => state.isMfaRequired)
  const tempToken = useAuthStore((state) => state.tempToken)
  
  const login = useAuthStore((state) => state.login)
  const verifyMfa = useAuthStore((state) => state.verifyMfa)
  const logout = useAuthStore((state) => state.logout)
  const selectTenant = useAuthStore((state) => state.selectTenant)
  const setAuth = useAuthStore((state) => state.setAuth)
  const checkSession = useAuthStore((state) => state.checkSession)

  return {
    user,
    tenant,
    isAuthenticated,
    isLoading,
    token,
    permissions,
    isMfaRequired,
    tempToken,
    login,
    verifyMfa,
    logout,
    selectTenant,
    setAuth,
    checkSession
  }
}
