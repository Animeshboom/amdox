"use client"

import { useEffect, useState } from "react"
import { FileText, Plus, Download, Filter } from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { DataTable } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TableLoadingState } from "@/components/shared/loading-state"
import { financeService } from "@/services/finance.service"
import { Invoice } from "@/types/finance"
import { formatCurrency } from "@/lib/utils"

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await financeService.getInvoices()
        setInvoices(response)
      } catch (error) {
        console.error("Failed to fetch invoices", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchInvoices()
  }, [])

  const columns = [
    {
      accessorKey: "invoiceNumber",
      header: "Invoice ID",
      cell: ({ row }: any) => (
        <span className="font-medium text-primary">
          {row.original.invoiceNumber}
        </span>
      ),
    },
    {
      accessorKey: "clientName",
      header: "Client",
    },
    {
      accessorKey: "issueDate",
      header: "Issue Date",
      cell: ({ row }: any) => new Date(row.original.issueDate).toLocaleDateString(),
    },
    {
      accessorKey: "dueDate",
      header: "Due Date",
      cell: ({ row }: any) => new Date(row.original.dueDate).toLocaleDateString(),
    },
    {
      accessorKey: "totalAmount",
      header: "Amount",
      cell: ({ row }: any) => (
        <span className="font-medium">
          {formatCurrency(row.original.totalAmount)}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => <StatusBadge status={row.original.status} />,
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <Button variant="ghost" size="sm">
          View
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <PageHeader 
          title="Invoices" 
          description="Manage client billing and track payments."
          breadcrumbs={[
            { label: "Finance", href: "/finance" },
            { label: "Invoices" }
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
            <Plus className="mr-2 h-4 w-4" /> Create Invoice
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
              data={invoices} 
              searchKey="clientName"
              searchPlaceholder="Search clients..."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
