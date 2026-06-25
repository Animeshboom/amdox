import { useQuery } from "@tanstack/react-query";
import { hrService } from "@/services/hr.service";

export const hrKeys = {
  all: ["hr"] as const,
  employees: (params: any) => [...hrKeys.all, "employees", params] as const,
  attendance: (params: any) => [...hrKeys.all, "attendance", params] as const,
  payroll: (params: any) => [...hrKeys.all, "payroll", params] as const,
};

export function useEmployees(params: { limit?: number; page?: number } = {}) {
  return useQuery({
    queryKey: hrKeys.employees(params),
    queryFn: () => hrService.getEmployees(params),
  });
}

export function useAttendance(params: { limit?: number; page?: number; date?: string } = {}) {
  return useQuery({
    queryKey: hrKeys.attendance(params),
    queryFn: () => hrService.getAttendance(params),
  });
}

export function usePayroll(params: { limit?: number; page?: number; period?: string } = {}) {
  return useQuery({
    queryKey: hrKeys.payroll(params),
    queryFn: () => hrService.getPayroll(params),
  });
}
