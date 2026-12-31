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
    href: "/employees",
    icon: UserPlus,
  },
  {
    id: "leave",
    label: "Apply Leave",
    description: "Submit a leave request",
    href: "/leave",
    icon: CalendarPlus,
  },
  {
    id: "project",
    label: "Create Project",
    description: "Start a new project",
    href: "/projects",
    icon: FolderPlus,
  },
  {
    id: "task",
    label: "Assign Task",
    description: "Create and assign tasks",
    href: "/tasks",
    icon: ClipboardList,
  },
];