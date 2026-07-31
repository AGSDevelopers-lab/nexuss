export interface LeaveType {
  id: string;
  name: string;
  annualQuota: number;
  enabled: boolean;
}

export interface LeavePolicy {
  leaveTypes: LeaveType[];

  carryForward: boolean;
  maxCarryForward: number;

  leaveEncashment: boolean;
  sandwichLeave: boolean;
  negativeBalance: boolean;
  halfDayLeave: boolean;

  approvalLevels: number;
  probationLeave: boolean;
}