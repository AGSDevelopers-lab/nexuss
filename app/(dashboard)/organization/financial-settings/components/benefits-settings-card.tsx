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
        <CardTitle>Employee Benefits</CardTitle>

        <CardDescription>
          Configure employee financial benefits.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label>Gratuity</Label>

            <p className="text-sm text-muted-foreground">
              Enable gratuity calculations.
            </p>
          </div>

          <Switch defaultChecked={financialSettings.gratuity} />
        </div>
      </CardContent>
    </Card>
  );
}