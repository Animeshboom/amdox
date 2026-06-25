"use client"

import { useEffect, useState } from "react"
import { Download, Filter, Plus, FileText, ArrowRight } from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { DataTable } from "@/components/shared/data-table"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TableLoadingState } from "@/components/shared/loading-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatCurrency } from "@/lib/utils"

export default function PurchaseOrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock data
    const mockData = [
      { id: "PO-2023-089", date: "2023-10-10", vendor: "TechSupply Inc.", amount: 12500.00, status: "delivered", items: 45 },
      { id: "PO-2023-090", date: "2023-10-12", vendor: "Global Electronics", amount: 4800.50, status: "shipped", items: 12 },
      { id: "PO-2023-091", date: "2023-10-15", vendor: "Office Depot", amount: 850.00, status: "pending", items: 28 },
      { id: "PO-2023-092", date: "2023-10-18", vendor: "TechSupply Inc.", amount: 3200.00, status: "draft", items: 5 },
    ]
    
    setTimeout(() => {
      setOrders(mockData)
      setIsLoading(false)
    }, 800)
  }, [])

  const columns = [
    {
      accessorKey: "id",
      header: "PO Number",
      cell: ({ row }: any) => <span className="font-medium text-primary">{row.original.id}</span>,
    },
    {
      accessorKey: "date",
      header: "Date",
    },
    {
      accessorKey: "vendor",
      header: "Vendor",
    },
    {
      accessorKey: "items",
      header: "Items",
    },
    {
      accessorKey: "amount",
      header: "Total Amount",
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
        <Button variant="ghost" size="sm">
          Details <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <PageHeader 
          title="Purchase Orders" 
          description="Manage vendor orders and restock inventory."
          breadcrumbs={[
            { label: "Inventory", href: "/inventory" },
            { label: "Purchase Orders" }
          ]}
        />
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Create PO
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
              data={orders} 
              searchKey="vendor"
              searchPlaceholder="Search vendors..."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
