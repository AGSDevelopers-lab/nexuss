"use client";

import { Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

export function GeneralSettingsCard() {
  return (
    <Card>

      <CardHeader>
        <CardTitle>
          General Settings
        </CardTitle>

        <CardDescription>
          Configure your organization&apos;s general information.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-6 md:grid-cols-2">

        <div className="space-y-2">
          <Label>Organization Name</Label>
          <Input defaultValue="Amrut Global Workforce Hub" />
        </div>

        <div className="space-y-2">
          <Label>Email</Label>
          <Input defaultValue="admin@company.com" />
        </div>

        <div className="space-y-2">
          <Label>Timezone</Label>
          <Input defaultValue="Asia/Kolkata" />
        </div>

        <div className="space-y-2">
          <Label>Currency</Label>
          <Input defaultValue="INR" />
        </div>

        <div className="md:col-span-2 flex justify-end">

          <Button
            type="button"
            onClick={() =>
              toast.success("General settings saved locally.")
            }
          >
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>

        </div>

      </CardContent>

    </Card>
  );
}