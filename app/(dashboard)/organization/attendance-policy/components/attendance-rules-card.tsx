import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import { attendancePolicy } from "../constants/attendance-policy";

export function AttendanceRulesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Attendance Rules
        </CardTitle>

        <CardDescription>
          Configure attendance timing thresholds and automatic attendance actions.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="gracePeriod">
              Late Arrival Grace Period (Minutes)
            </Label>

            <Input
              id="gracePeriod"
              type="number"
              min={0}
              defaultValue={
                attendancePolicy.gracePeriod
              }
            />

            <p className="text-xs text-muted-foreground">
              Time allowed after the scheduled start before an employee
              is considered late.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="earlyExitGracePeriod">
              Early Exit Grace Period (Minutes)
            </Label>

            <Input
              id="earlyExitGracePeriod"
              type="number"
              min={0}
              defaultValue={
                attendancePolicy.earlyExitGracePeriod
              }
            />

            <p className="text-xs text-muted-foreground">
              Time allowed before the scheduled end time without marking
              an early departure.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="minimumWorkingHours">
              Minimum Working Hours / Day
            </Label>

            <Input
              id="minimumWorkingHours"
              type="number"
              min={1}
              step="0.5"
              defaultValue={
                attendancePolicy.minimumWorkingHours
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="halfDayThreshold">
              Half-Day Threshold (Hours)
            </Label>

            <Input
              id="halfDayThreshold"
              type="number"
              min={1}
              step="0.5"
              defaultValue={
                attendancePolicy.halfDayThreshold
              }
            />
          </div>
        </div>

        <div className="rounded-lg border p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <Label htmlFor="autoMarkAbsent">
                Auto Mark Absent
              </Label>

              <p className="text-sm text-muted-foreground">
                Automatically mark an employee absent if no attendance
                is recorded by the configured time.
              </p>
            </div>

            <Switch
              id="autoMarkAbsent"
              defaultChecked={
                attendancePolicy.autoMarkAbsent
              }
            />
          </div>

          <div className="mt-4 max-w-sm space-y-2">
            <Label htmlFor="autoMarkAbsentAfter">
              Auto Mark Absent After
            </Label>

            <Input
              id="autoMarkAbsentAfter"
              type="time"
              defaultValue={
                attendancePolicy.autoMarkAbsentAfter
              }
            />

            <p className="text-xs text-muted-foreground">
              Default: no check-in by 12:00 PM.
            </p>
          </div>
        </div>

        <div className="rounded-lg border p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <Label htmlFor="regularizationAllowed">
                Attendance Regularization
              </Label>

              <p className="text-sm text-muted-foreground">
                Allow employees to request corrections for missing or
                incorrect attendance records.
              </p>
            </div>

            <Switch
              id="regularizationAllowed"
              defaultChecked={
                attendancePolicy.regularizationAllowed
              }
            />
          </div>

          <div className="mt-4 max-w-sm space-y-2">
            <Label htmlFor="regularizationWindowDays">
              Regularization Window (Working Days)
            </Label>

            <Input
              id="regularizationWindowDays"
              type="number"
              min={1}
              defaultValue={
                attendancePolicy.regularizationWindowDays
              }
            />

            <p className="text-xs text-muted-foreground">
              Default: requests are allowed within 5 working days.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}