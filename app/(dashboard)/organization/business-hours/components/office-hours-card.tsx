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

export function OfficeHoursCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Office Hours</CardTitle>

        <CardDescription>
          Configure the organization&apos;s standard working hours.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="startTime">
              Start Time
            </Label>

            <Input
              id="startTime"
              type="time"
              defaultValue={businessHours.startTime}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="endTime">
              End Time
            </Label>

            <Input
              id="endTime"
              type="time"
              defaultValue={businessHours.endTime}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}