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

interface DesignationToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;

  department: string;
  onDepartmentChange: (value: string) => void;

  level: string;
  onLevelChange: (value: string) => void;

  status: string;
  onStatusChange: (value: string) => void;
}

export function DesignationToolbar({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  level,
  onLevelChange,
  status,
  onStatusChange,
}: DesignationToolbarProps) {
  return (
    <div className="rounded-xl border bg-card p-3">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) =>
              onSearchChange(
                event.target.value,
              )
            }
            placeholder="Search designations, departments..."
            className="h-10 pl-10"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:flex lg:shrink-0">
          <Select
            value={department}
            onValueChange={(value) =>
              onDepartmentChange(
                value ??
                  "All Departments",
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
            value={level}
            onValueChange={(value) =>
              onLevelChange(
                value ?? "All Levels",
              )
            }
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Levels">
                All Levels
              </SelectItem>

              <SelectItem value="L1">
                L1
              </SelectItem>

              <SelectItem value="L2">
                L2
              </SelectItem>

              <SelectItem value="L3">
                L3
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
            <SelectTrigger className="w-full sm:w-40">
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