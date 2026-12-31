"use client";

import Image from "next/image";
import {
  Building2,
  Camera,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

interface CompanyLogoCardProps {
  logo?: string;

  onLogoChange: (
    logo: string,
  ) => void;

  onLogoRemove: () => void;
}

export function CompanyLogoCard({
  logo,
  onLogoChange,
  onLogoRemove,
}: CompanyLogoCardProps) {
  const handleLogoUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader =
      new FileReader();

    reader.onload = () => {
      if (
        typeof reader.result ===
        "string"
      ) {
        onLogoChange(
          reader.result,
        );
      }
    };

    reader.readAsDataURL(file);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Company Logo
        </CardTitle>

        <CardDescription>
          Upload your organization&apos;s logo and branding asset.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-primary/10">
            {logo ? (
              <Image
                src={logo}
                alt="Company logo"
                width={80}
                height={80}
                unoptimized
                className="h-full w-full object-cover"
              />
            ) : (
              <Building2 className="h-10 w-10 text-primary" />
            )}
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-semibold">
              Company Branding
            </h3>

            <p className="text-sm text-muted-foreground">
              Upload a square logo in PNG, JPG or WebP format.
            </p>

            <p className="text-xs text-muted-foreground">
              Recommended size: 512 × 512 px
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <label className="inline-flex cursor-pointer items-center">
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={
                handleLogoUpload
              }
            />

            <span className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted">
              <Camera className="mr-2 h-4 w-4" />
              Change Logo
            </span>
          </label>

          {logo && (
            <Button
              type="button"
              variant="outline"
              className="text-destructive hover:text-destructive"
              onClick={onLogoRemove}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Remove
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}