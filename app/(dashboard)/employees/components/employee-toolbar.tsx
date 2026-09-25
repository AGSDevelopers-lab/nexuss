"use client";

import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface EmployeeToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;

  department: string;
  onDepartmentChange: (value: string) => void;

  employmentType: string;
  onEmploymentTypeChange: (value: string) => void;

  status: string;
  onStatusChange: (value: string) => void;
}

export function EmployeeToolbar({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  employmentType,
  onEmploymentTypeChange,
  status,
  onStatusChange,
}: EmployeeToolbarProps) {
  return (
    <div className="rounded-xl border bg-card p-3">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search employees, IDs, designations..."
            className="h-10 pl-10"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:flex lg:shrink-0">
          <Select
            value={department}
            onValueChange={(value) =>
              onDepartmentChange(
                value ?? "All Departments",
              )
            }
          >
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue />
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

              <SelectItem value="Marketing">
                Marketing
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={employmentType}
            onValueChange={(value) =>
              onEmploymentTypeChange(
                value ?? "All Employment Types",
              )
            }
          >
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Employment Types">
                All Employment Types
              </SelectItem>

              <SelectItem value="Full Time">
                Full Time
              </SelectItem>

              <SelectItem value="Part Time">
                Part Time
              </SelectItem>

              <SelectItem value="Contract">
                Contract
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={status}
            onValueChange={(value) =>
              onStatusChange(
                value ?? "All Status",
              )
            }
          >
            <SelectTrigger className="w-full sm:w-44">
              <SlidersHorizontal className="mr-2 h-4 w-4 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Status">
                All Status
              </SelectItem>

              <SelectItem value="Active">
                Active
              </SelectItem>

              <SelectItem value="Probation">
                Probation
              </SelectItem>

              <SelectItem value="Notice Period">
                Notice Period
              </SelectItem>

              <SelectItem value="Inactive">
                Inactive
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}