import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { companyProfile } from "../constants/company";

export function RegionalSettingsForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Regional Settings</CardTitle>

        <CardDescription>
          Configure your organization&apos;s regional preferences.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="timezone">
              Timezone
            </Label>

            <Input
              id="timezone"
              defaultValue={companyProfile.timezone}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="currency">
              Currency
            </Label>

            <Input
              id="currency"
              defaultValue={companyProfile.currency}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="financialYear">
              Financial Year
            </Label>

            <Input
              id="financialYear"
              defaultValue={companyProfile.financialYear}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}