"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export type StatusType = 
  | "success" 
  | "warning" 
  | "error" 
  | "info" 
  | "default"

interface StatusBadgeProps {
  status: StatusType | string
  label?: string
  className?: string
}

import React from "react"

export const StatusBadge = React.memo(function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const normalizedStatus = status.toLowerCase()
  
  let variant: "default" | "secondary" | "destructive" | "outline" = "default"
  let colorClass = ""
  let dotColor = ""

  // Map arbitrary strings to known status types
  if (["completed", "active", "paid", "delivered", "success", "approved"].includes(normalizedStatus)) {
    variant = "secondary"
    colorClass = "bg-success/15 text-success hover:bg-success/25 border-success/20 font-medium"
    dotColor = "bg-success"
  } else if (["pending", "processing", "warning", "low_stock", "on_hold", "in_progress"].includes(normalizedStatus)) {
    variant = "secondary"
    colorClass = "bg-warning/15 text-warning-foreground hover:bg-warning/25 border-warning/20 font-medium"
    dotColor = "bg-warning"
  } else if (["failed", "cancelled", "error", "out_of_stock", "rejected"].includes(normalizedStatus)) {
    variant = "secondary"
    colorClass = "bg-destructive/15 text-destructive hover:bg-destructive/25 border-destructive/20 font-medium"
    dotColor = "bg-destructive"
  } else if (["info", "draft", "new"].includes(normalizedStatus)) {
    variant = "secondary"
    colorClass = "bg-blue-500/15 text-blue-700 dark:text-blue-400 hover:bg-blue-500/25 border-blue-500/20 font-medium"
    dotColor = "bg-blue-500 dark:bg-blue-400"
  } else {
    variant = "outline"
    colorClass = "bg-muted/50 font-medium"
    dotColor = "bg-muted-foreground"
  }

  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1).replace(/_/g, " ")

  return (
    <Badge variant={variant} className={cn("px-2.5 py-0.5 border shadow-sm gap-1.5 transition-colors", colorClass, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", dotColor)} aria-hidden="true" />
      {displayLabel}
    </Badge>
  )
})
