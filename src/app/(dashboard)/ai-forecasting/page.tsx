"use client"

import { useState } from "react"
import { 
  BrainCircuit, 
  TrendingUp, 
  TrendingDown,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Download
} from "lucide-react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  LineChart,
  ComposedChart
} from "recharts"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { ChartCard } from "@/components/shared/chart-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatCurrency } from "@/lib/utils"

// Mock data for AI forecasting
const cashFlowForecast = [
  { month: "Jan", actual: 125000, forecast: 120000, lower: 115000, upper: 135000 },
  { month: "Feb", actual: 132000, forecast: 128000, lower: 122000, upper: 142000 },
  { month: "Mar", actual: 141000, forecast: 145000, lower: 138000, upper: 152000 },
  { month: "Apr", actual: 138000, forecast: 152000, lower: 140000, upper: 165000 },
  { month: "May", actual: 155000, forecast: 158000, lower: 148000, upper: 172000 },
  { month: "Jun", actual: null, forecast: 165000, lower: 152000, upper: 180000 },
  { month: "Jul", actual: null, forecast: 172000, lower: 158000, upper: 188000 },
  { month: "Aug", actual: null, forecast: 168000, lower: 152000, upper: 185000 },
  { month: "Sep", actual: null, forecast: 180000, lower: 162000, upper: 200000 },
  { month: "Oct", actual: null, forecast: 195000, lower: 175000, upper: 215000 },
  { month: "Nov", actual: null, forecast: 210000, lower: 188000, upper: 235000 },
  { month: "Dec", actual: null, forecast: 235000, lower: 210000, upper: 260000 },
]

export default function AIForecastingPage() {
  const [modelConfidence, setModelConfidence] = useState(92)

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
        <div className="absolute -inset-x-4 -top-4 -z-10 h-32 w-full bg-gradient-to-r from-primary/10 via-accent/5 to-transparent blur-3xl opacity-50 dark:opacity-20" />
        <PageHeader 
          title="AI Forecasting" 
          description="Predictive analytics and insights powered by Amdox AI."
        />
        <div className="flex gap-2">
          <Button variant="outline" className="shadow-sm hover:bg-primary/5 transition-colors">
            <Download className="mr-2 h-4 w-4" /> Export Data
          </Button>
          <Button className="shadow-gold hover:shadow-gold/50 transition-shadow bg-gradient-to-r from-primary to-primary/80">
            <BrainCircuit className="mr-2 h-4 w-4" /> Run Custom Simulation
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Projected Q4 Revenue"
          value={formatCurrency(845000)}
          icon={TrendingUp}
          trend={14.2}
          trendLabel="vs Q3 (Predicted)"
          className="bg-primary/5 border-primary/20"
        />
        <StatCard
          title="Predicted Attrition Risk"
          value="4.2%"
          icon={AlertTriangle}
          trend={-1.1}
          trendLabel="improvement"
          className="bg-success/10 border-success/20 text-success"
        />
        <StatCard
          title="Inventory Optimization"
          value="$45.2k"
          icon={TrendingDown}
          description="Potential savings identified"
        />
        <StatCard
          title="Model Confidence"
          value={`${modelConfidence}%`}
          icon={BrainCircuit}
          description="Based on 24 months of historical data"
        />
      </div>

      <Tabs defaultValue="finance" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="finance" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">Financial Forecast</TabsTrigger>
          <TabsTrigger value="demand" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">Demand Prediction</TabsTrigger>
          <TabsTrigger value="hr" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">Workforce Planning</TabsTrigger>
        </TabsList>
        
        <TabsContent value="finance" className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ChartCard 
              title="Revenue Forecast (12 Months)" 
              className="lg:col-span-2 border-border/50 shadow-sm"
              description="Historical actuals vs. AI-predicted revenue with 95% confidence interval"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={cashFlowForecast} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:stroke-slate-800" />
                  <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `$${value/1000}k`}
                  />
                  <Tooltip 
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  />
                  {/* Confidence Interval Area */}
                  <Area 
                    type="monotone" 
                    dataKey="upper" 
                    stroke="none" 
                    fill="#3b82f6" 
                    fillOpacity={0.1} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="lower" 
                    stroke="none" 
                    fill="#ffffff" 
                    className="dark:fill-slate-950"
                    fillOpacity={1} 
                  />
                  
                  {/* Forecast Line */}
                  <Line 
                    type="monotone" 
                    dataKey="forecast" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    name="Predicted"
                  />
                  
                  {/* Actuals Line */}
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 2 }}
                    activeDot={{ r: 6 }}
                    name="Actual"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>

            <Card className="lg:col-span-1 border-border/50 shadow-sm overflow-hidden flex flex-col bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-4 bg-muted/20 border-b">
                <div className="space-y-1">
                  <CardTitle>AI Strategic Insights</CardTitle>
                  <CardDescription>Actionable recommendations</CardDescription>
                </div>
                <div className="h-10 w-10 rounded-full bg-warning/10 flex items-center justify-center">
                  <Lightbulb className="h-5 w-5 text-warning animate-pulse" />
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <div className="rounded-xl border border-border/50 bg-background/50 p-4 hover:shadow-md hover:-translate-y-1 hover:border-success/30 transition-all duration-300 group cursor-pointer">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-2 w-2 rounded-full bg-success"></div>
                    <h4 className="font-semibold text-sm group-hover:text-success transition-colors">Growth Opportunity</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 font-medium">
                    Historical patterns indicate a high likelihood of a 22% spike in demand for "Enterprise Tier" subscriptions in Q3.
                  </p>
                  <Button variant="outline" size="sm" className="w-full h-9 shadow-sm hover:bg-success/5 hover:text-success hover:border-success/50 transition-colors">
                    View Marketing Strategy
                  </Button>
                </div>

                <div className="rounded-xl border p-4 transition-all duration-300 bg-destructive/5 border-destructive/20 hover:shadow-md hover:-translate-y-1 hover:bg-destructive/10 group cursor-pointer">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-destructive animate-pulse"></div>
                    <h4 className="font-semibold text-sm text-destructive">Cash Flow Warning</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 font-medium">
                    Based on average invoice payment delays (currently 42 days), you may face a working capital shortfall in August.
                  </p>
                  <Button variant="outline" size="sm" className="w-full h-9 shadow-sm hover:bg-destructive hover:text-destructive-foreground transition-colors border-destructive/30 text-destructive">
                    Explore Financing Options
                  </Button>
                </div>

                <div className="rounded-xl border border-border/50 bg-background/50 p-4 hover:shadow-md hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 group cursor-pointer">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                    <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">Optimization</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 font-medium">
                    Consolidating your AWS infrastructure during off-peak hours could reduce cloud expenditure by 14.5% monthly.
                  </p>
                  <Button size="sm" className="w-full h-9 shadow-sm bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                    Apply Automation <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="demand" className="h-[400px] flex items-center justify-center border rounded-lg bg-muted/10 text-muted-foreground animate-in fade-in duration-500">
          <div className="flex flex-col items-center gap-4">
            <BrainCircuit className="h-10 w-10 text-muted-foreground animate-pulse" />
            <p>Demand prediction models running...</p>
          </div>
        </TabsContent>
        <TabsContent value="hr" className="h-[400px] flex items-center justify-center border rounded-lg bg-muted/10 text-muted-foreground animate-in fade-in duration-500">
          <div className="flex flex-col items-center gap-4">
            <BrainCircuit className="h-10 w-10 text-muted-foreground animate-pulse" />
            <p>Workforce planning algorithms analyzing turnover data...</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
