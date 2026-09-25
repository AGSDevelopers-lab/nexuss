import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import { leavePolicy } from "../constants/leave-policy";

export function LeaveRulesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>General Leave Rules</CardTitle>

        <CardDescription>
          Configure organization-wide leave behavior.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">

        <Rule
          title="Half-Day Leave"
          description="Allow employees to apply for half-day leave."
          checked={leavePolicy.halfDayLeave}
        />

        <Rule
          title="Sandwich Leave"
          description="Include weekends and holidays between leave requests."
          checked={leavePolicy.sandwichLeave}
        />

        <Rule
          title="Negative Leave Balance"
          description="Allow leave requests beyond available balance."
          checked={leavePolicy.negativeBalance}
        />

        <Rule
          title="Leave Encashment"
          description="Allow employees to encash unused leave."
          checked={leavePolicy.leaveEncashment}
        />

      </CardContent>
    </Card>
  );
}

function Rule({
  title,
  description,
  checked,
}: {
  title: string;
  description: string;
  checked: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div className="space-y-1">
        <Label>{title}</Label>
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      </div>

      <Switch defaultChecked={checked} />
    </div>
  );
}