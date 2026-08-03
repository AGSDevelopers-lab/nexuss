import { Building2, Camera, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function CompanyLogoCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Company Logo</CardTitle>

        <CardDescription>
          Upload your organization&apos;s logo and branding assets.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
            <Building2 className="h-10 w-10 text-primary" />
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-semibold">
              Amrut Global Solutions
            </h3>

            <p className="text-sm text-muted-foreground">
              Upload a square logo (PNG, JPG or SVG).
            </p>

            <p className="text-xs text-muted-foreground">
              Recommended size: 512 × 512 px
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline">
            <Camera className="mr-2 h-4 w-4" />
            Change Logo
          </Button>

          <Button
            variant="outline"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Remove
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}