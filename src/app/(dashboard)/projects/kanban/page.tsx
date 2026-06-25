"use client"

import { useState } from "react"
import { Search, Plus, MoreHorizontal, Clock, GripHorizontal } from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// Mock kanban data
const initialColumns = [
  {
    id: "todo",
    title: "To Do",
    tasks: [
      { id: "t1", title: "Design System Updates", tag: "Design", priority: "Medium", assignee: "sarah" },
      { id: "t2", title: "Client Onboarding Flow", tag: "Frontend", priority: "High", assignee: "john" },
      { id: "t3", title: "API Rate Limiting", tag: "Backend", priority: "Low", assignee: "alex" },
    ]
  },
  {
    id: "in-progress",
    title: "In Progress",
    tasks: [
      { id: "t4", title: "Dashboard Analytics", tag: "Frontend", priority: "High", assignee: "john" },
      { id: "t5", title: "Payment Gateway Integration", tag: "Backend", priority: "High", assignee: "alex" },
    ]
  },
  {
    id: "review",
    title: "Review",
    tasks: [
      { id: "t6", title: "Q3 Marketing Materials", tag: "Marketing", priority: "Medium", assignee: "sarah" },
    ]
  },
  {
    id: "done",
    title: "Done",
    tasks: [
      { id: "t7", title: "User Authentication", tag: "Fullstack", priority: "High", assignee: "john" },
      { id: "t8", title: "Database Migration", tag: "DevOps", priority: "High", assignee: "alex" },
    ]
  }
]

export default function KanbanBoardPage() {
  const [columns] = useState(initialColumns)

  const getPriorityColor = (priority: string) => {
    switch(priority.toLowerCase()) {
      case 'high': return 'bg-error/10 text-error'
      case 'medium': return 'bg-warning/10 text-warning'
      case 'low': return 'bg-success/10 text-success'
      default: return 'bg-primary/10 text-primary'
    }
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <PageHeader 
          title="Kanban Board" 
          description="Visual project management board."
          breadcrumbs={[
            { label: "Projects", href: "/projects" },
            { label: "Kanban" }
          ]}
        />
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search tasks..."
              className="pl-8 bg-background"
            />
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> New Task
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max h-full items-start">
          {columns.map((column) => (
            <div key={column.id} className="w-[320px] flex-shrink-0 flex flex-col gap-3">
              <div className="flex items-center justify-between font-medium">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm">{column.title}</h3>
                  <Badge variant="secondary" className="px-1.5 min-w-[24px] justify-center">{column.tasks.length}</Badge>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-col gap-3 rounded-xl bg-muted/30 p-2 min-h-[150px]">
                {column.tasks.map((task) => (
                  <div key={task.id} className="group bg-card rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className="text-[10px] font-normal px-2 py-0 h-5">
                        {task.tag}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-5 w-5 opacity-0 group-hover:opacity-100">
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    
                    <p className="text-sm font-medium mb-3 leading-snug">{task.title}</p>
                    
                    <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/50">
                      <div className="flex items-center gap-1.5">
                        <GripHorizontal className="h-3.5 w-3.5 text-muted-foreground opacity-50" />
                        <span className={cn("text-[10px] font-medium px-1.5 rounded-sm", getPriorityColor(task.priority))}>
                          {task.priority}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={`https://i.pravatar.cc/150?u=${task.assignee}`} />
                          <AvatarFallback>{task.assignee[0].toUpperCase()}</AvatarFallback>
                        </Avatar>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
