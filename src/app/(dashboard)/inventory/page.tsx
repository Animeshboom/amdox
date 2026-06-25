"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  Package, 
  ShoppingCart, 
  Truck, 
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpToLine,
  Search
} from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { inventoryService } from "@/services/inventory.service"
import { Product } from "@/types/inventory"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatCurrency } from "@/lib/utils"

import { useInventoryItems } from "@/hooks/api/useInventory"

export default function InventoryPage() {
  const { data: products = [], isLoading } = useInventoryItems({ 
    limit: 5,
    search: "low" 
  })

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
        <div className="absolute -inset-x-4 -top-4 -z-10 h-32 w-full bg-gradient-to-r from-primary/10 via-accent/5 to-transparent blur-3xl opacity-50 dark:opacity-20" />
        <PageHeader 
          title="Supply Chain & Inventory" 
          description="Manage products, stock levels, and warehouses."
        />
        <div className="flex gap-2">
          <Button variant="outline" className="shadow-sm hover:bg-primary/5 transition-colors" asChild>
            <Link href="/inventory/purchase-orders/new">
              Create PO
            </Link>
          </Button>
          <Button className="shadow-gold hover:shadow-gold/50 transition-shadow bg-gradient-to-r from-primary to-primary/80" asChild>
            <Link href="/inventory/products/new">
              <Package className="mr-2 h-4 w-4" /> Add Product
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total SKUs"
          value="1,482"
          icon={Package}
          trend={5.2}
          trendLabel="vs last month"
          className="bg-primary/5 border-primary/20"
        />
        <StatCard
          title="Low Stock Alerts"
          value="24"
          icon={AlertTriangle}
          className="bg-warning/10 border-warning/20 text-warning"
        />
        <StatCard
          title="Pending Deliveries"
          value="18"
          icon={Truck}
        />
        <StatCard
          title="Inventory Value"
          value={formatCurrency(458000)}
          icon={ShoppingCart}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/50 shadow-sm overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between bg-muted/20 border-b pb-4">
            <div>
              <CardTitle>Low Stock Alerts</CardTitle>
              <CardDescription>Items needing immediate reorder</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="h-8 shadow-sm" asChild>
              <Link href="/inventory/products">View All Products</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            {isLoading ? (
              <div className="p-6 space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex justify-between items-center border-b pb-4 last:border-0 last:pb-0 animate-pulse">
                    <div className="space-y-2 flex-1">
                      <div className="h-4 w-1/4 bg-muted rounded"></div>
                      <div className="h-3 w-1/5 bg-muted rounded"></div>
                    </div>
                    <div className="h-8 w-20 bg-muted rounded-md"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y">
                {products.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 hover:bg-muted/10 transition-colors">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold leading-none">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-semibold text-warning">{product.stockQuantity} / {product.reorderPoint}</p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">Current / Min</p>
                      </div>
                      <Button size="sm" variant="outline" className="shadow-sm hover:bg-warning/10 hover:text-warning hover:border-warning/50 transition-colors">
                        Reorder
                      </Button>
                    </div>
                  </div>
                ))}
                {products.length === 0 && (
                  <div className="py-12 text-center text-sm text-muted-foreground flex flex-col items-center">
                    <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mb-3">
                      <Package className="h-6 w-6 text-success" />
                    </div>
                    No low stock alerts. Inventory levels are perfectly healthy.
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 border-border/50 shadow-sm overflow-hidden flex flex-col bg-card/50 backdrop-blur-sm">
          <CardHeader className="bg-muted/20 border-b pb-4">
            <CardTitle>Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 p-4">
            <Button variant="outline" className="justify-start w-full h-11 bg-background hover:bg-primary/5 hover:text-primary transition-all group" asChild>
              <Link href="/inventory/warehouses">
                <Truck className="mr-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">Warehouses</span>
              </Link>
            </Button>
            <Button variant="outline" className="justify-start w-full h-11 bg-background hover:bg-primary/5 hover:text-primary transition-all group" asChild>
              <Link href="/inventory/vendors">
                <ShoppingCart className="mr-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">Vendors & Suppliers</span>
              </Link>
            </Button>
            <Button variant="outline" className="justify-start w-full h-11 bg-background hover:bg-primary/5 hover:text-primary transition-all group" asChild>
              <Link href="/inventory/purchase-orders">
                <ArrowDownToLine className="mr-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">Purchase Orders</span>
              </Link>
            </Button>
            <Button variant="outline" className="justify-start w-full h-11 bg-background hover:bg-primary/5 hover:text-primary transition-all group" asChild>
              <Link href="/inventory/products/search">
                <Search className="mr-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">Stock Lookup</span>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
