import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"

export function useProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Only redirect if we're not already on an auth page
      if (!pathname.startsWith("/login") && !pathname.startsWith("/forgot-password")) {
        router.push(`/login?returnUrl=${encodeURIComponent(pathname)}`)
      }
    }
  }, [isAuthenticated, isLoading, router, pathname])

  return { isAuthenticated, isLoading }
}
