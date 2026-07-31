import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
          Configure annual quotas and enable or disable leave categories.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        {leavePolicy.leaveTypes.map((leave) => (
          <div
            key={leave.id}
            className="grid grid-cols-1 gap-4 rounded-lg border p-4 md:grid-cols-[2fr_1fr_auto]"
          >
            <div className="space-y-1">
              <Label>{leave.name}</Label>
              <p className="text-sm text-muted-foreground">
                Annual leave allocation.
              </p>
            </div>

            <Input
              type="number"
              defaultValue={leave.annualQuota}
              min={0}
            />

            <div className="flex items-center justify-end">
              <Switch defaultChecked={leave.enabled} />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}