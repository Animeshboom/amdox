"use client"

import { useEffect, useState } from "react"
import { Download, Filter, Plus, DollarSign, CheckCircle2 } from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { DataTable } from "@/components/shared/data-table"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TableLoadingState } from "@/components/shared/loading-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatCurrency } from "@/lib/utils"

export default function PayrollPage() {
  const [payroll, setPayroll] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock data
    const mockData = [
      { id: "PR-23-10-01", employee: "Sarah Smith", department: "Design", baseSalary: 7500, deductions: 1200, bonuses: 500, netPay: 6800, status: "paid" },
      { id: "PR-23-10-02", employee: "John Doe", department: "Engineering", baseSalary: 8200, deductions: 1400, bonuses: 0, netPay: 6800, status: "paid" },
      { id: "PR-23-10-03", employee: "Alex Johnson", department: "Engineering", baseSalary: 9500, deductions: 1600, bonuses: 1000, netPay: 8900, status: "processing" },
      { id: "PR-23-10-04", employee: "Emily Chen", department: "Product", baseSalary: 8800, deductions: 1350, bonuses: 0, netPay: 7450, status: "processing" },
    ]
    
    setTimeout(() => {
      setPayroll(mockData)
      setIsLoading(false)
    }, 800)
  }, [])

  const columns = [
    {
      accessorKey: "employee",
      header: "Employee",
      cell: ({ row }: any) => (
        <div className="flex flex-col">
          <span className="font-medium leading-none">{row.original.employee}</span>
          <span className="text-xs text-muted-foreground mt-1">{row.original.department}</span>
        </div>
      ),
    },
    {
      accessorKey: "baseSalary",
      header: "Base Salary",
      cell: ({ row }: any) => formatCurrency(row.original.baseSalary),
    },
    {
      accessorKey: "bonuses",
      header: "Bonuses",
      cell: ({ row }: any) => <span className="text-success">+{formatCurrency(row.original.bonuses)}</span>,
    },
    {
      accessorKey: "deductions",
      header: "Deductions",
      cell: ({ row }: any) => <span className="text-error">-{formatCurrency(row.original.deductions)}</span>,
    },
    {
      accessorKey: "netPay",
      header: "Net Pay",
      cell: ({ row }: any) => <span className="font-bold">{formatCurrency(row.original.netPay)}</span>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => <StatusBadge status={row.original.status} />,
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <Button variant="ghost" size="sm">Payslip</Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <PageHeader 
          title="Payroll Management" 
          description="Manage employee salaries, bonuses, and tax deductions."
          breadcrumbs={[
            { label: "HR", href: "/hr" },
            { label: "Payroll" }
          ]}
        />
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button>
            <DollarSign className="mr-2 h-4 w-4" /> Run Payroll
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          {isLoading ? (
            <TableLoadingState />
          ) : (
            <DataTable 
              columns={columns} 
              data={payroll} 
              searchKey="employee"
              searchPlaceholder="Search employees..."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
