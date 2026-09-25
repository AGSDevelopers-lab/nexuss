import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { financialSettings } from "../constants/financial-settings";

export function TaxationSettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Taxation</CardTitle>

        <CardDescription>
          Configure statutory deductions and employee tax settings.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Tax Regime</Label>

            <Select defaultValue={financialSettings.taxRegime}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Old Regime">
                  Old Regime
                </SelectItem>

                <SelectItem value="New Regime">
                  New Regime
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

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
          description="Deduct applicable professional tax."
          checked={financialSettings.professionalTax}
        />

        <Setting
          title="TDS"
          description="Enable tax deducted at source calculations."
          checked={financialSettings.tds}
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