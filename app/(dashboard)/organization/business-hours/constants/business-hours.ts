import type { BusinessHours } from "../types/business-hours";

export const businessHours: BusinessHours = {
  workingDays: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ],

  startTime: "09:30",
  endTime: "18:30",

  gracePeriod: 15,

  minimumWorkingHours: 8,

  halfDayThreshold: 4,

  maximumOvertime: 2,

  lunchBreak: 60,

  flexibleBreak: true,
};