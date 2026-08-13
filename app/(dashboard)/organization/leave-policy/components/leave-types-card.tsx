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

import { leavePolicy } from "../constants/leave-policy";

export function LeaveTypesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Leave Types</CardTitle>

        <CardDescription>
          Configure annual leave quotas and enable or disable leave categories.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        {leavePolicy.leaveTypes.map((leave) => {
          const isEarnedLeave =
            leave.quotaType === "earned";

          return (
            <div
              key={leave.id}
              className="grid grid-cols-1 gap-4 rounded-lg border p-4 md:grid-cols-[2fr_1fr_auto]"
            >
              <div className="space-y-1">
                <Label>{leave.name}</Label>

                <p className="text-sm text-muted-foreground">
                  {isEarnedLeave
                    ? "Earned through eligible compensatory work or overtime."
                    : "Annual leave allocation."}
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">
                  {isEarnedLeave
                    ? "Balance"
                    : "Annual Quota"}
                </Label>

                <Input
                  type="number"
                  min={0}
                  defaultValue={
                    isEarnedLeave
                      ? undefined
                      : leave.annualQuota
                  }
                  placeholder={
                    isEarnedLeave
                      ? "Earned"
                      : undefined
                  }
                  disabled={isEarnedLeave}
                />
              </div>

              <div className="flex items-end justify-end pb-1">
                <Switch
                  id={`leave-${leave.id}`}
                  defaultChecked={leave.enabled}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}