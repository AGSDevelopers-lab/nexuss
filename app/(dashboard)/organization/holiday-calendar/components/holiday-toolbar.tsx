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

interface HolidayToolbarProps {
  search: string;
  onSearchChange: (
    value: string,
  ) => void;

  year: string;
  onYearChange: (
    value: string,
  ) => void;

  type: string;
  onTypeChange: (
    value: string,
  ) => void;
}

export function HolidayToolbar({
  search,
  onSearchChange,
  year,
  onYearChange,
  type,
  onTypeChange,
}: HolidayToolbarProps) {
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
            placeholder="Search holidays, regions..."
            className="h-10 pl-10"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:shrink-0">
          <Select
            value={year}
            onValueChange={(value) =>
              onYearChange(
                value ?? "2026",
              )
            }
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="2025">
                2025
              </SelectItem>

              <SelectItem value="2026">
                2026
              </SelectItem>

              <SelectItem value="2027">
                2027
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={type}
            onValueChange={(value) =>
              onTypeChange(
                value ?? "All Types",
              )
            }
          >
            <SelectTrigger className="w-full sm:w-44">
              <SlidersHorizontal className="mr-2 h-4 w-4 text-muted-foreground" />

              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Types">
                All Types
              </SelectItem>

              <SelectItem value="Public">
                Public
              </SelectItem>

              <SelectItem value="National">
                National
              </SelectItem>

              <SelectItem value="Festival">
                Festival
              </SelectItem>

              <SelectItem value="Company">
                Company
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}