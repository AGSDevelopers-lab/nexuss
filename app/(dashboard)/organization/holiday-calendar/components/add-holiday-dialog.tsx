"use client";

import {
  useState,
} from "react";

import {
  CalendarPlus,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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

import {
  formatDisplayDate,
  toIsoDateString,
} from "@/lib/date-utils";

import type {
  Holiday,
  HolidayType,
} from "../types/holiday";

interface AddHolidayDialogProps {
  open: boolean;
  onOpenChange: (
    open: boolean,
  ) => void;

  holiday?: Holiday | null;

  onSave: (
    holiday: Holiday,
  ) => void;
}

function toInputDate(date: string) {
  return toIsoDateString(date);
}

function formatHolidayDate(value: string) {
  return formatDisplayDate(value);
}

function getDayName(
  value: string,
) {
  const date = new Date(
    `${value}T00:00:00`,
  );

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString(
    "en-US",
    {
      weekday: "long",
    },
  );
}

export function AddHolidayDialog(props: AddHolidayDialogProps) {
  return (
    <AddHolidayDialogInner
      key={props.open ? (props.holiday?.id ?? "new") : "closed"}
      {...props}
    />
  );
}

function AddHolidayDialogInner({
  open,
  onOpenChange,
  holiday,
  onSave,
}: AddHolidayDialogProps) {
  const isEditing =
    Boolean(holiday);

  const [name, setName] =
    useState(holiday?.name ?? "");

  const [date, setDate] =
    useState(holiday ? toInputDate(holiday.date) : "");

  const [type, setType] =
    useState<HolidayType>(
      holiday?.type ?? "Public",
    );

  const [region, setRegion] =
    useState(holiday?.region ?? "All Locations");

  const handleSave = () => {
    if (
      !name.trim() ||
      !date
    ) {
      return;
    }

    const updatedHoliday: Holiday = {
      id:
        holiday?.id ??
        `holiday-${Date.now()}`,

      name: name.trim(),

      date: formatHolidayDate(
        date,
      ),

      day: getDayName(date),

      type,

      region:
        region.trim() ||
        "All Locations",

      status:
        holiday?.status ??
        "Active",
    };

    onSave(updatedHoliday);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CalendarPlus className="h-4 w-4" />
            </div>

            <div>
              <DialogTitle>
                {isEditing
                  ? "Edit Holiday"
                  : "Add Holiday"}
              </DialogTitle>

              <DialogDescription>
                {isEditing
                  ? "Update the holiday details."
                  : "Create a new holiday for your organization."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="space-y-2">
            <Label htmlFor="holidayName">
              Holiday Name
            </Label>

            <Input
              id="holidayName"
              value={name}
              onChange={(event) =>
                setName(
                  event.target.value,
                )
              }
              placeholder="Republic Day"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="holidayDate">
                Date
              </Label>

              <Input
                id="holidayDate"
                type="date"
                value={date}
                onChange={(event) =>
                  setDate(
                    event.target.value,
                  )
                }
              />
            </div>

            <div className="space-y-2">
              <Label>
                Holiday Type
              </Label>

              <Select
                value={type}
                onValueChange={(value) =>
                  setType(
                    value as HolidayType,
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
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

          <div className="space-y-2">
            <Label htmlFor="holidayRegion">
              Region
            </Label>

            <Input
              id="holidayRegion"
              value={region}
              onChange={(event) =>
                setRegion(
                  event.target.value,
                )
              }
              placeholder="India / Global / All Locations"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              onOpenChange(false)
            }
          >
            Cancel
          </Button>

          <Button
            type="button"
            disabled={
              !name.trim() ||
              !date
            }
            onClick={handleSave}
          >
            <CalendarPlus className="mr-2 h-4 w-4" />

            {isEditing
              ? "Save Changes"
              : "Save Holiday"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}