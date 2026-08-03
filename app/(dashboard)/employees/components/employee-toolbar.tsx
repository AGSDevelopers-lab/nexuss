import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { EmployeeDialog } from "./employee-dialog";

export function EmployeeToolbar() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-4 md:flex-row">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search employees..."
            className="pl-10"
          />
        </div>

        <Select defaultValue="all">
          <SelectTrigger className="w-full md:w-48">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Departments
            </SelectItem>

            <SelectItem value="engineering">
              Engineering
            </SelectItem>

            <SelectItem value="hr">
              Human Resources
            </SelectItem>

            <SelectItem value="finance">
              Finance
            </SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="active">
          <SelectTrigger className="w-full md:w-40">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Status
            </SelectItem>

            <SelectItem value="active">
              Active
            </SelectItem>

            <SelectItem value="probation">
              Probation
            </SelectItem>

            <SelectItem value="notice">
              Notice Period
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <EmployeeDialog />
    </div>
  );
}