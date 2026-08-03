"use client";

import { useState } from "react";
import { CalendarPlus } from "lucide-react";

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

export function AddHolidayDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        render={
          <Button>
            <CalendarPlus className="mr-2 h-4 w-4" />
            Add Holiday
          </Button>
        }
        />

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add Holiday</DialogTitle>

          <DialogDescription>
            Create a new holiday for your organization.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="holidayName">
              Holiday Name
            </Label>

            <Input
              id="holidayName"
              placeholder="Enter holiday name"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Date</Label>

              <Input type="date" />
            </div>

            <div className="space-y-2">
              <Label>Holiday Type</Label>

              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="public">
                    Public
                  </SelectItem>

                  <SelectItem value="national">
                    National
                  </SelectItem>

                  <SelectItem value="festival">
                    Festival
                  </SelectItem>

                  <SelectItem value="company">
                    Company
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Region</Label>

            <Input placeholder="India / Global / All Locations" />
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
            <CalendarPlus className="mr-2 h-4 w-4" />
            Save Holiday
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}