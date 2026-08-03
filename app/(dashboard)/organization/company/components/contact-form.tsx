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

import { companyProfile } from "../constants/company";

export function ContactForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Information</CardTitle>

        <CardDescription>
          Manage your organization&apos;s contact details.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="email">
              Business Email
            </Label>

            <Input
              id="email"
              type="email"
              defaultValue={companyProfile.email}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">
              Phone Number
            </Label>

            <Input
              id="phone"
              defaultValue={companyProfile.phone}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="address">
              Registered Address
            </Label>

            <Textarea
              id="address"
              rows={4}
              defaultValue={companyProfile.address}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}