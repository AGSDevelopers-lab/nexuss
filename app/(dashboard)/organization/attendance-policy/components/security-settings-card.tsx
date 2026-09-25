import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import { attendancePolicy } from "../constants/attendance-policy";

export function SecuritySettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Security Settings
        </CardTitle>

        <CardDescription>
          Configure security restrictions used when employees mark attendance.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label htmlFor="geofencing">
              Geofencing
            </Label>

            <p className="text-sm text-muted-foreground">
              Restrict attendance to approved office locations.
            </p>
          </div>

          <Switch
            id="geofencing"
            defaultChecked={
              attendancePolicy.geofencing
            }
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label htmlFor="ipRestriction">
              IP Restriction
            </Label>

            <p className="text-sm text-muted-foreground">
              Restrict web attendance to approved office networks.
            </p>
          </div>

          <Switch
            id="ipRestriction"
            defaultChecked={
              attendancePolicy.ipRestriction
            }
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-1">
            <Label htmlFor="faceRecognition">
              Face Recognition
            </Label>

            <p className="text-sm text-muted-foreground">
              Require facial verification when attendance is marked.
            </p>
          </div>

          <Switch
            id="faceRecognition"
            defaultChecked={
              attendancePolicy.faceRecognition
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}