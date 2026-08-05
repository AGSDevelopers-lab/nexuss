import { Shield } from "lucide-react";

import { Switch } from "@/components/ui/switch";

import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

export function SecuritySettingsCard() {
  return (
    <Card>

      <CardHeader>

        <CardTitle>
          Security
        </CardTitle>

        <CardDescription>
          Authentication and account protection.
        </CardDescription>

      </CardHeader>

      <CardContent className="space-y-6">

        <div className="flex items-center justify-between">

          <div>

            <h4 className="font-medium">
              Two Factor Authentication
            </h4>

            <p className="text-sm text-muted-foreground">
              Require OTP during login.
            </p>

          </div>

          <Switch defaultChecked />

        </div>

        <div className="flex items-center justify-between">

          <div>

            <h4 className="font-medium">
              Password Expiration
            </h4>

            <p className="text-sm text-muted-foreground">
              Force password reset every 90 days.
            </p>

          </div>

          <Switch />

        </div>

      </CardContent>

    </Card>
  );
}