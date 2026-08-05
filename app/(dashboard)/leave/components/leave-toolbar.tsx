import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { LeaveDialog } from "./leave-dialog";

export function LeaveToolbar() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-4 md:flex-row">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search leave requests..."
            className="pl-10"
          />
        </div>

        <Select defaultValue="all">
          <SelectTrigger className="w-full md:w-44">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Types
            </SelectItem>

            <SelectItem value="casual">
              Casual
            </SelectItem>

            <SelectItem value="sick">
              Sick
            </SelectItem>

            <SelectItem value="earned">
              Earned
            </SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="pending">
          <SelectTrigger className="w-full md:w-44">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Status
            </SelectItem>

            <SelectItem value="pending">
              Pending
            </SelectItem>

            <SelectItem value="approved">
              Approved
            </SelectItem>

            <SelectItem value="rejected">
              Rejected
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <LeaveDialog />
    </div>
  );
}