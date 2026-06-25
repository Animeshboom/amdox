"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  Kanban, 
  ListTodo, 
  Plus,
  Users
} from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { projectService } from "@/services/project.service"
import { Project } from "@/types/project"

import { useProjects } from "@/hooks/api/useProjects"

export default function ProjectsPage() {
  const { data: projects = [], isLoading } = useProjects({ limit: 4 })

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
        <div className="absolute -inset-x-4 -top-4 -z-10 h-32 w-full bg-gradient-to-r from-primary/10 via-accent/5 to-transparent blur-3xl opacity-50 dark:opacity-20" />
        <PageHeader 
          title="Project Management" 
          description="Track active projects, milestones, and team allocation."
        />
        <div className="flex gap-2">
          <Button variant="outline" className="shadow-sm hover:bg-primary/5 transition-colors" asChild>
            <Link href="/projects/kanban">
              <Kanban className="mr-2 h-4 w-4" /> Board View
            </Link>
          </Button>
          <Button className="shadow-gold hover:shadow-gold/50 transition-shadow bg-gradient-to-r from-primary to-primary/80" asChild>
            <Link href="/projects/new">
              <Plus className="mr-2 h-4 w-4" /> New Project
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Projects"
          value="12"
          icon={Briefcase}
          trend={2}
          trendLabel="vs last month"
          className="bg-primary/5 border-primary/20"
        />
        <StatCard
          title="Tasks Completed"
          value="148"
          icon={CheckCircle2}
          className="bg-success/5 border-success/20 text-success"
        />
        <StatCard
          title="Hours Logged"
          value="1,240"
          icon={Clock}
        />
        <StatCard
          title="Team Members"
          value="24"
          icon={Users}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/50 shadow-sm overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between bg-muted/20 border-b pb-4">
            <div>
              <CardTitle>Active Projects</CardTitle>
              <CardDescription>Currently ongoing initiatives</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="h-8 shadow-sm" asChild>
              <Link href="/projects/all">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            {isLoading ? (
              <div className="p-6 space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="space-y-3 animate-pulse border-b pb-6 last:border-0 last:pb-0">
                    <div className="flex justify-between">
                      <div className="h-5 w-1/3 bg-muted rounded"></div>
                      <div className="h-5 w-16 bg-muted rounded"></div>
                    </div>
                    <div className="h-4 w-2/3 bg-muted rounded"></div>
                    <div className="h-2 w-full bg-muted rounded-full"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y">
                {projects.map((project) => (
                  <div key={project.id} className="group p-6 hover:bg-muted/5 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Link href={`/projects/${project.id}`} className="font-semibold text-lg hover:underline hover:text-primary transition-colors">
                          {project.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{project.description}</p>
                      </div>
                      <StatusBadge status={project.status} />
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4 text-muted-foreground">
                        <span className="flex items-center gap-1.5 font-medium group-hover:text-primary/70 transition-colors">
                          <ListTodo className="h-4 w-4" /> 
                          {Math.floor(project.progress * 0.5)}/{100} Tasks
                        </span>
                        <span className="flex items-center gap-1.5 font-medium group-hover:text-primary/70 transition-colors hidden sm:flex">
                          <Clock className="h-4 w-4" /> 
                          Due {new Date(project.endDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <Avatar key={i} className="h-7 w-7 border-2 border-background ring-2 ring-transparent group-hover:ring-primary/20 transition-all">
                            <AvatarImage src={`https://i.pravatar.cc/150?u=${project.id}${i}`} />
                            <AvatarFallback>T</AvatarFallback>
                          </Avatar>
                        ))}
                        <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] font-medium ring-2 ring-transparent group-hover:ring-primary/20 transition-all">
                          +2
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 space-y-1.5">
                      <div className="flex justify-between text-xs font-medium text-muted-foreground">
                        <span>Progress</span>
                        <span className="text-primary">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-1.5 bg-primary/10" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 border-border/50 shadow-sm overflow-hidden flex flex-col bg-card/50 backdrop-blur-sm">
          <CardHeader className="bg-muted/20 border-b pb-4">
            <CardTitle>My Tasks</CardTitle>
            <CardDescription>Assigned to you</CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-3">
              {[
                { title: "Review Q3 Marketing Budget", project: "Marketing Campaign", due: "Today", priority: "high" },
                { title: "Update API Documentation", project: "Platform Migration", due: "Tomorrow", priority: "medium" },
                { title: "Client Onboarding Call", project: "Acme Corp Setup", due: "Tomorrow", priority: "high" },
                { title: "Design System Review", project: "Frontend Revamp", due: "Next Week", priority: "low" },
              ].map((task, i) => (
                <div key={i} className="flex items-start gap-3 rounded-lg border border-border/50 bg-background/50 p-3 hover:bg-card hover:border-primary/30 hover:shadow-sm transition-all group">
                  <div className="mt-0.5">
                    <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer transition-colors" />
                  </div>
                  <div className="space-y-1.5 w-full">
                    <p className="text-sm font-semibold leading-none group-hover:text-primary transition-colors">{task.title}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-[10px] sm:text-xs text-muted-foreground font-medium">{task.project}</p>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-medium uppercase tracking-wider ${
                          task.priority === 'high' ? 'bg-destructive/10 text-destructive' :
                          task.priority === 'medium' ? 'bg-warning/10 text-warning' :
                          'bg-primary/10 text-primary'
                        }`}>
                          {task.priority}
                        </span>
                        <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">{task.due}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full mt-4 h-10 shadow-sm hover:bg-primary/5 transition-colors" asChild>
                <Link href="/projects/tasks">View All Tasks</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
