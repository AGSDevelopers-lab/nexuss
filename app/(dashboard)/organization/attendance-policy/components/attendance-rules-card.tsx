import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { attendancePolicy } from "../constants/attendance-policy";

export function AttendanceRulesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance Rules</CardTitle>

        <CardDescription>
          Configure attendance timing thresholds and automatic actions.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="gracePeriod">
              Grace Period (Minutes)
            </Label>

            <Input
              id="gracePeriod"
              type="number"
              min={0}
              defaultValue={attendancePolicy.gracePeriod}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lateMarkAfter">
              Late Mark After (Minutes)
            </Label>

            <Input
              id="lateMarkAfter"
              type="number"
              min={0}
              defaultValue={attendancePolicy.lateMarkAfter}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="earlyExitThreshold">
              Early Exit Threshold (Minutes)
            </Label>

            <Input
              id="earlyExitThreshold"
              type="number"
              min={0}
              defaultValue={attendancePolicy.earlyExitThreshold}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="autoCheckoutHours">
              Auto Check-out (Hours)
            </Label>

            <Input
              id="autoCheckoutHours"
              type="number"
              min={1}
              defaultValue={attendancePolicy.autoCheckoutHours}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}