"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  Users, 
  UserPlus, 
  UserCheck, 
  CalendarDays,
  Briefcase,
  DollarSign
} from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { hrService } from "@/services/hr.service"
import { Employee } from "@/types/hr"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { StatusBadge } from "@/components/shared/status-badge"

import { useEmployees } from "@/hooks/api/useHR"

export default function HRPage() {
  const { data: employees = [], isLoading } = useEmployees({ limit: 5 })

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
        <div className="absolute -inset-x-4 -top-4 -z-10 h-32 w-full bg-gradient-to-r from-primary/10 via-accent/5 to-transparent blur-3xl opacity-50 dark:opacity-20" />
        <PageHeader 
          title="Human Resources" 
          description="Manage employees, attendance, and payroll."
        />
        <div className="flex gap-2">
          <Button className="shadow-gold hover:shadow-gold/50 transition-shadow bg-gradient-to-r from-primary to-primary/80" asChild>
            <Link href="/hr/employees/new">
              <UserPlus className="mr-2 h-4 w-4" /> Add Employee
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Employees"
          value="248"
          icon={Users}
          trend={2.4}
          trendLabel="vs last month"
          className="bg-primary/5 border-primary/20"
        />
        <StatCard
          title="Active Onboarding"
          value="12"
          icon={UserPlus}
        />
        <StatCard
          title="On Leave Today"
          value="8"
          icon={CalendarDays}
          className="bg-warning/5 border-warning/20 text-warning"
        />
        <StatCard
          title="Open Positions"
          value="14"
          icon={Briefcase}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/50 shadow-sm overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between bg-muted/20 border-b pb-4">
            <div>
              <CardTitle>Recent Hires</CardTitle>
              <CardDescription>Latest additions to the team</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="h-8 shadow-sm" asChild>
              <Link href="/hr/employees">View Directory</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            {isLoading ? (
              <div className="p-6 space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex gap-4 items-center border-b pb-4 last:border-0 last:pb-0 animate-pulse">
                    <div className="h-10 w-10 rounded-full bg-muted"></div>
                    <div className="space-y-2 flex-1">
                      <div className="h-4 w-1/4 bg-muted rounded"></div>
                      <div className="h-3 w-1/3 bg-muted rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y">
                {employees.map((employee) => (
                  <div key={employee.id} className="flex items-center justify-between p-4 hover:bg-muted/10 transition-colors group">
                    <div className="flex items-center gap-4">
                      <Avatar className="border-2 border-background ring-2 ring-transparent group-hover:ring-primary/20 transition-all">
                        <AvatarImage src={employee.avatar} alt={`${employee.firstName} ${employee.lastName}`} />
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">{employee.firstName[0]}{employee.lastName[0]}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold leading-none group-hover:text-primary transition-colors">
                          {employee.firstName} {employee.lastName}
                        </p>
                        <p className="text-xs text-muted-foreground font-medium">{employee.designation}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-sm text-muted-foreground font-medium hidden sm:block bg-muted/50 px-2 py-1 rounded-md">{employee.department}</p>
                      <StatusBadge status={employee.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 border-border/50 shadow-sm overflow-hidden flex flex-col bg-card/50 backdrop-blur-sm">
          <CardHeader className="bg-muted/20 border-b pb-4">
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 p-4">
            <Button variant="outline" className="justify-start w-full h-11 bg-background hover:bg-primary/5 hover:text-primary transition-all group" asChild>
              <Link href="/hr/attendance">
                <UserCheck className="mr-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">Review Attendance</span>
              </Link>
            </Button>
            <Button variant="outline" className="justify-start w-full h-11 bg-background hover:bg-primary/5 hover:text-primary transition-all group" asChild>
              <Link href="/hr/leave">
                <CalendarDays className="mr-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">Leave Requests</span>
              </Link>
            </Button>
            <Button variant="outline" className="justify-start w-full h-11 bg-background hover:bg-primary/5 hover:text-primary transition-all group" asChild>
              <Link href="/hr/payroll">
                <DollarSign className="mr-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">Run Payroll</span>
              </Link>
            </Button>
            <Button variant="outline" className="justify-start w-full h-11 bg-background hover:bg-primary/5 hover:text-primary transition-all group" asChild>
              <Link href="/hr/org-chart">
                <Users className="mr-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">Organization Chart</span>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
