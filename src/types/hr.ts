// ─── HR & Payroll Types ──────────────────────────────────────

export type EmploymentType = "full_time" | "part_time" | "contract" | "intern";
export type EmployeeStatus = "active" | "inactive" | "on_leave" | "terminated";
export type LeaveStatus = "pending" | "approved" | "rejected" | "cancelled";
export type LeaveType = "annual" | "sick" | "maternity" | "paternity" | "unpaid" | "personal";
export type AttendanceStatus = "present" | "absent" | "late" | "half_day" | "on_leave" | "holiday";
export type PayrollStatus = "draft" | "processed" | "approved" | "paid";

export interface Department {
  id: string;
  name: string;
  code: string;
  managerId?: string;
  managerName?: string;
  parentId?: string;
  employeeCount: number;
  budget?: number;
  location?: string;
  createdAt: string;
}

export interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string;
  avatar?: string;
  departmentId: string;
  departmentName: string;
  jobTitle: string;
  managerId?: string;
  managerName?: string;
  employmentType: EmploymentType;
  status: EmployeeStatus;
  salary: number;
  currency: string;
  startDate: string;
  endDate?: string;
  location: string;
  skills?: string[];
  bio?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    country: string;
    zip: string;
  };
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  createdAt: string;
}

export interface Attendance {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: AttendanceStatus;
  workHours?: number;
  overtime?: number;
  notes?: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  departmentName: string;
  type: LeaveType;
  status: LeaveStatus;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
  createdAt: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  departmentName: string;
  period: string;
  basicSalary: number;
  allowances: number;
  bonuses: number;
  deductions: number;
  tax: number;
  netSalary: number;
  currency: string;
  status: PayrollStatus;
  paymentDate?: string;
  createdAt: string;
}

export interface Payslip {
  id: string;
  employeeId: string;
  employeeName: string;
  employeePosition: string;
  period: string;
  basicSalary: number;
  allowances: PayslipAllowance[];
  deductions: PayslipDeduction[];
  grossSalary: number;
  totalDeductions: number;
  netSalary: number;
  currency: string;
  paymentDate: string;
  bankAccount?: string;
}

export interface PayslipAllowance {
  name: string;
  amount: number;
}

export interface PayslipDeduction {
  name: string;
  amount: number;
}

export interface OrgNode {
  id: string;
  name: string;
  title: string;
  avatar?: string;
  departmentId: string;
  parentId?: string;
  children?: OrgNode[];
}
