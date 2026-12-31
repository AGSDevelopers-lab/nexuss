"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  currentDate: string;
}

export function DashboardHeader({
  currentDate,
}: DashboardHeaderProps) {
  return (
    <section className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-2">
        <p className="text-sm font-medium text-primary">
          Welcome back!
        </p>

        <h1 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h1>

        <p className="text-muted-foreground">
          Monitor your workforce, attendance, projects and leave
          management from one place.
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span>{currentDate}</span>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />

            <span>Updated 2 mins ago</span>
          </div>
        </div>
      </div>

      <Button
        size="lg"
        className="gap-2 rounded-xl"
        nativeButton={false}
        render={<Link href="/employees" />}
      >
        <Plus className="h-4 w-4" />
        Add Employee
      </Button>
    </section>
  );
}