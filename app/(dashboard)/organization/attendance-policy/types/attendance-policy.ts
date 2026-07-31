export interface AttendancePolicy {
  biometric: boolean;
  mobileAttendance: boolean;
  webAttendance: boolean;
  manualAttendance: boolean;

  gracePeriod: number;
  lateMarkAfter: number;
  earlyExitThreshold: number;
  autoCheckoutHours: number;

  geofencing: boolean;
  ipRestriction: boolean;
  faceRecognition: boolean;

  overtimeEnabled: boolean;
  overtimeAfterHours: number;
}