"use client"

import { useEffect, useState } from "react"
import { Download, Filter, Clock, CheckCircle } from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { DataTable } from "@/components/shared/data-table"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TableLoadingState } from "@/components/shared/loading-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock data
    const mockData = [
      { id: 1, employee: "Sarah Smith", role: "UI Designer", date: "Today", checkIn: "08:45 AM", checkOut: "-", status: "present", hours: "4h 15m" },
      { id: 2, employee: "John Doe", role: "Frontend Dev", date: "Today", checkIn: "09:15 AM", checkOut: "-", status: "late", hours: "3h 45m" },
      { id: 3, employee: "Alex Johnson", role: "Backend Dev", date: "Today", checkIn: "-", checkOut: "-", status: "absent", hours: "0h" },
      { id: 4, employee: "Emily Chen", role: "Product Manager", date: "Today", checkIn: "08:50 AM", checkOut: "-", status: "present", hours: "4h 10m" },
    ]
    
    setTimeout(() => {
      setAttendance(mockData)
      setIsLoading(false)
    }, 800)
  }, [])

  const columns = [
    {
      accessorKey: "employee",
      header: "Employee",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={`https://i.pravatar.cc/150?u=${row.original.id}`} />
            <AvatarFallback>{row.original.employee[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium leading-none">{row.original.employee}</span>
            <span className="text-xs text-muted-foreground mt-1">{row.original.role}</span>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "date",
      header: "Date",
    },
    {
      accessorKey: "checkIn",
      header: "Check In",
      cell: ({ row }: any) => <span className="font-mono text-sm">{row.original.checkIn}</span>,
    },
    {
      accessorKey: "checkOut",
      header: "Check Out",
      cell: ({ row }: any) => <span className="font-mono text-sm">{row.original.checkOut}</span>,
    },
    {
      accessorKey: "hours",
      header: "Logged Hours",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => <StatusBadge status={row.original.status} />,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <PageHeader 
          title="Attendance" 
          description="Monitor daily employee attendance and work hours."
          breadcrumbs={[
            { label: "HR", href: "/hr" },
            { label: "Attendance" }
          ]}
        />
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export Report
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Present Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold flex items-center">
              184 <span className="text-sm font-normal text-muted-foreground ml-2">/ 248</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Late Arrivals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">12</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">On Leave</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          {isLoading ? (
            <TableLoadingState />
          ) : (
            <DataTable 
              columns={columns} 
              data={attendance} 
              searchKey="employee"
              searchPlaceholder="Search employees..."
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
