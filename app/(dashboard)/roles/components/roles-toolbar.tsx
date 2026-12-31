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

interface RolesToolbarProps {
  search: string;

  onSearchChange: (
    value: string,
  ) => void;

  type: string;

  onTypeChange: (
    value: string,
  ) => void;

  status: string;

  onStatusChange: (
    value: string,
  ) => void;
}

export function RolesToolbar({
  search,
  onSearchChange,
  type,
  onTypeChange,
  status,
  onStatusChange,
}: RolesToolbarProps) {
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
            placeholder="Search roles..."
            className="h-10 pl-10"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:shrink-0">
          <Select
            value={type}
            items={{
              "All Types": "All Types",
              System: "System Roles",
              Custom: "Custom Roles",
            }}
            onValueChange={(value) =>
              onTypeChange(
                value ?? "All Types",
              )
            }
          >
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Types">
                All Types
              </SelectItem>

              <SelectItem value="System">
                System Roles
              </SelectItem>

              <SelectItem value="Custom">
                Custom Roles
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