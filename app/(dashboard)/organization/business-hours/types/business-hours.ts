export interface BusinessHours {
  workingDays: string[];

  startTime: string;
  endTime: string;

  gracePeriod: number;

  minimumWorkingHours: number;

  halfDayThreshold: number;

  maximumOvertime: number;

  lunchBreak: number;

  flexibleBreak: boolean;
}