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

interface DocumentToolbarProps {
  search: string;
  onSearchChange: (
    value: string,
  ) => void;

  category: string;
  onCategoryChange: (
    value: string,
  ) => void;

  status: string;
  onStatusChange: (
    value: string,
  ) => void;
}

export function DocumentToolbar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
}: DocumentToolbarProps) {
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
            placeholder="Search documents, owners, file names..."
            className="h-10 pl-10"
          />
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:flex">
          <Select
            value={category}
            onValueChange={(value) =>
              onCategoryChange(
                value ?? "All Categories",
              )
            }
          >
            <SelectTrigger className="w-full sm:w-52">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Categories">
                All Categories
              </SelectItem>

              <SelectItem value="Employee Documents">
                Employee Documents
              </SelectItem>

              <SelectItem value="Company Policies">
                Company Policies
              </SelectItem>

              <SelectItem value="Project Files">
                Project Files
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

              <SelectItem value="Archived">
                Archived
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}