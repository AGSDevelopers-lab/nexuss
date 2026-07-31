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

export function ApprovalWorkflowCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Approval Workflow</CardTitle>

        <CardDescription>
          Configure approval hierarchy and probation rules.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">

        <div className="space-y-2">
          <Label>Approval Levels</Label>

          <Input
            type="number"
            min={1}
            max={5}
            defaultValue={leavePolicy.approvalLevels}
          />

          <p className="text-xs text-muted-foreground">
            Number of approval stages required before leave is approved.
          </p>
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label>Probation Leave</Label>

            <p className="text-sm text-muted-foreground">
              Allow employees on probation to request leave.
            </p>
          </div>

          <Switch
            defaultChecked={leavePolicy.probationLeave}
          />
        </div>

      </CardContent>
    </Card>
  );
}