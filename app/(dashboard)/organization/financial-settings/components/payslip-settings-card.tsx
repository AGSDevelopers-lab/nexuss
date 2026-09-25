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

export function PayslipSettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payslip Preferences</CardTitle>

        <CardDescription>
          Configure automatic payslip generation and employee delivery.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label>Auto Generate Payslips</Label>

            <p className="text-sm text-muted-foreground">
              Generate payslips automatically after payroll processing.
            </p>
          </div>

          <Switch
            defaultChecked={financialSettings.autoGeneratePayslips}
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label>Email Payslips</Label>

            <p className="text-sm text-muted-foreground">
              Send generated payslips to employees via email.
            </p>
          </div>

          <Switch
            defaultChecked={financialSettings.emailPayslips}
          />
        </div>
      </CardContent>
    </Card>
  );
}