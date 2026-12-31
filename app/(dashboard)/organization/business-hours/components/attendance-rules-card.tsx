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

interface AttendanceRulesCardProps {
  gracePeriod: number;
  minimumWorkingHours: number;
  halfDayThreshold: number;
  maximumOvertime: number;

  onChange: (
    field:
      | "gracePeriod"
      | "minimumWorkingHours"
      | "halfDayThreshold"
      | "maximumOvertime",
    value: number,
  ) => void;
}

export function AttendanceRulesCard({
  gracePeriod,
  minimumWorkingHours,
  halfDayThreshold,
  maximumOvertime,
  onChange,
}: AttendanceRulesCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Attendance Rules
        </CardTitle>

        <CardDescription>
          Configure attendance thresholds and overtime rules.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid max-w-4xl gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <NumberField
            id="gracePeriod"
            label="Grace Period (Minutes)"
            value={gracePeriod}
            min={0}
            onChange={(value) =>
              onChange(
                "gracePeriod",
                value,
              )
            }
          />

          <NumberField
            id="minimumWorkingHours"
            label="Minimum Working Hours"
            value={
              minimumWorkingHours
            }
            min={1}
            onChange={(value) =>
              onChange(
                "minimumWorkingHours",
                value,
              )
            }
          />

          <NumberField
            id="halfDayThreshold"
            label="Half-Day Threshold (Hours)"
            value={halfDayThreshold}
            min={1}
            onChange={(value) =>
              onChange(
                "halfDayThreshold",
                value,
              )
            }
          />

          <NumberField
            id="maximumOvertime"
            label="Maximum Overtime (Hours)"
            value={maximumOvertime}
            min={0}
            onChange={(value) =>
              onChange(
                "maximumOvertime",
                value,
              )
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}

function NumberField({
  id,
  label,
  value,
  min,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  onChange: (
    value: number,
  ) => void;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
      </Label>

      <Input
        id={id}
        type="number"
        min={min}
        value={value}
        onChange={(event) => {
          const parsed = Number(
            event.target.value,
          );

          onChange(
            Number.isFinite(parsed)
              ? Math.max(min, parsed)
              : min,
          );
        }}
      />
    </div>
  );
}