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

export function TaxationSettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Taxation</CardTitle>

        <CardDescription>
          Enable statutory deductions applicable to your organization.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <Setting
          title="Provident Fund (PF)"
          description="Enable PF deductions."
          checked={financialSettings.providentFund}
        />

        <Setting
          title="Employee State Insurance (ESI)"
          description="Enable ESI deductions."
          checked={financialSettings.employeeStateInsurance}
        />

        <Setting
          title="Professional Tax"
          description="Deduct professional tax."
          checked={financialSettings.professionalTax}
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
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <Switch defaultChecked={checked} />
    </div>
  );
}