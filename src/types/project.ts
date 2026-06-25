// ─── Project Management Types ────────────────────────────────

export type ProjectStatus = "planning" | "in_progress" | "review" | "completed" | "on_hold" | "cancelled";
export type TaskStatus = "todo" | "in_progress" | "review" | "completed" | "blocked";
export type TaskPriority = "critical" | "high" | "medium" | "low";
export type MilestoneStatus = "pending" | "in_progress" | "completed" | "missed";

export interface Project {
  id: string;
  name: string;
  code: string;
  description?: string;
  status: ProjectStatus;
  priority: TaskPriority;
  startDate: string;
  endDate: string;
  progress: number;
  budget: number;
  spent: number;
  currency: string;
  managerId: string;
  managerName: string;
  teamSize: number;
  clientName?: string;
  tags?: string[];
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId?: string;
  assigneeName?: string;
  dueDate?: string;
  completedAt?: string;
  estimatedHours?: number;
  loggedHours?: number;
  tags?: string[];
  createdAt: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: MilestoneStatus;
  dueDate: string;
  completedAt?: string;
  progress: number;
  createdAt: string;
}

export interface KanbanColumn {
  id: TaskStatus;
  title: string;
  tasks: Task[];
  color: string;
  limit?: number;
}

export interface GanttItem {
  id: string;
  name: string;
  type: "project" | "milestone" | "task";
  start: string;
  end: string;
  progress: number;
  dependencies?: string[];
  assignee?: string;
  status: string;
}

export interface ProjectMember {
  id: string;
  name: string;
  avatar?: string;
  role: string;
  department: string;
  allocation: number;
  projects: string[];
  availability: number;
  skills: string[];
}
