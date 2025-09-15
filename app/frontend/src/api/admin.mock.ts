export type TimesheetItem = {
  id: string;
  employee: string;
  week: string; // ISO week or date range
  project?: string;
  hours: number;
  submittedAt: string; // ISO
  status: "Pending" | "Approved" | "Rejected";
};

export type ExitItem = {
  id: string;
  employee: string;
  lastDay: string; // ISO date
  stage: "Manager" | "HR" | "IT" | "Finance";
};

export type HeadcountByDept = { dept: string; count: number };

export const DASHBOARD = {
  kpis: {
    pendingApprovals: 7,
    exitsInProgress: 3,
    avgApprovalTimeDays: 1.8,
    timesheetCompliancePct: 92,
  },
  trendCompliance: [88, 90, 89, 91, 92],
  headcountByDept: [
    { dept: "Engineering", count: 26 },
    { dept: "Operations", count: 14 },
    { dept: "Sales", count: 11 },
    { dept: "Finance", count: 6 },
    { dept: "HR", count: 4 },
  ] as HeadcountByDept[],
  pendingTimesheets: [
    { id: "ts1001", employee: "Ravi Kumar", week: "2025-08-25 → 2025-08-31", project: "Timesheets", hours: 40, submittedAt: "2025-09-01T10:03:00Z", status: "Pending" },
    { id: "ts1002", employee: "Sana Ali", week: "2025-08-25 → 2025-08-31", project: "OrgChart", hours: 38, submittedAt: "2025-09-01T11:15:00Z", status: "Pending" },
    { id: "ts1003", employee: "Leo Tan", week: "2025-08-25 → 2025-08-31", project: "API", hours: 42, submittedAt: "2025-09-01T12:44:00Z", status: "Pending" },
  ] as TimesheetItem[],
  exits: [
    { id: "ex2001", employee: "Priya Shah", lastDay: "2025-09-15", stage: "HR" },
    { id: "ex2002", employee: "Jonas Meyer", lastDay: "2025-09-20", stage: "IT" },
    { id: "ex2003", employee: "Glen Patel", lastDay: "2025-09-30", stage: "Manager" },
  ] as ExitItem[]
};
