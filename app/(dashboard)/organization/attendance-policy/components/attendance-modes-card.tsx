import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import { attendancePolicy } from "../constants/attendance-policy";

export function AttendanceModesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Attendance Modes
        </CardTitle>

        <CardDescription>
          Choose how employees are allowed to mark attendance.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label htmlFor="biometricMandatory">
              Biometric Mandatory
            </Label>

            <p className="text-sm text-muted-foreground">
              Require all employees to use biometric verification
              when marking attendance.
            </p>
          </div>

          <Switch
            id="biometricMandatory"
            defaultChecked={
              attendancePolicy.biometricMandatory
            }
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label htmlFor="mobileAttendance">
              Mobile Attendance
            </Label>

            <p className="text-sm text-muted-foreground">
              Allow employees to check in from the mobile application.
            </p>
          </div>

          <Switch
            id="mobileAttendance"
            defaultChecked={
              attendancePolicy.mobileAttendance
            }
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label htmlFor="webAttendance">
              Web Attendance
            </Label>

            <p className="text-sm text-muted-foreground">
              Allow employees to mark attendance through the web portal.
            </p>
          </div>

          <Switch
            id="webAttendance"
            defaultChecked={
              attendancePolicy.webAttendance
            }
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label htmlFor="manualAttendance">
              Manual Attendance
            </Label>

            <p className="text-sm text-muted-foreground">
              Allow HR and administrators to manually record attendance.
            </p>
          </div>

          <Switch
            id="manualAttendance"
            defaultChecked={
              attendancePolicy.manualAttendance
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}