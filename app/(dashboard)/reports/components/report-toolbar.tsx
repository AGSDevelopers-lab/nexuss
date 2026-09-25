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

import type { ReportCategory } from "../types/report";

type CategoryFilter =
  | "All Report Types"
  | ReportCategory;

type StatusFilter =
  | "All Status"
  | "Generated"
  | "Scheduled"
  | "Failed";

interface ReportToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;

  category: CategoryFilter;
  onCategoryChange: (value: CategoryFilter) => void;

  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
}

export function ReportToolbar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
}: ReportToolbarProps) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex flex-col gap-4">
        {/* Search */}
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search reports..."
            className="pl-10"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {/* Report Type */}
          <Select
            value={category}
            onValueChange={(value) =>
              onCategoryChange(
                value as CategoryFilter
              )
            }
          >
            <SelectTrigger className="w-full sm:w-52">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Report Types">
                All Report Types
              </SelectItem>

              <SelectItem value="Attendance">
                Attendance
              </SelectItem>

              <SelectItem value="Leave">
                Leave
              </SelectItem>

              <SelectItem value="Department">
                Department
              </SelectItem>

              <SelectItem value="Employee Productivity">
                Employee Productivity
              </SelectItem>

              <SelectItem value="Project Performance">
                Project Performance
              </SelectItem>

              <SelectItem value="Custom">
                Custom
              </SelectItem>
            </SelectContent>
          </Select>

          {/* Status */}
          <Select
            value={status}
            onValueChange={(value) =>
              onStatusChange(
                value as StatusFilter
              )
            }
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Status">
                All Status
              </SelectItem>

              <SelectItem value="Generated">
                Generated
              </SelectItem>

              <SelectItem value="Scheduled">
                Scheduled
              </SelectItem>

              <SelectItem value="Failed">
                Failed
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}