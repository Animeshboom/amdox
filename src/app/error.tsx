"use client"

import { useEffect } from "react"
import { ErrorState } from "@/components/shared/error-state"

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="en">
      <body>
        <div className="flex h-screen w-full items-center justify-center bg-background text-foreground">
          <ErrorState 
            title="Application Error" 
            message="A critical error occurred. Please try reloading the application."
            onRetry={reset}
          />
        </div>
      </body>
    </html>
  )
}
