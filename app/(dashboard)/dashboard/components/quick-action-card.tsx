import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import type { QuickAction } from "../types/dashboard";

interface QuickActionCardProps {
  action: QuickAction;
}

export function QuickActionCard({
  action,
}: QuickActionCardProps) {
  const Icon = action.icon;

  return (
    <Link
      href={action.href}
      className={cn(
        "group flex items-center justify-between rounded-xl border bg-card p-4 transition-all duration-200",
        "hover:border-primary/40 hover:bg-accent/40 hover:shadow-md"
      )}
    >
      <div className="flex items-center gap-4">
        <div className="rounded-lg bg-primary/10 p-2.5">
          <Icon className="h-5 w-5 text-primary" />
        </div>

        <div>
          <h3 className="text-sm font-semibold">
            {action.label}
          </h3>

          <p className="text-xs text-muted-foreground">
            {action.description}
          </p>
        </div>
      </div>

      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
    </Link>
  );
}