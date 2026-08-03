import {
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ClipboardCheck,
  FolderKanban,
  LayoutDashboard,
  Settings,
  SquareKanban,
} from "lucide-react";

export interface NavigationItem {
  title: string;
  href?: string;
  icon: React.ElementType;
  children?: NavigationItem[];
}

export const navigation: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Organization",
    icon: Building2,
    children: [
      {
        title: "Overview",
        href: "/organization",
        icon: Building2,
      },
      {
        title: "Company Profile",
        href: "/organization/company",
        icon: Building2,
      },
      {
        title: "Business Hours",
        href: "/organization/business-hours",
        icon: Building2,
      },
      {
        title: "Holiday Calendar",
        href: "/organization/holiday-calendar",
        icon: Building2,
      },
      {
        title: "Attendance Policy",
        href: "/organization/attendance-policy",
        icon: Building2,
      },
      {
        title: "Leave Policy",
        href: "/organization/leave-policy",
        icon: Building2,
      },
      {
        title: "Financial Settings",
        href: "/organization/financial-settings",
        icon: Building2,
      },
      {
        title: "Employees",
        href: "/employees",
        icon: Building2,
      },
      {
        title: "Departments",
        href: "/departments",
        icon: Building2,
      },
      {
        title: "Designations",
        href: "/designations",
        icon: Building2,
      },
      {
        title: "Roles & Permissions",
        href: "/roles",
        icon: Building2,
      },
    ],
  },
  {
    title: "Attendance",
    href: "/attendance",
    icon: ClipboardCheck,
  },
  {
    title: "Leave",
    href: "/leave",
    icon: CalendarDays,
  },
  {
    title: "Projects",
    href: "/projects",
    icon: FolderKanban,
  },
  {
    title: "Tasks",
    href: "/tasks",
    icon: SquareKanban,
  },
  {
    title: "Reports",
    href: "/reports",
    icon: BriefcaseBusiness,
  },
  {
    title: "Notifications",
    href: "/notifications",
    icon: Bell,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];