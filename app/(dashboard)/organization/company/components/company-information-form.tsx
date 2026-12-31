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

interface CompanyInformationFormProps {
  company: CompanyProfile;

  onChange: (
    field: keyof CompanyProfile,
    value: string,
  ) => void;
}

export function CompanyInformationForm({
  company,
  onChange,
}: CompanyInformationFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Company Information
        </CardTitle>

        <CardDescription>
          Manage your organization&apos;s basic information.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            id="companyName"
            label="Company Name"
            value={company.companyName}
            onChange={(value) =>
              onChange(
                "companyName",
                value,
              )
            }
          />

          <Field
            id="legalEntityName"
            label="Legal Entity Name"
            value={
              company.legalEntityName
            }
            onChange={(value) =>
              onChange(
                "legalEntityName",
                value,
              )
            }
          />

          <Field
            id="industry"
            label="Industry"
            value={company.industry}
            onChange={(value) =>
              onChange(
                "industry",
                value,
              )
            }
          />

          <Field
            id="companySize"
            label="Company Size"
            value={company.companySize}
            onChange={(value) =>
              onChange(
                "companySize",
                value,
              )
            }
          />

          <Field
            id="founded"
            label="Founded Year"
            value={company.founded}
            onChange={(value) =>
              onChange(
                "founded",
                value,
              )
            }
          />

          <Field
            id="website"
            label="Website"
            value={company.website}
            onChange={(value) =>
              onChange(
                "website",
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