"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

interface WorkingDaysCardProps {
  workingDays: string[];

  onChange: (
    day: string,
    checked: boolean,
  ) => void;
}

export function WorkingDaysCard({
  workingDays,
  onChange,
}: WorkingDaysCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Working Days
        </CardTitle>

        <CardDescription>
          Select the days employees are expected to work.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
          {DAYS.map((day) => {
            const checked =
              workingDays.includes(day);

            return (
              <label
                key={day}
                htmlFor={`working-day-${day}`}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-3 transition-colors hover:bg-muted/50"
              >
                <Checkbox
                  id={`working-day-${day}`}
                  checked={checked}
                  onCheckedChange={(value) =>
                    onChange(
                      day,
                      value === true,
                    )
                  }
                />

                <Label
                  htmlFor={`working-day-${day}`}
                  className="cursor-pointer text-sm font-medium"
                >
                  {day.slice(0, 3)}
                </Label>
              </label>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          {workingDays.length} working{" "}
          {workingDays.length === 1
            ? "day"
            : "days"}{" "}
          configured.
        </p>
      </CardContent>
    </Card>
  );
}