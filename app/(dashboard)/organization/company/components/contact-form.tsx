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
import { Textarea } from "@/components/ui/textarea";

import type { CompanyProfile } from "../types/company";

interface ContactFormProps {
  company: CompanyProfile;

  onChange: (
    field: keyof CompanyProfile,
    value: string,
  ) => void;
}

export function ContactForm({
  company,
  onChange,
}: ContactFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Contact Information
        </CardTitle>

        <CardDescription>
          Manage your organization&apos;s contact details.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="email">
              Business Email
            </Label>

            <Input
              id="email"
              type="email"
              value={company.email}
              onChange={(event) =>
                onChange(
                  "email",
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">
              Phone Number
            </Label>

            <Input
              id="phone"
              value={company.phone}
              onChange={(event) =>
                onChange(
                  "phone",
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="address">
              Registered Address
            </Label>

            <Textarea
              id="address"
              rows={4}
              value={company.address}
              onChange={(event) =>
                onChange(
                  "address",
                  event.target.value,
                )
              }
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}