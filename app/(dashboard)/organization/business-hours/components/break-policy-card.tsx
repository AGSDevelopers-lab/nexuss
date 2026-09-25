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
import { Switch } from "@/components/ui/switch";

interface BreakPolicyCardProps {
  lunchBreak: number;
  flexibleBreak: boolean;

  onLunchBreakChange: (
    value: number,
  ) => void;

  onFlexibleBreakChange: (
    value: boolean,
  ) => void;
}

export function BreakPolicyCard({
  lunchBreak,
  flexibleBreak,
  onLunchBreakChange,
  onFlexibleBreakChange,
}: BreakPolicyCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Break Policy</CardTitle>

        <CardDescription>
          Configure employee break durations and flexibility.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="max-w-xl">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="lunchBreak">
                Lunch Break (Minutes)
              </Label>

              <Input
                id="lunchBreak"
                type="number"
                min={0}
                value={lunchBreak}
                onChange={(event) =>
                  onLunchBreakChange(
                    Number(
                      event.target.value,
                    ) || 0,
                  )
                }
              />
            </div>

            <div className="flex min-h-10 items-center justify-between rounded-lg border px-3 py-2.5">
              <div className="min-w-0">
                <Label
                  htmlFor="flexibleBreak"
                  className="font-medium"
                >
                  Flexible Break
                </Label>

                <p className="mt-0.5 text-xs text-muted-foreground">
                  Employees choose break timing.
                </p>
              </div>

              <Switch
                id="flexibleBreak"
                checked={flexibleBreak}
                onCheckedChange={
                  onFlexibleBreakChange
                }
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}