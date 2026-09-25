"use client";

import { useMemo, useState } from "react";

import {
  AttendanceAnalytics,
  AttendanceDetailsDialog,
  AttendanceDialog,
  AttendanceExceptionReports,
  AttendanceHeader,
  AttendanceHeatmap,
  AttendanceOverview,
  AttendanceOvertime,
  AttendanceShiftManagement,
  AttendanceSummary,
  AttendanceTable,
  AttendanceToolbar,
} from "./components";

import {
  attendanceRecords as initialAttendanceRecords,
  attendanceShifts as initialAttendanceShifts,
} from "./constants/attendance";

import type {
  AttendanceRecord,
  AttendanceShift,
} from "./types/attendance";

export default function AttendancePage() {
  // ---------------------------------------------------------------------------
  // Attendance data
  // ---------------------------------------------------------------------------

  const [records, setRecords] =
    useState<AttendanceRecord[]>(
      initialAttendanceRecords,
    );

  const [shifts, setShifts] =
    useState<AttendanceShift[]>(
      initialAttendanceShifts,
    );

  // ---------------------------------------------------------------------------
  // Filters
  // ---------------------------------------------------------------------------

  const [search, setSearch] =
    useState("");

  const [period, setPeriod] =
    useState("today");

  const [department, setDepartment] =
    useState("All Departments");

  const [shift, setShift] =
    useState("All Shifts");

  const [status, setStatus] =
    useState("All Status");

  // ---------------------------------------------------------------------------
  // Dialog state
  // ---------------------------------------------------------------------------

  const [selectedRecord, setSelectedRecord] =
    useState<AttendanceRecord | null>(null);

  const [editingRecord, setEditingRecord] =
    useState<AttendanceRecord | null>(null);

  const [detailsOpen, setDetailsOpen] =
    useState(false);

  const [attendanceDialogOpen, setAttendanceDialogOpen] =
    useState(false);

  // ---------------------------------------------------------------------------
  // Filtered records
  // ---------------------------------------------------------------------------

  const filteredRecords = useMemo(() => {
    const searchValue =
      search.toLowerCase().trim();

    return records.filter((record) => {
      const matchesSearch =
        !searchValue ||
        record.employeeName
          .toLowerCase()
          .includes(searchValue) ||
        record.employeeId
          .toLowerCase()
          .includes(searchValue) ||
        record.department
          .toLowerCase()
          .includes(searchValue);

      const matchesDepartment =
        department === "All Departments" ||
        record.department === department;

      const matchesShift =
        shift === "All Shifts" ||
        record.shift === shift;

      const matchesStatus =
        status === "All Status" ||
        record.status === status;

      // Current mock data represents the displayed attendance period.
      // Replace this with backend/date-range filtering once API data is connected.
      const matchesPeriod = true;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesShift &&
        matchesStatus &&
        matchesPeriod
      );
    });
  }, [
    records,
    search,
    period,
    department,
    shift,
    status,
  ]);

  // ---------------------------------------------------------------------------
  // Summary calculations
  // ---------------------------------------------------------------------------

  const present = records.filter(
    (record) =>
      record.status === "Present",
  ).length;

  const late = records.filter(
    (record) =>
      record.status === "Late",
  ).length;

  const onLeave = records.filter(
    (record) =>
      record.status === "On Leave",
  ).length;

  const absent = records.filter(
    (record) =>
      record.status === "Absent",
  ).length;

  const totalEmployees =
    records.length;

  const attendancePercentage =
    totalEmployees > 0
      ? Math.round(
          ((present + late) /
            totalEmployees) *
            100,
        )
      : 0;

  const overtimeHours =
    records.reduce(
      (total, record) => {
        if (
          !record.overtimeHours ||
          record.overtimeHours === "--"
        ) {
          return total;
        }

        const match =
          record.overtimeHours.match(
            /(\d+)h(?:\s*(\d+)m)?/i,
          );

        if (!match) {
          return total;
        }

        const hours = Number(
          match[1] ?? 0,
        );

        const minutes = Number(
          match[2] ?? 0,
        );

        return (
          total +
          hours +
          minutes / 60
        );
      },
      0,
    );

  // ---------------------------------------------------------------------------
  // Export
  // ---------------------------------------------------------------------------

  const handleExport = () => {
    const headers = [
      "Employee ID",
      "Employee",
      "Department",
      "Shift",
      "Date",
      "Check In",
      "Check Out",
      "Working Hours",
      "Overtime",
      "Late Minutes",
      "Early Exit Minutes",
      "Status",
      "Correction Status",
    ];

    const rows = filteredRecords.map(
      (record) => [
        record.employeeId,
        record.employeeName,
        record.department,
        record.shift,
        record.date,
        record.checkIn,
        record.checkOut,
        record.workingHours,
        record.overtimeHours,
        record.lateMinutes,
        record.earlyExitMinutes,
        record.status,
        record.correctionStatus,
      ],
    );

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value).replaceAll(
                '"',
                '""',
              )}"`,
          )
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `attendance-${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // ---------------------------------------------------------------------------
  // Shift management
  // ---------------------------------------------------------------------------

  const handleSaveShift = (
    updatedShift: AttendanceShift,
  ) => {
    setShifts((currentShifts) => {
      const exists =
        currentShifts.some(
          (shiftItem) =>
            shiftItem.id ===
            updatedShift.id,
        );

      if (!exists) {
        return [
          ...currentShifts,
          updatedShift,
        ];
      }

      return currentShifts.map(
        (shiftItem) =>
          shiftItem.id ===
          updatedShift.id
            ? updatedShift
            : shiftItem,
      );
    });
  };

  const handleToggleShiftStatus = (
    shiftItem: AttendanceShift,
  ) => {
    setShifts((currentShifts) =>
      currentShifts.map(
        (currentShift) =>
          currentShift.id ===
          shiftItem.id
            ? {
                ...currentShift,
                status:
                  currentShift.status ===
                  "Active"
                    ? "Inactive"
                    : "Active",
              }
            : currentShift,
      ),
    );
  };

  const handleManageShifts = () => {
    document
      .getElementById(
        "attendance-shift-management",
      )
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  // ---------------------------------------------------------------------------
  // Create
  // ---------------------------------------------------------------------------

  const handleMarkAttendance = () => {
    setEditingRecord(null);
    setAttendanceDialogOpen(true);
  };

  // ---------------------------------------------------------------------------
  // View
  // ---------------------------------------------------------------------------

  const handleView = (
    record: AttendanceRecord,
  ) => {
    setSelectedRecord(record);
    setDetailsOpen(true);
  };

  // ---------------------------------------------------------------------------
  // Edit
  // ---------------------------------------------------------------------------

  const handleEdit = (
    record: AttendanceRecord,
  ) => {
    setEditingRecord(record);
    setAttendanceDialogOpen(true);
  };

  // ---------------------------------------------------------------------------
  // Save
  // ---------------------------------------------------------------------------

  const handleSaveAttendance = (
    updatedRecord: AttendanceRecord,
  ) => {
    setRecords((currentRecords) => {
      const exists = currentRecords.some(
        (record) =>
          record.id === updatedRecord.id,
      );

      if (exists) {
        return currentRecords.map(
          (record) =>
            record.id ===
            updatedRecord.id
              ? updatedRecord
              : record,
        );
      }

      return [
        ...currentRecords,
        updatedRecord,
      ];
    });

    setSelectedRecord((current) =>
      current?.id === updatedRecord.id
        ? updatedRecord
        : current,
    );

    setEditingRecord(null);
    setAttendanceDialogOpen(false);
  };

  // ---------------------------------------------------------------------------
  // Delete
  // ---------------------------------------------------------------------------

  const handleDelete = (
    record: AttendanceRecord,
  ) => {
    const confirmed =
      window.confirm(
        `Delete the attendance record for ${record.employeeName}?\n\nThis action cannot be undone.`,
      );

    if (!confirmed) {
      return;
    }

    setRecords((currentRecords) =>
      currentRecords.filter(
        (item) =>
          item.id !== record.id,
      ),
    );

    if (
      selectedRecord?.id === record.id
    ) {
      setSelectedRecord(null);
      setDetailsOpen(false);
    }

    if (
      editingRecord?.id === record.id
    ) {
      setEditingRecord(null);
      setAttendanceDialogOpen(false);
    }
  };

  // ---------------------------------------------------------------------------
  // Correction
  // ---------------------------------------------------------------------------

  const handleCorrection = (
    record: AttendanceRecord,
  ) => {
    setRecords((currentRecords) =>
      currentRecords.map((item) =>
        item.id === record.id
          ? {
              ...item,
              correctionStatus:
                "Pending",
            }
          : item,
      ),
    );

    setSelectedRecord((current) =>
      current?.id === record.id
        ? {
            ...current,
            correctionStatus:
              "Pending",
          }
        : current,
    );
  };

  return (
    <main className="space-y-7">
      <AttendanceHeader
        title="Attendance"
        description="Monitor employee attendance, working hours, shifts and attendance patterns."
        onExport={handleExport}
        onMarkAttendance={
          handleMarkAttendance
        }
        onManageShifts={
          handleManageShifts
        }
      />

      <AttendanceSummary
        present={present}
        late={late}
        onLeave={onLeave}
        absent={absent}
        overtimeHours={Number(
          overtimeHours.toFixed(1),
        )}
        attendancePercentage={
          attendancePercentage
        }
      />

      <AttendanceToolbar
        search={search}
        onSearchChange={setSearch}
        period={period}
        onPeriodChange={setPeriod}
        department={department}
        onDepartmentChange={
          setDepartment
        }
        shift={shift}
        onShiftChange={setShift}
        status={status}
        onStatusChange={setStatus}
      />

      <AttendanceOverview
        present={present}
        late={late}
        absent={absent}
        onLeave={onLeave}
        attendancePercentage={
          attendancePercentage
        }
      />

      <AttendanceTable
        records={filteredRecords}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCorrection={
          handleCorrection
        }
      />

      <AttendanceHeatmap />

      <div
        id="attendance-shift-management"
        className="scroll-mt-6"
      >
        <AttendanceShiftManagement
          shifts={shifts}
          onSave={handleSaveShift}
          onToggleStatus={
            handleToggleShiftStatus
          }
          onAdd={() => undefined}
        />
      </div>

      <AttendanceOvertime
        records={records}
      />

      <AttendanceExceptionReports
        records={records}
      />

      <AttendanceAnalytics
        records={records}
      />

      <AttendanceDetailsDialog
        record={selectedRecord}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />

      <AttendanceDialog
        open={attendanceDialogOpen}
        onOpenChange={(open) => {
          setAttendanceDialogOpen(open);

          if (!open) {
            setEditingRecord(null);
          }
        }}
        record={editingRecord}
        onSave={handleSaveAttendance}
      />
    </main>
  );
}