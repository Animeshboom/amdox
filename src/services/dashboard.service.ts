import { sleep } from "@/lib/utils";
import {
  MOCK_KPIS,
  MOCK_REVENUE_DATA,
  MOCK_ACTIVITY,
  MOCK_NOTIFICATIONS,
  MOCK_AI_INSIGHTS,
  MOCK_DEPARTMENT_DISTRIBUTION,
} from "@/mock/dashboard";

export const dashboardService = {
  async getKPIs() {
    await sleep(400);
    return MOCK_KPIS;
  },

  async getRevenueData() {
    await sleep(500);
    return MOCK_REVENUE_DATA;
  },

  async getActivity() {
    await sleep(350);
    return MOCK_ACTIVITY;
  },

  async getNotifications() {
    await sleep(300);
    return MOCK_NOTIFICATIONS;
  },

  async getAIInsights() {
    await sleep(600);
    return MOCK_AI_INSIGHTS;
  },

  async getDepartmentDistribution() {
    await sleep(400);
    return MOCK_DEPARTMENT_DISTRIBUTION;
  },

  async getDashboardData() {
    await sleep(500);
    return {
      kpis: {
        totalRevenue: { value: 4820500, trend: 12.4 },
        activeProjects: { value: 34, trend: 8.0 },
        totalEmployees: { value: 482, trend: 5.1 },
        inventoryItems: { value: 1482, trend: 5.2 },
      },
      revenueData: MOCK_REVENUE_DATA,
      expenseData: MOCK_DEPARTMENT_DISTRIBUTION,
      recentActivities: MOCK_ACTIVITY,
      alerts: [
        { title: "Revenue forecast on track", description: "Q4 2026 revenue projected at $5.1M — 6% above target", severity: "low" },
        { title: "Expense anomaly detected", description: "IT infrastructure costs increased 22% — investigate cloud spend", severity: "high" },
        { title: "Hiring recommendation", description: "Engineering team needs 3 more developers for Q1 2027 roadmap", severity: "medium" },
      ],
    };
  },
};
