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

interface DepartmentsToolbarProps {
  search: string;

  onSearchChange: (value: string) => void;

  status: string;

  onStatusChange: (value: string) => void;
}

export function DepartmentsToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
}: DepartmentsToolbarProps) {
  return (
    <div className="space-y-3">
      <div className="relative w-full">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          onChange={(event) =>
            onSearchChange(
              event.target.value,
            )
          }
          placeholder="Search departments, heads, locations..."
          className="h-10 pl-10"
        />
      </div>

      <div className="flex flex-wrap gap-2 rounded-xl border bg-card p-3">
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
  );
}