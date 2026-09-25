import type { AttendancePolicy } from "../types/attendance-policy";

export const attendancePolicy: AttendancePolicy = {
  /*
   * Attendance Modes
   */
  biometricMandatory: true,

  mobileAttendance: true,
  webAttendance: true,
  manualAttendance: false,

  /*
   * Attendance Rules
   */
  gracePeriod: 15,
  earlyExitGracePeriod: 10,

  minimumWorkingHours: 8,
  halfDayThreshold: 4,

  autoMarkAbsent: true,
  autoMarkAbsentAfter: "12:00",

  regularizationAllowed: true,
  regularizationWindowDays: 5,

  /*
   * Security
   */
  geofencing: true,
  ipRestriction: false,
  faceRecognition: false,

  /*
   * Overtime
   */
  overtimeEnabled: true,
  overtimeAfterHours: 9,
};