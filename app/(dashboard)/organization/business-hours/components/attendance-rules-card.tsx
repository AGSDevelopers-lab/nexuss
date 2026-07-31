import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { businessHours } from "../constants/business-hours";

export function AttendanceRulesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance Rules</CardTitle>

        <CardDescription>
          Configure attendance thresholds and overtime rules.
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
              defaultValue={businessHours.gracePeriod}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="minimumWorkingHours">
              Minimum Working Hours
            </Label>

            <Input
              id="minimumWorkingHours"
              type="number"
              min={1}
              defaultValue={businessHours.minimumWorkingHours}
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
              defaultValue={businessHours.halfDayThreshold}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="maximumOvertime">
              Maximum Overtime (Hours)
            </Label>

            <Input
              id="maximumOvertime"
              type="number"
              min={0}
              defaultValue={businessHours.maximumOvertime}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}