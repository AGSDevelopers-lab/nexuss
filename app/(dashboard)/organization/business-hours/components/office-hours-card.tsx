"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface OfficeHoursCardProps {
  startTime: string;
  endTime: string;

  onStartTimeChange: (
    value: string,
  ) => void;

  onEndTimeChange: (
    value: string,
  ) => void;
}

export function OfficeHoursCard({
  startTime,
  endTime,
  onStartTimeChange,
  onEndTimeChange,
}: OfficeHoursCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Office Hours</CardTitle>

        <CardDescription>
          Configure the organization&apos;s standard working hours.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="max-w-xl">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="startTime">
                Start Time
              </Label>

              <Input
                id="startTime"
                type="time"
                value={startTime}
                onChange={(event) =>
                  onStartTimeChange(
                    event.target.value,
                  )
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endTime">
                End Time
              </Label>

              <Input
                id="endTime"
                type="time"
                value={endTime}
                onChange={(event) =>
                  onEndTimeChange(
                    event.target.value,
                  )
                }
              />
            </div>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Standard schedule:{" "}
            {startTime || "--"} to{" "}
            {endTime || "--"}.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}