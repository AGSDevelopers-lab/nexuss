"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type { CompanyProfile } from "../types/company";

interface RegionalSettingsFormProps {
  company: CompanyProfile;

  onChange: (
    field: keyof CompanyProfile,
    value: string,
  ) => void;
}

export function RegionalSettingsForm({
  company,
  onChange,
}: RegionalSettingsFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Regional Settings
        </CardTitle>

        <CardDescription>
          Configure your organization&apos;s regional preferences.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-5 md:grid-cols-3">
          <Field
            id="timezone"
            label="Timezone"
            value={company.timezone}
            onChange={(value) =>
              onChange(
                "timezone",
                value,
              )
            }
          />

          <Field
            id="currency"
            label="Currency"
            value={company.currency}
            onChange={(value) =>
              onChange(
                "currency",
                value,
              )
            }
          />

          <Field
            id="financialYear"
            label="Financial Year"
            value={
              company.financialYear
            }
            onChange={(value) =>
              onChange(
                "financialYear",
                value,
              )
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
      </Label>

      <Input
        id={id}
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value,
          )
        }
      />
    </div>
  );
}