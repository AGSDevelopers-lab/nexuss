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

export function CarryForwardCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Carry Forward</CardTitle>

        <CardDescription>
          Configure leave carry forward into the next leave cycle.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label>Enable Carry Forward</Label>

            <p className="text-sm text-muted-foreground">
              Allow employees to carry unused leave.
            </p>
          </div>

          <Switch
            defaultChecked={leavePolicy.carryForward}
          />
        </div>

        <div className="space-y-2">
          <Label>Maximum Carry Forward Days</Label>

          <Input
            type="number"
            min={0}
            defaultValue={leavePolicy.maxCarryForward}
          />
        </div>

      </CardContent>
    </Card>
  );
}