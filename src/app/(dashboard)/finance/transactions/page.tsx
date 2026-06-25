"use client"

import { useEffect, useState } from "react"
import { Download, Filter, Plus, ArrowDownRight, ArrowUpRight } from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { DataTable } from "@/components/shared/data-table"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TableLoadingState } from "@/components/shared/loading-state"
import { financeService } from "@/services/finance.service"
import { formatCurrency } from "@/lib/utils"
import { StatusBadge } from "@/components/shared/status-badge"

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await financeService.getTransactions()
        setTransactions(response)
      } catch (error) {
        console.error("Failed to fetch transactions", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTransactions()
  }, [])

  const columns = [
    {
      accessorKey: "date",
      header: "Date",
      cell: ({ row }: any) => new Date(row.original.date).toLocaleDateString(),
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }: any) => <span className="font-medium">{row.original.description}</span>,
    },
    {
      accessorKey: "category",
      header: "Category",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => <StatusBadge status={row.original.status} />,
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ row }: any) => {
        const isIncome = row.original.type === "income"
        return (
          <div className={`flex items-center font-medium ${isIncome ? 'text-success' : ''}`}>
            {isIncome ? '+' : '-'}{formatCurrency(row.original.amount)}
          </div>
        )
      },
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <Button variant="ghost" size="sm">
          Details
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <PageHeader 
          title="Transactions" 
          description="View and manage all financial transactions."
          breadcrumbs={[
            { label: "Finance", href: "/finance" },
            { label: "Transactions" }
          ]}
        />
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Record Transaction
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
              data={transactions} 
              searchKey="description"
              searchPlaceholder="Search transactions..."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
