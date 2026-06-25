"use client"

import { PageHeader } from "@/components/shared/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { FileBarChart2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Reports" 
        description="Generate, schedule, and view system reports across all modules."
      />

      <Card>
        <CardContent className="p-12">
          <EmptyState 
            title="Reports Engine Initializing" 
            description="The comprehensive reporting module is currently being built out. Check back soon for cross-module analytics, custom report builders, and scheduled exports."
            icon={FileBarChart2}
            actionLabel="View Dashboard Analytics"
            onAction={() => window.location.href = "/dashboard"}
          />
        </CardContent>
      </Card>
    </div>
  )
}
