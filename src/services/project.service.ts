import { sleep } from "@/lib/utils";
import {
  MOCK_PROJECTS,
  MOCK_TASKS,
  MOCK_MILESTONES,
  MOCK_PROJECT_STATS,
} from "@/mock/projects";

export const projectService = {
  async getProjects() {
    await sleep(450);
    return MOCK_PROJECTS;
  },

  async getProject(id: string) {
    await sleep(300);
    const p = MOCK_PROJECTS.find((p) => p.id === id);
    if (!p) throw new Error("Project not found");
    return p;
  },

  async getTasks(projectId?: string) {
    await sleep(400);
    if (projectId) return MOCK_TASKS.filter((t) => t.projectId === projectId);
    return MOCK_TASKS;
  },

  async getMilestones(projectId?: string) {
    await sleep(350);
    if (projectId) return MOCK_MILESTONES.filter((m) => m.projectId === projectId);
    return MOCK_MILESTONES;
  },

  async getStats() {
    await sleep(300);
    return MOCK_PROJECT_STATS;
  },
};
