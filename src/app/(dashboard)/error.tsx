"use client"

import { useEffect } from "react"
import { ErrorState } from "@/components/shared/error-state"

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
      <ErrorState 
        title="Page Error" 
        message={error.message || "An unexpected error occurred while rendering this page."}
        onRetry={reset}
      />
    </div>
  )
}
