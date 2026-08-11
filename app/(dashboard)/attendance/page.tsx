"use client";

import { useMemo, useState } from "react";

import {
  AttendanceDetailsDialog,
  AttendanceHeader,
  AttendanceHeatmap,
  AttendanceOverview,
  AttendanceSummary,
  AttendanceTable,
  AttendanceToolbar,
} from "./components";

import { attendanceRecords } from "./constants/attendance";

import type { AttendanceRecord } from "./types/attendance";

export default function AttendancePage() {
  /* --------------------------------
     Filters
  -------------------------------- */

  const [search, setSearch] = useState("");

  const [period, setPeriod] = useState("today");

  const [department, setDepartment] =
    useState("All Departments");

  const [shift, setShift] =
    useState("All Shifts");

  const [status, setStatus] =
    useState("All Status");

  /* --------------------------------
     Dialog state
  -------------------------------- */

  const [selectedRecord, setSelectedRecord] =
    useState<AttendanceRecord | null>(null);

  const [editingRecord, setEditingRecord] =
    useState<AttendanceRecord | null>(null);

  const [detailsOpen, setDetailsOpen] =
    useState(false);

  const [attendanceDialogOpen, setAttendanceDialogOpen] =
    useState(false);

  /* --------------------------------
     Filtered records
  -------------------------------- */

  const filteredRecords = useMemo(() => {
    const searchValue = search
      .toLowerCase()
      .trim();

    return attendanceRecords.filter((record) => {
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

      /*
       * Period filtering can later be connected
       * to real attendance dates from the backend.
       *
       * For now the mock records represent the
       * current attendance dataset.
       */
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
    search,
    period,
    department,
    shift,
    status,
  ]);

  /* --------------------------------
     Summary calculations
  -------------------------------- */

  const present = attendanceRecords.filter(
    (record) =>
      record.status === "Present",
  ).length;

  const late = attendanceRecords.filter(
    (record) =>
      record.status === "Late",
  ).length;

  const onLeave = attendanceRecords.filter(
    (record) =>
      record.status === "On Leave",
  ).length;

  const absent = attendanceRecords.filter(
    (record) =>
      record.status === "Absent",
  ).length;

  const totalEmployees =
    present +
    late +
    onLeave +
    absent;

  const attendancePercentage =
    totalEmployees > 0
      ? Math.round(
          ((present + late) /
            totalEmployees) *
            100,
        )
      : 0;

  /* --------------------------------
     Overtime calculation
  -------------------------------- */

  const overtimeHours =
    attendanceRecords.reduce(
      (total, record) => {
        if (
          !record.overtimeHours ||
          record.overtimeHours === "--"
        ) {
          return total;
        }

        /*
         * Supports values such as:
         * "01h 30m"
         * "02h 00m"
         * "00h 00m"
         */

        const match =
          record.overtimeHours.match(
            /(\d+(?:\.\d+)?)h(?:\s*(\d+)m)?/i,
          );

        if (!match) {
          return total;
        }

        const hours = Number(match[1] ?? 0);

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

  /* --------------------------------
     Export
  -------------------------------- */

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
      "Status",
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
        record.status,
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

  /* --------------------------------
     Create attendance
  -------------------------------- */

  const handleMarkAttendance = () => {
    setEditingRecord(null);
    setAttendanceDialogOpen(true);
  };

  /* --------------------------------
     View
  -------------------------------- */

  const handleView = (
    record: AttendanceRecord,
  ) => {
    setSelectedRecord(record);
    setDetailsOpen(true);
  };

  /* --------------------------------
     Edit
  -------------------------------- */

  const handleEdit = (
    record: AttendanceRecord,
  ) => {
    setEditingRecord(record);
    setAttendanceDialogOpen(true);
  };

  /* --------------------------------
     Delete
  -------------------------------- */

  const handleDelete = (
    record: AttendanceRecord,
  ) => {
    console.log(
      "Delete attendance record:",
      record.id,
    );

    /*
     * Backend/API deletion will be connected here.
     */
  };

  /* --------------------------------
     Correction
  -------------------------------- */

  const handleCorrection = (
    record: AttendanceRecord,
  ) => {
    console.log(
      "Request attendance correction:",
      record.id,
    );

    /*
     * Correction workflow will be connected here.
     */
  };

  return (
    <main className="space-y-7">
      {/* Header */}

      <AttendanceHeader
        title="Attendance"
        description="Monitor employee attendance, working hours, shifts and attendance patterns."
        onExport={handleExport}
        onMarkAttendance={
          handleMarkAttendance
        }
      />

      {/* Summary cards */}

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

      {/* Search + filters */}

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

      {/* Overview */}

      <AttendanceOverview
        present={present}
        late={late}
        absent={absent}
        onLeave={onLeave}
        attendancePercentage={
          attendancePercentage
        }
      />

      {/* Attendance table */}

      <AttendanceTable
        records={filteredRecords}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCorrection={handleCorrection}
      />

      {/* Weekly heatmap */}

      <AttendanceHeatmap />

      {/* Attendance details */}

      <AttendanceDetailsDialog
        record={selectedRecord}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />

      {/*
        AttendanceDialog should be rendered here.

        If your current AttendanceDialog is still
        the old uncontrolled version, use:

        <AttendanceDialog />

        Once we convert it to a controlled dialog,
        use editingRecord and attendanceDialogOpen
        here.
      */}
    </main>
  );
}