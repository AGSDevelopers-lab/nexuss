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

import { businessHours } from "../constants/business-hours";

export function BreakPolicyCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Break Policy</CardTitle>

        <CardDescription>
          Configure employee break durations and flexibility.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="lunchBreak">
              Lunch Break (Minutes)
            </Label>

            <Input
              id="lunchBreak"
              type="number"
              min={0}
              defaultValue={businessHours.lunchBreak}
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-1">
              <Label htmlFor="flexibleBreak">
                Flexible Break
              </Label>

              <p className="text-sm text-muted-foreground">
                Allow employees to choose when to take breaks.
              </p>
            </div>

            <Switch
              id="flexibleBreak"
              defaultChecked={businessHours.flexibleBreak}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}