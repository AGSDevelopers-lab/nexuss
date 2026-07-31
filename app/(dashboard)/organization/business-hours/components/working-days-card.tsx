import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import { businessHours } from "../constants/business-hours";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function WorkingDaysCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Working Days</CardTitle>

        <CardDescription>
          Select the days employees are expected to work.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DAYS.map((day) => (
            <div
              key={day}
              className="flex items-center space-x-3 rounded-lg border p-4"
            >
              <Checkbox
                id={day}
                defaultChecked={businessHours.workingDays.includes(day)}
              />

              <Label
                htmlFor={day}
                className="cursor-pointer font-medium"
              >
                {day}
              </Label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}