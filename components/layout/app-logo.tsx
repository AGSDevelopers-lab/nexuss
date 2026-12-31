"use client";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { APP_NAME, APP_SUBTITLE } from "@/constants/app";

export function AppLogo() {
  return (
    <Link
      href="/dashboard"
      className="flex items-center gap-3 rounded-lg transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary group-data-[collapsible=icon]:justify-center"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Building2 className="h-5 w-5" />
      </div>
      <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
        <span className="text-sm font-semibold tracking-tight text-foreground">
          {APP_NAME}
        </span>
        <span className="text-xs text-muted-foreground">
          {APP_SUBTITLE}
        </span>
      </div>
    </Link>
  );
}