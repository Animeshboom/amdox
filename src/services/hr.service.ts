import { sleep } from "@/lib/utils";
import {
  MOCK_EMPLOYEES,
  MOCK_DEPARTMENTS,
  MOCK_ATTENDANCE,
  MOCK_LEAVE_REQUESTS,
  MOCK_PAYROLL,
  MOCK_HR_STATS,
} from "@/mock/hr";

export const hrService = {
  async getEmployees() {
    await sleep(450);
    return MOCK_EMPLOYEES;
  },

  async getEmployee(id: string) {
    await sleep(300);
    const emp = MOCK_EMPLOYEES.find((e) => e.id === id);
    if (!emp) throw new Error("Employee not found");
    return emp;
  },

  async getDepartments() {
    await sleep(350);
    return MOCK_DEPARTMENTS;
  },

  async getAttendance() {
    await sleep(400);
    return MOCK_ATTENDANCE;
  },

  async getLeaveRequests() {
    await sleep(400);
    return MOCK_LEAVE_REQUESTS;
  },

  async approveLeave(id: string) {
    await sleep(500);
    return MOCK_LEAVE_REQUESTS.find((l) => l.id === id);
  },

  async getPayroll() {
    await sleep(450);
    return MOCK_PAYROLL;
  },

  async getStats() {
    await sleep(300);
    return MOCK_HR_STATS;
  },
};
