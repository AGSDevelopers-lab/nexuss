import { Bell } from "lucide-react";

import { Switch } from "@/components/ui/switch";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function NotificationSettingsCard() {
  return (
    <Card>

      <CardHeader>

        <CardTitle>
          Notification Preferences
        </CardTitle>

        <CardDescription>
          Configure notification channels.
        </CardDescription>

      </CardHeader>

      <CardContent className="space-y-6">

        <div className="flex items-center justify-between">
          <span>Email Notifications</span>
          <Switch defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <span>Push Notifications</span>
          <Switch defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <span>SMS Alerts</span>
          <Switch />
        </div>

      </CardContent>

    </Card>
  );
}