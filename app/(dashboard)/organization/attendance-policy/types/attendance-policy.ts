export interface AttendancePolicy {
  biometricMandatory: boolean;

  mobileAttendance: boolean;
  webAttendance: boolean;
  manualAttendance: boolean;

  gracePeriod: number;
  earlyExitGracePeriod: number;

  minimumWorkingHours: number;
  halfDayThreshold: number;

  autoMarkAbsent: boolean;
  autoMarkAbsentAfter: string;

  regularizationAllowed: boolean;
  regularizationWindowDays: number;

  geofencing: boolean;
  ipRestriction: boolean;
  faceRecognition: boolean;

  overtimeEnabled: boolean;
  overtimeAfterHours: number;
}