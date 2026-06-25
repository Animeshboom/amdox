"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { ArrowDownRight, ArrowUpRight, LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
  trend?: number
  trendLabel?: string
  className?: string
}

import React from "react"

export const StatCard = React.memo(function StatCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  trendLabel,
  className,
}: StatCardProps) {
  const isPositive = trend && trend > 0
  const isNegative = trend && trend < 0

  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 relative group bg-gradient-to-br from-card to-card/50 border-border/50 backdrop-blur-sm", 
      className
    )}>
      {/* Decorative gradient blur */}
      <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 blur transition-opacity duration-500 group-hover:opacity-100" />
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="rounded-full bg-primary/10 p-2.5 text-primary">
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{value}</div>
        
        {(description || trend !== undefined) && (
          <div className="mt-2 flex items-center text-xs">
            {trend !== undefined && (
              <div
                className={cn(
                  "mr-2 flex items-center font-medium",
                  isPositive && "text-success",
                  isNegative && "text-error"
                )}
              >
                {isPositive ? (
                  <ArrowUpRight className="mr-1 h-3 w-3" />
                ) : isNegative ? (
                  <ArrowDownRight className="mr-1 h-3 w-3" />
                ) : null}
                {Math.abs(trend)}%
              </div>
            )}
            <span className="text-muted-foreground">
              {trendLabel || description}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
})
