"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type {
  NotificationCategory,
  NotificationPriority,
} from "../types/notification";

interface NotificationToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;

  statusFilter: "all" | "read" | "unread";
  onStatusChange: (
    value: "all" | "read" | "unread"
  ) => void;

  categoryFilter: "all" | NotificationCategory;
  onCategoryChange: (
    value: "all" | NotificationCategory
  ) => void;

  priorityFilter: "all" | NotificationPriority;
  onPriorityChange: (
    value: "all" | NotificationPriority
  ) => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  all: "All Categories",
  Attendance: "Attendance",
  Leave: "Leave",
  Project: "Project",
  Task: "Task",
  Employee: "Employee",
  System: "System",
};

const STATUS_LABELS: Record<string, string> = {
  all: "All Status",
  unread: "Unread",
  read: "Read",
};

const PRIORITY_LABELS: Record<string, string> = {
  all: "All Priority",
  High: "High",
  Medium: "Medium",
  Low: "Low",
};

export function NotificationToolbar({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  priorityFilter,
  onPriorityChange,
}: NotificationToolbarProps) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex flex-col gap-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search notifications..."
            className="pl-10"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Select
            value={categoryFilter}
            items={CATEGORY_LABELS}
            onValueChange={(value) =>
              onCategoryChange(
                value as "all" | NotificationCategory
              )
            }
          >
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Category" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All Categories
              </SelectItem>
              <SelectItem value="Attendance">
                Attendance
              </SelectItem>
              <SelectItem value="Leave">
                Leave
              </SelectItem>
              <SelectItem value="Project">
                Project
              </SelectItem>
              <SelectItem value="Task">
                Task
              </SelectItem>
              <SelectItem value="Employee">
                Employee
              </SelectItem>
              <SelectItem value="System">
                System
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={statusFilter}
            items={STATUS_LABELS}
            onValueChange={(value) =>
              onStatusChange(
                value as "all" | "read" | "unread"
              )
            }
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All Status
              </SelectItem>
              <SelectItem value="unread">
                Unread
              </SelectItem>
              <SelectItem value="read">
                Read
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={priorityFilter}
            items={PRIORITY_LABELS}
            onValueChange={(value) =>
              onPriorityChange(
                value as "all" | NotificationPriority
              )
            }
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All Priority
              </SelectItem>
              <SelectItem value="High">
                High
              </SelectItem>
              <SelectItem value="Medium">
                Medium
              </SelectItem>
              <SelectItem value="Low">
                Low
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}