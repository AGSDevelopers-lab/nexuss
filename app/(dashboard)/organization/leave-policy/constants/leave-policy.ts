import type { LeavePolicy } from "../types/leave-policy";

export const leavePolicy: LeavePolicy = {
  leaveTypes: [
    {
      id: "1",
      name: "Casual Leave",
      annualQuota: 12,
      enabled: true,
      quotaType: "annual",
    },
    {
      id: "2",
      name: "Sick Leave",
      annualQuota: 10,
      enabled: true,
      quotaType: "annual",
    },
    {
      id: "3",
      name: "Earned Leave",
      annualQuota: 18,
      enabled: true,
      quotaType: "annual",
    },
    {
      id: "4",
      name: "Maternity Leave",
      annualQuota: 180,
      enabled: true,
      quotaType: "annual",
    },
    {
      id: "5",
      name: "Paternity Leave",
      annualQuota: 15,
      enabled: true,
      quotaType: "annual",
    },
    {
      id: "6",
      name: "Comp-Off",
      annualQuota: 0,
      enabled: true,
      quotaType: "earned",
    },
  ],

  carryForward: true,
  maxCarryForward: 30,

  leaveEncashment: true,
  sandwichLeave: false,
  negativeBalance: false,
  halfDayLeave: true,

  approvalLevels: 2,
  probationLeave: false,
};