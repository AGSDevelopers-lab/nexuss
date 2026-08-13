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

export function OvertimeSettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Overtime Settings
        </CardTitle>

        <CardDescription>
          Configure overtime eligibility and calculation thresholds.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label htmlFor="overtimeEnabled">
              Enable Overtime
            </Label>

            <p className="text-sm text-muted-foreground">
              Allow employees to earn overtime after completing their
              regular working hours.
            </p>
          </div>

          <Switch
            id="overtimeEnabled"
            defaultChecked={
              attendancePolicy.overtimeEnabled
            }
          />
        </div>

        <div className="max-w-md space-y-2">
          <Label htmlFor="overtimeAfterHours">
            Overtime Starts After (Hours)
          </Label>

          <Input
            id="overtimeAfterHours"
            type="number"
            min={1}
            step="0.5"
            defaultValue={
              attendancePolicy.overtimeAfterHours
            }
          />

          <p className="text-xs text-muted-foreground">
            Overtime begins after 9 completed working hours.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}