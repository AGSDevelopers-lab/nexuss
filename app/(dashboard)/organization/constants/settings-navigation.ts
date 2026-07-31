import {
  Building2,
  Clock3,
  CalendarDays,
  ShieldCheck,
  CalendarCheck2,
  Landmark,
} from "lucide-react";

import type { SettingsNavigationItem } from "../types/organization";

export const settingsNavigation: SettingsNavigationItem[] = [
  {
    id: "company",
    title: "Company Profile",
    description:
      "Manage company identity, logo, address, timezone and currency.",
    href: "/organization/company",
    icon: Building2,
  },
  {
    id: "business-hours",
    title: "Business Hours",
    description:
      "Configure working days, office timings and business hours.",
    href: "/organization/business-hours",
    icon: Clock3,
  },
  {
    id: "holiday-calendar",
    title: "Holiday Calendar",
    description:
      "Manage company holidays and public holiday calendars.",
    href: "/organization/holiday-calendar",
    icon: CalendarDays,
  },
  {
    id: "attendance-policy",
    title: "Attendance Policy",
    description:
      "Configure attendance rules, grace periods and office policies.",
    href: "/organization/attendance-policy",
    icon: ShieldCheck,
  },
  {
    id: "leave-policy",
    title: "Leave Policy",
    description:
      "Configure leave rules, balances and approval workflows.",
    href: "/organization/leave-policy",
    icon: CalendarCheck2,
  },
  {
    id: "financial-settings",
    title: "Financial Settings",
    description:
      "Configure financial year, payroll and organization preferences.",
    href: "/organization/financial-settings",
    icon: Landmark,
  },
];