"use client"

import { useEffect, useState } from "react"
import { Download, Filter, Plus, FileSpreadsheet } from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { DataTable } from "@/components/shared/data-table"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TableLoadingState } from "@/components/shared/loading-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatCurrency } from "@/lib/utils"

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock data for expenses
    const mockExpenses = [
      { id: "EXP-001", date: "2023-10-12", category: "Software", description: "AWS Cloud Hosting", amount: 1450.00, status: "approved", submittedBy: "John Doe" },
      { id: "EXP-002", date: "2023-10-14", category: "Travel", description: "Client Visit - NYC", amount: 850.50, status: "pending", submittedBy: "Sarah Smith" },
      { id: "EXP-003", date: "2023-10-15", category: "Equipment", description: "New Developer Laptops", amount: 4200.00, status: "approved", submittedBy: "Alex Johnson" },
      { id: "EXP-004", date: "2023-10-18", category: "Marketing", description: "Q4 Ad Campaign", amount: 2500.00, status: "rejected", submittedBy: "Emily Chen" },
    ]
    
    setTimeout(() => {
      setExpenses(mockExpenses)
      setIsLoading(false)
    }, 800)
  }, [])

  const columns = [
    {
      accessorKey: "id",
      header: "Expense ID",
      cell: ({ row }: any) => <span className="font-medium text-primary">{row.original.id}</span>,
    },
    {
      accessorKey: "date",
      header: "Date",
    },
    {
      accessorKey: "category",
      header: "Category",
    },
    {
      accessorKey: "description",
      header: "Description",
    },
    {
      accessorKey: "submittedBy",
      header: "Submitted By",
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ row }: any) => <span className="font-medium">{formatCurrency(row.original.amount)}</span>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => <StatusBadge status={row.original.status} />,
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <Button variant="ghost" size="sm">Review</Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <PageHeader 
          title="Expenses" 
          description="Track and manage company expenses and reimbursements."
          breadcrumbs={[
            { label: "Finance", href: "/finance" },
            { label: "Expenses" }
          ]}
        />
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
          <Button variant="outline">
            <FileSpreadsheet className="mr-2 h-4 w-4" /> Export CSV
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Submit Expense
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
              data={expenses} 
              searchKey="description"
              searchPlaceholder="Search expenses..."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
