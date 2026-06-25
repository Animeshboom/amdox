"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import React from "react"

export const Breadcrumbs = React.memo(function Breadcrumbs() {
  const pathname = usePathname()
  
  if (pathname === "/dashboard" || pathname === "/") return null

  const segments = pathname.split("/").filter(Boolean)

  return (
    <nav aria-label="Breadcrumb" className="hidden sm:block">
      <ol className="flex items-center space-x-1.5 text-sm text-muted-foreground/80">
        <li>
          <Link href="/dashboard" className="flex items-center hover:text-primary transition-colors">
            <Home className="h-3.5 w-3.5" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {segments.map((segment, index) => {
          const isLast = index === segments.length - 1
          const href = `/${segments.slice(0, index + 1).join("/")}`
          
          // Format label (e.g., "general-ledger" -> "General Ledger")
          const label = segment
            .replace(/-/g, " ")
            .split(" ")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")

          // Don't show ID segments (assuming they are numbers or UUIDs)
          if (/^[0-9a-fA-F-]{8,}$|^\d+$/.test(segment)) {
            return (
              <li key={segment} className="flex items-center">
                <ChevronRight className="h-3.5 w-3.5 flex-shrink-0 opacity-50" />
                <span className="ml-1.5 font-medium text-foreground truncate max-w-[150px]" title={segment}>
                  Detail
                </span>
              </li>
            )
          }

          return (
            <li key={segment} className="flex items-center">
              <ChevronRight className="h-3.5 w-3.5 flex-shrink-0 opacity-50" />
              {isLast ? (
                <span className="ml-1.5 font-semibold text-foreground tracking-tight" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link
                  href={href}
                  className="ml-1.5 hover:text-primary transition-colors font-medium"
                >
                  {label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
})
