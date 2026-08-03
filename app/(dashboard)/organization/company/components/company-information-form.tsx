import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { companyProfile } from "../constants/company";

export function CompanyInformationForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Company Information</CardTitle>
        <CardDescription>
          Manage your organization&apos;s basic information.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              defaultValue={companyProfile.companyName}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="legalEntityName">
              Legal Entity Name
            </Label>
            <Input
              id="legalEntityName"
              defaultValue={companyProfile.legalEntityName}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="industry">Industry</Label>
            <Input
              id="industry"
              defaultValue={companyProfile.industry}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companySize">Company Size</Label>
            <Input
              id="companySize"
              defaultValue={companyProfile.companySize}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="founded">
              Founded Year
            </Label>
            <Input
              id="founded"
              defaultValue={companyProfile.founded}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              defaultValue={companyProfile.website}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}