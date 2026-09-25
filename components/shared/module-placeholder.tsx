import type { LucideIcon } from "lucide-react";

import { ArrowRight, Clock3 } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ModulePlaceholderProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function ModulePlaceholder({
  title,
  description,
  icon: Icon,
}: ModulePlaceholderProps) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader className="items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Icon className="h-8 w-8 text-primary" />
          </div>

          <CardTitle className="text-2xl">
            {title}
          </CardTitle>

          <CardDescription className="max-w-lg">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="rounded-lg border bg-muted/40 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Clock3 className="h-4 w-4" />

              <span className="font-medium">
                Planned Features
              </span>
            </div>

            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Modern dashboard and analytics</li>
              <li>• Search, filters and pagination</li>
              <li>• CRUD operations</li>
              <li>• Role based access control</li>
              <li>• Backend API integration</li>
              <li>• Export & reporting</li>
            </ul>
          </div>

          <Button
            className="w-full"
            disabled
          >
            Coming Soon
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}