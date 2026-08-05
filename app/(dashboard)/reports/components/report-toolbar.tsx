import { Search, FileText } from "lucide-react";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ReportDialog } from "./report-dialog";

export function ReportToolbar() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-4 md:flex-row">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search reports..."
            className="pl-10"
          />
        </div>

        <Select defaultValue="all">
          <SelectTrigger className="w-full md:w-44">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Categories
            </SelectItem>

            <SelectItem value="attendance">
              Attendance
            </SelectItem>

            <SelectItem value="leave">
              Leave
            </SelectItem>

            <SelectItem value="employee">
              Employee
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ReportDialog />
    </div>
  );
}