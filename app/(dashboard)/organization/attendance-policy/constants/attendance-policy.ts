import type { AttendancePolicy } from "../types/attendance-policy";

export const attendancePolicy: AttendancePolicy = {
  biometric: true,
  mobileAttendance: true,
  webAttendance: true,
  manualAttendance: false,

  gracePeriod: 15,
  lateMarkAfter: 30,
  earlyExitThreshold: 30,
  autoCheckoutHours: 10,

  geofencing: true,
  ipRestriction: false,
  faceRecognition: false,

  overtimeEnabled: true,
  overtimeAfterHours: 8,
};