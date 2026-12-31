"use client";

import { useState } from "react";
import { FilePlus2 } from "lucide-react";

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
import { Checkbox } from "@/components/ui/checkbox";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ReportDialogProps {
  onGenerate?: (data: {
    name: string;
    category: string;
    format: "PDF" | "Excel";
    fromDate?: string;
    toDate?: string;
  }) => void;

  onSchedule?: (data: {
    name: string;
    category: string;
    format: "PDF" | "Excel";
    fromDate?: string;
    toDate?: string;
    frequency: string;
    day: string;
    time: string;
    recipient: string;
  }) => void;
}

export function ReportDialog({
  onGenerate,
  onSchedule,
}: ReportDialogProps) {
  const [open, setOpen] = useState(false);

  const [reportType, setReportType] =
    useState("Attendance");

  const [format, setFormat] =
    useState<"PDF" | "Excel">("PDF");

  const [name, setName] = useState("");

  const [fromDate, setFromDate] = useState("");

  const [toDate, setToDate] = useState("");

  const [scheduleEnabled, setScheduleEnabled] =
    useState(false);

  const [frequency, setFrequency] =
    useState("Weekly");

  const [day, setDay] =
    useState("Monday");

  const [time, setTime] =
    useState("09:00");

  const [recipient, setRecipient] =
    useState("HR Team");

  const [fields, setFields] = useState({
    summary: true,
    trends: true,
    breakdown: false,
    details: false,
  });

  const toggleField = (
    field: keyof typeof fields
  ) => {
    setFields((current) => ({
      ...current,
      [field]: !current[field],
    }));
  };

  const hasInvalidRange = Boolean(
    fromDate && toDate && toDate < fromDate,
  );

  const resetForm = () => {
    setName("");
    setFromDate("");
    setToDate("");
    setReportType("Attendance");
    setFormat("PDF");
    setScheduleEnabled(false);
    setFrequency("Weekly");
    setDay("Monday");
    setTime("09:00");
    setRecipient("HR Team");
  };

  const handleSubmit = () => {
    if (hasInvalidRange) {
      return;
    }

    const generatedName =
      name.trim() ||
      `${reportType} Report`;

    if (scheduleEnabled) {
      onSchedule?.({
        name: generatedName,
        category: reportType,
        format,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        frequency,
        day,
        time,
        recipient,
      });
    } else {
      onGenerate?.({
        name: generatedName,
        category: reportType,
        format,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
      });
    }

    resetForm();
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        render={
          <Button>
            <FilePlus2 className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        }
      />

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {scheduleEnabled
              ? "Schedule Report"
              : "Generate Report"}
          </DialogTitle>

          <DialogDescription>
            {scheduleEnabled
              ? "Configure when this report should be generated and delivered."
              : "Configure the report type, data and export format."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4">
          {/* Report Name */}
          <div className="space-y-2">
            <Label htmlFor="report-name">
              Report Name
            </Label>

            <Input
              id="report-name"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="e.g. August Attendance Report"
            />
          </div>

          {/* Report Type */}
          <div className="space-y-2">
            <Label>
              Report Type
            </Label>

            <Select
              value={reportType}
              items={{
                Attendance: "Attendance",
                Leave: "Leave",
                Department: "Department",
                "Employee Productivity": "Employee Productivity",
                "Project Performance": "Project Performance",
                Custom: "Custom Report",
              }}
              onValueChange={(value) =>
                value !== null && setReportType(value)
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Attendance">
                  Attendance
                </SelectItem>

                <SelectItem value="Leave">
                  Leave
                </SelectItem>

                <SelectItem value="Department">
                  Department
                </SelectItem>

                <SelectItem value="Employee Productivity">
                  Employee Productivity
                </SelectItem>

                <SelectItem value="Project Performance">
                  Project Performance
                </SelectItem>

                <SelectItem value="Custom">
                  Custom Report
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Range */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>
                From
              </Label>

              <Input
                type="date"
                value={fromDate}
                onChange={(event) =>
                  setFromDate(event.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>
                To
              </Label>

              <Input
                type="date"
                value={toDate}
                min={fromDate || undefined}
                onChange={(event) =>
                  setToDate(event.target.value)
                }
              />
            </div>

            {hasInvalidRange && (
              <p className="text-xs text-destructive md:col-span-2">
                End date must be on or after start date.
              </p>
            )}
          </div>

          {/* Report Data */}
          <div className="space-y-3">
            <Label>
              Report Data
            </Label>

            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  ["summary", "Summary"],
                  ["trends", "Trends"],
                  ["breakdown", "Department Breakdown"],
                  ["details", "Detailed Records"],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-center gap-3 rounded-lg border p-3"
                >
                  <Checkbox
                    checked={fields[key]}
                    onCheckedChange={() =>
                      toggleField(key)
                    }
                  />

                  <span className="text-sm">
                    {label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Export Format */}
          <div className="space-y-2">
            <Label>
              Export Format
            </Label>

            <Select
              value={format}
              onValueChange={(value) =>
                setFormat(
                  value as "PDF" | "Excel"
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="PDF">
                  PDF
                </SelectItem>

                <SelectItem value="Excel">
                  Excel
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Schedule */}
          <div className="rounded-lg border">
            <label className="flex cursor-pointer items-start gap-3 p-4">
              <Checkbox
                checked={scheduleEnabled}
                onCheckedChange={(checked) =>
                  setScheduleEnabled(
                    checked === true
                  )
                }
              />

              <div>
                <p className="text-sm font-medium">
                  Schedule this report
                </p>

                <p className="text-sm text-muted-foreground">
                  Automatically generate and deliver this
                  report on a recurring schedule.
                </p>
              </div>
            </label>

            {scheduleEnabled && (
              <div className="border-t p-4">
                <div className="grid gap-4 md:grid-cols-2">
                  {/* Frequency */}
                  <div className="space-y-2">
                    <Label>
                      Frequency
                    </Label>

                    <Select
                      value={frequency}
                      onValueChange={(value) => value && setFrequency(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="Daily">
                          Daily
                        </SelectItem>

                        <SelectItem value="Weekly">
                          Weekly
                        </SelectItem>

                        <SelectItem value="Monthly">
                          Monthly
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Day */}
                  <div className="space-y-2">
                    <Label>
                      Day
                    </Label>

                    <Select
                      value={day}
                      onValueChange={(value) => value && setDay(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="Monday">
                          Monday
                        </SelectItem>

                        <SelectItem value="Tuesday">
                          Tuesday
                        </SelectItem>

                        <SelectItem value="Wednesday">
                          Wednesday
                        </SelectItem>

                        <SelectItem value="Thursday">
                          Thursday
                        </SelectItem>

                        <SelectItem value="Friday">
                          Friday
                        </SelectItem>

                        <SelectItem value="Saturday">
                          Saturday
                        </SelectItem>

                        <SelectItem value="Sunday">
                          Sunday
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <Label>
                      Time
                    </Label>

                    <Input
                      type="time"
                      value={time}
                      onChange={(event) =>
                        setTime(event.target.value)
                      }
                    />
                  </div>

                  {/* Recipients */}
                  <div className="space-y-2">
                    <Label>
                      Recipients
                    </Label>

                    <Select
                      value={recipient}
                      onValueChange={(value) => value && setRecipient(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="HR Team">
                          HR Team
                        </SelectItem>

                        <SelectItem value="Managers">
                          Managers
                        </SelectItem>

                        <SelectItem value="Administrators">
                          Administrators
                        </SelectItem>

                        <SelectItem value="Management">
                          Management
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Custom Report */}
          {reportType === "Custom" && (
            <div className="rounded-lg border border-dashed p-4">
              <p className="text-sm font-medium">
                Custom Report Builder
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Select the report data above to build a
                customized report.
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>

          <Button
            disabled={hasInvalidRange}
            onClick={handleSubmit}
          >
            {scheduleEnabled
              ? "Schedule Report"
              : "Generate"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}