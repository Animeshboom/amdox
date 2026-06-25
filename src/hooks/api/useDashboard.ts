import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";

export const dashboardKeys = {
  all: ["dashboard"] as const,
  kpis: () => [...dashboardKeys.all, "kpis"] as const,
  revenue: () => [...dashboardKeys.all, "revenue"] as const,
  activity: () => [...dashboardKeys.all, "activity"] as const,
  overview: () => [...dashboardKeys.all, "overview"] as const,
};

export function useDashboardData() {
  return useQuery({
    queryKey: dashboardKeys.overview(),
    queryFn: () => dashboardService.getDashboardData(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });
}

export function useDashboardKPIs() {
  return useQuery({
    queryKey: dashboardKeys.kpis(),
    queryFn: () => dashboardService.getKPIs(),
  });
}
