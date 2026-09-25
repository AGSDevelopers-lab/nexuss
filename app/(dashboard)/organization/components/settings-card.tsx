import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import type { SettingsNavigationItem } from "../types/organization";

interface SettingsCardProps {
  item: SettingsNavigationItem;
}

export function SettingsCard({ item }: SettingsCardProps) {
  const Icon = item.icon;

  return (
    <Link href={item.href}>
      <Card className="group h-full cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg">
        <CardContent className="flex h-full items-start justify-between p-6">
          <div className="flex gap-4">
            <div className="rounded-xl bg-primary/10 p-3">
              <Icon className="h-6 w-6 text-primary" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                {item.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>

          <ArrowRight className="mt-1 h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1" />
        </CardContent>
      </Card>
    </Link>
  );
}