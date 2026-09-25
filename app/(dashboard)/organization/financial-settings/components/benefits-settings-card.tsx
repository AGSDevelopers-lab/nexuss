import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import { financialSettings } from "../constants/financial-settings";

export function BenefitsSettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Employee Benefits & Compensation</CardTitle>

        <CardDescription>
          Configure benefits, bonuses and additional compensation components.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <Setting
          title="Gratuity"
          description="Enable gratuity calculations."
          checked={financialSettings.gratuity}
        />

        <Setting
          title="Bonuses"
          description="Allow bonuses to be included in payroll processing."
          checked={financialSettings.bonusEnabled}
        />

        <Setting
          title="Incentives"
          description="Allow performance incentives and variable compensation."
          checked={financialSettings.incentivesEnabled}
        />
      </CardContent>
    </Card>
  );
}

function Setting({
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