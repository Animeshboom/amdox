"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  ArrowDownRight, 
  ArrowUpRight, 
  CreditCard, 
  DollarSign, 
  FileText, 
  PieChart, 
  TrendingUp,
  Wallet
} from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { financeService } from "@/services/finance.service"
import { formatCurrency } from "@/lib/utils"

import { useInvoices, useTransactions } from "@/hooks/api/useFinance"

export default function FinancePage() {
  const { data: invoices = [], isLoading: isInvLoading } = useInvoices({ limit: 5 })
  const { data: transactions = [], isLoading: isTransLoading } = useTransactions({ limit: 5 })
  
  const isLoading = isInvLoading || isTransLoading

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
        <div className="absolute -inset-x-4 -top-4 -z-10 h-32 w-full bg-gradient-to-r from-primary/10 via-accent/5 to-transparent blur-3xl opacity-50 dark:opacity-20" />
        <PageHeader 
          title="Finance Hub" 
          description="Manage your accounts, invoices, and general ledger."
        />
        <div className="flex gap-2">
          <Button variant="outline" className="shadow-sm hover:bg-primary/5 transition-colors" asChild>
            <Link href="/finance/transactions/new">Record Transaction</Link>
          </Button>
          <Button className="shadow-gold hover:shadow-gold/50 transition-shadow bg-gradient-to-r from-primary to-primary/80" asChild>
            <Link href="/finance/invoices/new">Create Invoice</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Cash Flow"
          value={formatCurrency(1245000)}
          icon={Wallet}
          trend={12.5}
          trendLabel="vs last month"
          className="bg-primary/5 border-primary/20"
        />
        <StatCard
          title="Accounts Receivable"
          value={formatCurrency(342000)}
          icon={ArrowDownRight}
          trend={4.2}
          trendLabel="vs last month"
        />
        <StatCard
          title="Accounts Payable"
          value={formatCurrency(128500)}
          icon={ArrowUpRight}
          trend={-2.1}
          trendLabel="vs last month"
        />
        <StatCard
          title="Net Profit Margin"
          value="24.8%"
          icon={TrendingUp}
          trend={1.4}
          trendLabel="vs last month"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/finance/invoices" className="lg:col-span-1 block group">
          <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:bg-card hover:border-primary/30">
            <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="p-4 bg-primary/10 rounded-full group-hover:scale-110 transition-transform duration-300">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">Invoices</h3>
                <p className="text-sm text-muted-foreground mt-1">Manage client billing</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        
        <Link href="/finance/transactions" className="lg:col-span-1 block group">
          <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:bg-card hover:border-primary/30">
            <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="p-4 bg-primary/10 rounded-full group-hover:scale-110 transition-transform duration-300">
                <CreditCard className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">Transactions</h3>
                <p className="text-sm text-muted-foreground mt-1">View banking activity</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/finance/general-ledger" className="lg:col-span-1 block group">
          <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:bg-card hover:border-primary/30">
            <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="p-4 bg-primary/10 rounded-full group-hover:scale-110 transition-transform duration-300">
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">General Ledger</h3>
                <p className="text-sm text-muted-foreground mt-1">Core accounting records</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/finance/analytics" className="lg:col-span-1 block group">
          <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:bg-card hover:border-primary/30">
            <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="p-4 bg-primary/10 rounded-full group-hover:scale-110 transition-transform duration-300">
                <PieChart className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">Analytics</h3>
                <p className="text-sm text-muted-foreground mt-1">Financial reports</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border/50 shadow-sm overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between bg-muted/20 border-b pb-4">
            <div>
              <CardTitle>Recent Invoices</CardTitle>
              <CardDescription>Latest billing activity</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="h-8 shadow-sm" asChild>
              <Link href="/finance/invoices">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            {isLoading ? (
              <div className="p-6 space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex justify-between h-12 items-center border-b pb-4 animate-pulse">
                    <div className="w-1/3 h-4 bg-muted rounded"></div>
                    <div className="w-1/4 h-4 bg-muted rounded"></div>
                    <div className="w-1/6 h-6 bg-muted rounded-full"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 hover:bg-muted/10 transition-colors">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold leading-none">{invoice.invoiceNumber}</p>
                      <p className="text-xs text-muted-foreground">{invoice.clientName}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-sm font-semibold">{formatCurrency(invoice.totalAmount)}</div>
                      <StatusBadge status={invoice.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between bg-muted/20 border-b pb-4">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Latest bank movements</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="h-8 shadow-sm" asChild>
              <Link href="/finance/transactions">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            {isLoading ? (
              <div className="p-6 space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex justify-between h-12 items-center border-b pb-4 animate-pulse">
                    <div className="w-1/3 h-4 bg-muted rounded"></div>
                    <div className="w-1/4 h-4 bg-muted rounded"></div>
                    <div className="w-1/6 h-4 bg-muted rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-4 hover:bg-muted/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${tx.type === 'income' ? 'bg-success/15 text-success' : 'bg-destructive/15 text-destructive'}`}>
                        {tx.type === 'income' ? <ArrowDownRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold leading-none">{tx.description}</p>
                        <p className="text-xs text-muted-foreground">{new Date(tx.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className={`text-sm font-semibold ${tx.type === 'income' ? 'text-success' : ''}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
