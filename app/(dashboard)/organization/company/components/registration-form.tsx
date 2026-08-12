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

interface RegistrationFormProps {
  company: CompanyProfile;

  onChange: (
    field: keyof CompanyProfile,
    value: string,
  ) => void;
}

export function RegistrationForm({
  company,
  onChange,
}: RegistrationFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Registration Details
        </CardTitle>

        <CardDescription>
          Government registrations and statutory identifiers.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            id="cin"
            label="CIN Number"
            value={company.cin}
            onChange={(value) =>
              onChange("cin", value)
            }
          />

          <Field
            id="gst"
            label="GSTIN"
            value={company.gst}
            onChange={(value) =>
              onChange("gst", value)
            }
          />

          <Field
            id="pan"
            label="PAN Number"
            value={company.pan}
            onChange={(value) =>
              onChange("pan", value)
            }
          />

          <Field
            id="pfRegistration"
            label="PF Registration"
            value={
              company.pfRegistration
            }
            onChange={(value) =>
              onChange(
                "pfRegistration",
                value,
              )
            }
          />

          <Field
            id="esiRegistration"
            label="ESI Registration"
            value={
              company.esiRegistration
            }
            onChange={(value) =>
              onChange(
                "esiRegistration",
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