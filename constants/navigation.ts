import {
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Clock3,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ShieldCheck,
  Settings,
  SquareKanban,
  Users,
  UserCog,
  CreditCard,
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

        children: [
          {
            title: "Company Profile",
            href: "/organization/company",
            icon: Building2,
          },
          {
            title: "Business Hours",
            href: "/organization/business-hours",
            icon: Clock3,
          },
          {
            title: "Holiday Calendar",
            href: "/organization/holiday-calendar",
            icon: CalendarDays,
          },
          {
            title: "Attendance Policy",
            href: "/organization/attendance-policy",
            icon: ClipboardCheck,
          },
          {
            title: "Leave Policy",
            href: "/organization/leave-policy",
            icon: CalendarDays,
          },
          {
            title: "Financial Settings",
            href: "/organization/financial-settings",
            icon: BriefcaseBusiness,
          },
        ],
      },

      {
        title: "Employees",
        href: "/employees",
        icon: Users,
      },
      {
        title: "Departments",
        href: "/departments",
        icon: Building2,
      },
      {
        title: "Designations",
        href: "/designations",
        icon: UserCog,
      },
      {
        title: "Roles & Permissions",
        href: "/roles",
        icon: ShieldCheck,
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
    icon: FileText,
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
  {
  title: "Documents",
  href: "/documents",
  icon: FileText,
  },
  {
  title: "Subscription & Billing",
  href: "/subscription",
  icon: CreditCard,
  },
];