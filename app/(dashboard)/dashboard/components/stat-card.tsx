import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { DashboardStat } from "../types/dashboard";
interface StatCardProps {
  stat: DashboardStat;
}

export function StatCard({ stat }: StatCardProps) {
  const Icon = stat.icon;

  const TrendIcon =
    stat.trend === "up"
      ? ArrowUpRight
      : stat.trend === "down"
        ? ArrowDownRight
        : Minus;

  const trendColor =
    stat.trend === "up"
      ? "text-emerald-500"
      : stat.trend === "down"
        ? "text-red-500"
        : "text-muted-foreground";

  return (
    <Card className="transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">
                {stat.title}
              </p>

              <h3 className="mt-2 text-3xl font-bold tracking-tight">
                {stat.value}
              </h3>
            </div>

            <div className="space-y-2">
              <div className={`flex items-center gap-1 text-sm font-medium ${trendColor}`}>
                {stat.trend !== "neutral" && (
                  <TrendIcon className="h-4 w-4" />
                )}

              <span>
                {stat.trend === "neutral"
                  ? stat.description
                  : `${stat.change > 0 ? "+" : ""}${stat.change}%`}
              </span>
            </div>

            <p className="text-xs font-medium">
              {stat.description}
            </p>

            <p className="text-xs text-muted-foreground">
              {stat.footer}
            </p>
          </div>
          </div>
          <div className="rounded-xl bg-primary/10 p-3">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}