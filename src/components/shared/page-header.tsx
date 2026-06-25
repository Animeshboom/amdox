"use client"

import { ReactNode } from "react"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

export interface Breadcrumb {
  label: string
  href?: string
}

interface PageHeaderProps {
  title: string
  description?: string
  breadcrumbs?: Breadcrumb[]
  actions?: ReactNode
}

import React from "react"

export const PageHeader = React.memo(function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
}: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="space-y-1.5">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-3 flex items-center text-sm text-muted-foreground">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1
              return (
                <div key={index} className="flex items-center">
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-primary transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isLast ? "text-foreground font-semibold" : ""}>
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && <ChevronRight className="mx-1 h-3.5 w-3.5 opacity-50" />}
                </div>
              )
            })}
          </nav>
        )}
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="text-base text-muted-foreground max-w-[800px] text-balance">{description}</p>
        )}
      </div>
      {actions && <div className="flex w-full items-center gap-2 md:w-auto overflow-x-auto pb-1 md:pb-0">{actions}</div>}
    </div>
  )
})
