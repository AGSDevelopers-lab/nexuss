import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { financialSettings } from "../constants/financial-settings";

export function PayrollSettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payroll Configuration</CardTitle>

        <CardDescription>
          Configure payroll cycles, salary credit dates, processing
          cutoffs and overtime calculations.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Currency</Label>

          <Select defaultValue={financialSettings.currency}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="INR">INR</SelectItem>
              <SelectItem value="USD">USD</SelectItem>
              <SelectItem value="EUR">EUR</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Financial Year</Label>

          <Select defaultValue={financialSettings.financialYear}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="April - March">
                April - March
              </SelectItem>

              <SelectItem value="January - December">
                January - December
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Payroll Cycle</Label>

          <Select defaultValue={financialSettings.payrollCycle}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="Monthly">
                Monthly
              </SelectItem>

              <SelectItem value="Bi-Weekly">
                Bi-Weekly
              </SelectItem>

              <SelectItem value="Weekly">
                Weekly
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Salary Credit Day</Label>

          <Input
            type="number"
            min={1}
            max={31}
            defaultValue={financialSettings.salaryCreditDay}
          />

          <p className="text-xs text-muted-foreground">
            Expected day employees receive their salary.
          </p>
        </div>

        <div className="space-y-2">
          <Label>Payroll Cutoff Day</Label>

          <Input
            type="number"
            min={1}
            max={31}
            defaultValue={financialSettings.payrollCutoffDay}
          />

          <p className="text-xs text-muted-foreground">
            Last day for payroll inputs and attendance adjustments.
          </p>
        </div>

        <div className="space-y-2">
          <Label>Overtime Multiplier</Label>

          <Input
            type="number"
            min={1}
            step="0.5"
            defaultValue={financialSettings.overtimeMultiplier}
          />

          <p className="text-xs text-muted-foreground">
            Multiplier applied to eligible overtime hours.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}