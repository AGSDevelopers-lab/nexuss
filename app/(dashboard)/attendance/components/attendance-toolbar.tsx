import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { AttendanceDialog } from "./attendance-dialog";

export function AttendanceToolbar() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-4 md:flex-row">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search attendance..."
            className="pl-10"
          />
        </div>

        <Select defaultValue="today">
          <SelectTrigger className="w-full md:w-44">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="today">
              Today
            </SelectItem>

            <SelectItem value="week">
              This Week
            </SelectItem>

            <SelectItem value="month">
              This Month
            </SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="all">
          <SelectTrigger className="w-full md:w-44">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Status
            </SelectItem>

            <SelectItem value="present">
              Present
            </SelectItem>

            <SelectItem value="late">
              Late
            </SelectItem>

            <SelectItem value="leave">
              On Leave
            </SelectItem>

            <SelectItem value="absent">
              Absent
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <AttendanceDialog />
    </div>
  );
}