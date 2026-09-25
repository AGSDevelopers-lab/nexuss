"use client";

import {
  CalendarDays,
  Filter,
  Plus,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LeaveToolbarProps {
  search: string;

  onSearchChange: (value: string) => void;

  type: string;

  onTypeChange: (value: string | null) => void;

  status: string;

  onStatusChange: (value: string | null) => void;

  department: string;

  onDepartmentChange: (
    value: string | null,
  ) => void;

  onCreateLeave: () => void;
}

export function LeaveToolbar({
  search,
  onSearchChange,
  type,
  onTypeChange,
  status,
  onStatusChange,
  department,
  onDepartmentChange,
  onCreateLeave,
}: LeaveToolbarProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-1 flex-col gap-3 lg:flex-row">
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) =>
                onSearchChange(
                  event.target.value,
                )
              }
              placeholder="Search employees, leave type..."
              className="h-10 pl-10"
            />
          </div>

          <Select
            value={type}
            onValueChange={onTypeChange}
          >
            <SelectTrigger className="w-full lg:w-40">
              <CalendarDays className="mr-2 h-4 w-4 text-muted-foreground" />

              <SelectValue placeholder="Leave Type" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Types">
                All Types
              </SelectItem>

              <SelectItem value="Casual">
                Casual
              </SelectItem>

              <SelectItem value="Sick">
                Sick
              </SelectItem>

              <SelectItem value="Earned">
                Earned
              </SelectItem>

              <SelectItem value="Maternity">
                Maternity
              </SelectItem>

              <SelectItem value="Paternity">
                Paternity
              </SelectItem>

              <SelectItem value="Comp-Off">
                Comp-Off
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={status}
            onValueChange={onStatusChange}
          >
            <SelectTrigger className="w-full lg:w-40">
              <Filter className="mr-2 h-4 w-4 text-muted-foreground" />

              <SelectValue placeholder="Status" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Status">
                All Status
              </SelectItem>

              <SelectItem value="Pending">
                Pending
              </SelectItem>

              <SelectItem value="Approved">
                Approved
              </SelectItem>

              <SelectItem value="Rejected">
                Rejected
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={department}
            onValueChange={onDepartmentChange}
          >
            <SelectTrigger className="w-full lg:w-44">
              <SelectValue placeholder="Department" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Departments">
                All Departments
              </SelectItem>

              <SelectItem value="Engineering">
                Engineering
              </SelectItem>

              <SelectItem value="Human Resources">
                Human Resources
              </SelectItem>

              <SelectItem value="Finance">
                Finance
              </SelectItem>

              <SelectItem value="Sales">
                Sales
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          type="button"
          onClick={onCreateLeave}
        >
          <Plus className="mr-2 h-4 w-4" />

          New Leave Request
        </Button>
      </div>
    </div>
  );
}