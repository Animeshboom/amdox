import { useQuery } from "@tanstack/react-query";
import { projectService } from "@/services/project.service";

export const projectKeys = {
  all: ["projects"] as const,
  list: (params: any) => [...projectKeys.all, "list", params] as const,
  tasks: (projectId: string) => [...projectKeys.all, "tasks", projectId] as const,
};

export function useProjects(params: { limit?: number; page?: number; status?: string } = {}) {
  return useQuery({
    queryKey: projectKeys.list(params),
    queryFn: () => projectService.getProjects(params),
  });
}

export function useProjectTasks(projectId: string) {
  return useQuery({
    queryKey: projectKeys.tasks(projectId),
    queryFn: () => projectService.getProjectTasks(projectId),
    enabled: !!projectId,
  });
}
