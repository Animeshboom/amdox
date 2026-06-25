"use client"

import { useEffect, useState } from "react"
import { 
  BarChart3, 
  CreditCard, 
  DollarSign, 
  Package, 
  TrendingUp,
  Users,
  AlertTriangle,
  Activity,
  ArrowRight
} from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { ChartCard } from "@/components/shared/chart-card"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { dashboardService } from "@/services/dashboard.service"
import { formatCurrency } from "@/lib/utils"

import { useDashboardData } from "@/hooks/api/useDashboard"

export default function DashboardPage() {
  const { data, isLoading } = useDashboardData()

  if (isLoading || !data) {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <PageHeader title="Dashboard overview" description="Loading your business overview..." />
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 rounded-xl bg-card border border-border/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-muted/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="h-4 w-24 bg-muted rounded-full animate-pulse" />
                  <div className="h-8 w-8 bg-muted rounded-full animate-pulse" />
                </div>
                <div className="h-8 w-32 bg-muted rounded-md animate-pulse mb-2" />
                <div className="h-3 w-40 bg-muted rounded-full animate-pulse" />
              </div>
            </div>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <div className="h-[400px] rounded-xl bg-card border border-border/50 relative overflow-hidden lg:col-span-4 p-6 flex flex-col gap-4">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-muted/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
            <div className="h-6 w-48 bg-muted rounded-md animate-pulse" />
            <div className="flex-1 w-full bg-muted/50 rounded-lg animate-pulse" />
          </div>
          <div className="h-[400px] rounded-xl bg-card border border-border/50 relative overflow-hidden lg:col-span-3 p-6 flex flex-col gap-4">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-muted/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
            <div className="h-6 w-40 bg-muted rounded-md animate-pulse" />
            <div className="space-y-4 flex-1 mt-4">
              {[1, 2, 3].map((j) => (
                <div key={j} className="h-20 w-full bg-muted/50 rounded-lg animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const { kpis, revenueData, expenseData, recentActivities, alerts } = data

  const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
        {/* Glow effect behind header */}
        <div className="absolute -inset-x-4 -top-4 -z-10 h-32 w-full bg-gradient-to-r from-primary/10 via-accent/5 to-transparent blur-3xl opacity-50 dark:opacity-20" />
        <PageHeader 
          title="Dashboard overview" 
          description="Welcome back. Here's what's happening with your business today."
        />
        <div className="flex gap-2">
          <Button variant="outline" className="shadow-sm hover:bg-primary/5 transition-colors">
            Download Report
          </Button>
          <Button className="shadow-gold hover:shadow-gold/50 transition-shadow bg-gradient-to-r from-primary to-primary/80">
            Generate Forecast
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(kpis.totalRevenue.value)}
          icon={DollarSign}
          trend={kpis.totalRevenue.trend}
          trendLabel="vs last month"
        />
        <StatCard
          title="Active Projects"
          value={kpis.activeProjects.value}
          icon={BriefcaseIcon}
          trend={kpis.activeProjects.trend}
          trendLabel="vs last month"
        />
        <StatCard
          title="Total Employees"
          value={kpis.totalEmployees.value}
          icon={Users}
          trend={kpis.totalEmployees.trend}
          trendLabel="vs last month"
        />
        <StatCard
          title="Inventory Items"
          value={kpis.inventoryItems.value}
          icon={Package}
          trend={kpis.inventoryItems.trend}
          trendLabel="vs last month"
        />
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
            <ChartCard 
              title="Revenue Overview" 
              className="lg:col-span-4"
              description="Monthly revenue and expenses over the last year"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `$${value/1000}k`}
                  />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:stroke-slate-800" />
                  <Tooltip 
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563EB" fillOpacity={1} fill="url(#colorRevenue)" />
                  <Area type="monotone" dataKey="expenses" stroke="#EF4444" fillOpacity={1} fill="url(#colorExpenses)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            <Card className="lg:col-span-3">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="space-y-1">
                  <CardTitle>AI Insights & Alerts</CardTitle>
                  <CardDescription>System generated predictions and warnings</CardDescription>
                </div>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                {alerts.map((alert: any, index: number) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-4 rounded-xl border border-border/50 bg-card/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:bg-card hover:border-primary/20 cursor-pointer"
                  >
                    <div className={`rounded-full p-2.5 shadow-sm ${
                      alert.severity === 'high' ? 'bg-destructive/10 text-destructive border border-destructive/20' : 
                      alert.severity === 'medium' ? 'bg-warning/10 text-warning border border-warning/20' : 
                      'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                    }`}>
                      {alert.severity === 'high' ? <AlertTriangle className="h-4 w-4" /> : 
                       alert.severity === 'medium' ? <AlertTriangle className="h-4 w-4" /> : 
                       <TrendingUp className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <p className="text-sm font-semibold leading-none">{alert.title}</p>
                      <p className="text-sm text-muted-foreground">{alert.description}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 rounded-full hover:bg-primary/10 hover:text-primary">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                ))}

                <div className="relative mt-6 overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-5 border border-primary/20 group hover:border-primary/40 transition-colors">
                  <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/10 blur-2xl group-hover:bg-primary/20 transition-colors" />
                  <div className="flex items-center gap-2 font-semibold mb-2 text-primary">
                    <BrainCircuitIcon className="h-5 w-5 animate-pulse" />
                    <span>AI Cash Flow Prediction</span>
                  </div>
                  <p className="text-sm text-muted-foreground relative z-10">
                    Based on current trends, you are projected to face a cash flow gap of $45,000 in the third week of next month.
                  </p>
                  <Button variant="link" className="h-auto p-0 mt-3 font-medium text-primary hover:text-primary/80 group-hover:translate-x-1 transition-transform">
                    View detailed forecast <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ChartCard title="Expense Breakdown" className="lg:col-span-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {expenseData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {expenseData.map((entry: any, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                    <span className="truncate">{entry.name}</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            <Card className="lg:col-span-2 flex flex-col">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest transactions and system events</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 overflow-auto">
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                  {recentActivities.map((activity: any, index: number) => (
                    <div 
                      key={activity.id} 
                      className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active animate-in slide-in-from-bottom-4 fade-in"
                      style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'both' }}
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/20 bg-card text-primary shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                        {activity.type === 'invoice' ? <FileTextIcon className="h-4 w-4" /> :
                         activity.type === 'payment' ? <CreditCard className="h-4 w-4" /> :
                         activity.type === 'system' ? <SettingsIcon className="h-4 w-4" /> :
                         <UserIcon className="h-4 w-4" />}
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border/50 shadow-sm bg-card/60 backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-primary/30 group-hover:bg-card">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{activity.title}</h4>
                          <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">{activity.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>
                        {activity.amount && (
                          <span className="font-medium text-sm text-success bg-success/10 px-2 py-0.5 rounded-md inline-flex items-center">
                            <TrendingUp className="mr-1 h-3 w-3" />
                            {formatCurrency(activity.amount)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="analytics" className="h-[400px] flex items-center justify-center border rounded-lg bg-muted/10 text-muted-foreground">
          Analytics dashboard coming soon.
        </TabsContent>
        <TabsContent value="reports" className="h-[400px] flex items-center justify-center border rounded-lg bg-muted/10 text-muted-foreground">
          Reports generation tool coming soon.
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Temporary icon components since some might not be imported at the top
function BriefcaseIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
}

function BrainCircuitIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M6 18a4 4 0 0 1-1.968-3.645"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4"/><path d="M17.997 5.125A3 3 0 0 1 17.599 6.5"/><path d="M20.523 10.896a4 4 0 0 0-.585-.396"/><path d="M18 18a4 4 0 0 0 1.968-3.645"/></svg>
}

function FileTextIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
}

function SettingsIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
}

function UserIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
}
