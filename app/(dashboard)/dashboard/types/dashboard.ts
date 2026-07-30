import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";

export interface DashboardStat {
  id: string;
  title: string;
  value: number | string;
  change: number;
  trend: "up" | "down" | "neutral";
  description: string;
  icon: ComponentType<LucideProps>;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  icon: ComponentType<LucideProps>;
  color: string;
}

export interface QuickAction {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: ComponentType<LucideProps>;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  type: "holiday" | "leave" | "birthday" | "meeting";
  icon: ComponentType<LucideProps>;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;

  type:
    | "attendance"
    | "employee"
    | "leave"
    | "project";

  icon: ComponentType<LucideProps>;
}

export interface PendingApproval {
  id: string;
  title: string;
  subtitle: string;
  status: "leave" | "attendance" | "expense";
  icon: ComponentType<LucideProps>;
}

export interface WorkforceMetric {
  id: string;
  label: string;
  value: string;
  icon: ComponentType<LucideProps>;
}