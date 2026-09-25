import {
  CalendarPlus,
  ClipboardList,
  FolderPlus,
  UserPlus,
} from "lucide-react";

import type { QuickAction } from "../types/dashboard";

export const quickActions: QuickAction[] = [
  {
    id: "employee",
    label: "Add Employee",
    description: "Register a new employee",
    href: "/employees/new",
    icon: UserPlus,
  },
  {
    id: "leave",
    label: "Apply Leave",
    description: "Submit a leave request",
    href: "/leave/apply",
    icon: CalendarPlus,
  },
  {
    id: "project",
    label: "Create Project",
    description: "Start a new project",
    href: "/projects/new",
    icon: FolderPlus,
  },
  {
    id: "task",
    label: "Assign Task",
    description: "Create and assign tasks",
    href: "/tasks/new",
    icon: ClipboardList,
  },
];