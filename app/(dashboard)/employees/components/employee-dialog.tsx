"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function EmployeeDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        render={
          <Button>
            <UserPlus className="mr-2 h-4 w-4" />
            Add Employee
          </Button>
        }
      />

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>
            Add Employee
          </DialogTitle>

          <DialogDescription>
            Enter employee information.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4 md:grid-cols-2">

          <div className="space-y-2">
            <Label>First Name</Label>
            <Input placeholder="Arjun" />
          </div>

          <div className="space-y-2">
            <Label>Last Name</Label>
            <Input placeholder="Mehta" />
          </div>

          <div className="space-y-2">
            <Label>Email</Label>
            <Input placeholder="arjun@company.com" />
          </div>

          <div className="space-y-2">
            <Label>Employee ID</Label>
            <Input placeholder="EMP-1001" />
          </div>

          <div className="space-y-2">
            <Label>Department</Label>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select Department" />
              </SelectTrigger>

              <SelectContent>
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
          </div>

          <div className="space-y-2">
            <Label>Designation</Label>
            <Input placeholder="Senior Software Engineer" />
          </div>

          <div className="space-y-2">
            <Label>Reporting Manager</Label>
            <Input placeholder="Rahul Verma" />
          </div>

          <div className="space-y-2">
            <Label>Work Location</Label>
            <Input placeholder="Kolkata" />
          </div>

          <div className="space-y-2">
            <Label>Employment Type</Label>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Employment Type" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="full-time">
                  Full Time
                </SelectItem>

                <SelectItem value="part-time">
                  Part Time
                </SelectItem>

                <SelectItem value="contract">
                  Contract
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Join Date</Label>
            <Input type="date" />
          </div>

        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>

          <Button>
            Create Employee
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}