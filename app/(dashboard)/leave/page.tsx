"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  LeaveAnalytics,
  LeaveCalendar,
  LeaveDetailsDialog,
  LeaveDialog,
  LeaveHeader,
  LeaveSummary,
  LeaveTable,
  LeaveToolbar,
} from "./components";

import {
  leaveRequests as initialLeaveRequests,
} from "./constants/leave";

import type {
  LeaveRequest,
} from "./types/leave";

export default function LeavePage() {
  const [
    leaveRequests,
    setLeaveRequests,
  ] = useState<LeaveRequest[]>(
    initialLeaveRequests,
  );

  const [search, setSearch] =
    useState("");

  const [type, setType] =
    useState("All Types");

  const [status, setStatus] =
    useState("All Status");

  const [department, setDepartment] =
    useState("All Departments");

  const [
    selectedLeave,
    setSelectedLeave,
  ] = useState<LeaveRequest | null>(
    null,
  );

  const [
    leaveDialogOpen,
    setLeaveDialogOpen,
  ] = useState(false);

  const [
    viewingLeave,
    setViewingLeave,
  ] = useState<LeaveRequest | null>(
    null,
  );

  const [
    detailsDialogOpen,
    setDetailsDialogOpen,
  ] = useState(false);

  // ---------------------------------------------------------------------------
  // Filtering
  // ---------------------------------------------------------------------------

  const filteredRequests = useMemo(() => {
    const query =
      search.toLowerCase().trim();

    return leaveRequests.filter(
      (leave) => {
        const matchesSearch =
          !query ||
          leave.employeeName
            .toLowerCase()
            .includes(query) ||
          leave.employeeId
            .toLowerCase()
            .includes(query) ||
          leave.leaveType
            .toLowerCase()
            .includes(query);

        const matchesType =
          type === "All Types" ||
          leave.leaveType === type;

        const matchesStatus =
          status === "All Status" ||
          leave.status === status;

        const matchesDepartment =
          department ===
            "All Departments" ||
          leave.department ===
            department;

        return (
          matchesSearch &&
          matchesType &&
          matchesStatus &&
          matchesDepartment
        );
      },
    );
  }, [
    leaveRequests,
    search,
    type,
    status,
    department,
  ]);

  // ---------------------------------------------------------------------------
  // Summary
  // ---------------------------------------------------------------------------

  const pendingRequests =
    leaveRequests.filter(
      (leave) =>
        leave.status === "Pending",
    ).length;

  const approvedRequests =
    leaveRequests.filter(
      (leave) =>
        leave.status === "Approved",
    ).length;

  const totalLeaveDays =
    leaveRequests
      .filter(
        (leave) =>
          leave.status ===
          "Approved",
      )
      .reduce(
        (total, leave) =>
          total + leave.totalDays,
        0,
      );

  const employeesOnLeave =
    new Set(
      leaveRequests
        .filter(
          (leave) =>
            leave.status ===
            "Approved",
        )
        .filter((leave) => {
          return (
            leave.fromDate <=
              "2026-08-11" &&
            leave.toDate >=
              "2026-08-11"
          );
        })
        .map(
          (leave) =>
            leave.employeeId,
        ),
    ).size;

  // ---------------------------------------------------------------------------
  // Create / Edit
  // ---------------------------------------------------------------------------

  const handleCreateLeave = () => {
    setSelectedLeave(null);
    setLeaveDialogOpen(true);
  };

  const handleEditLeave = (
    leave: LeaveRequest,
  ) => {
    setSelectedLeave(leave);
    setLeaveDialogOpen(true);
  };

  const handleSaveLeave = (
    updatedLeave: LeaveRequest,
  ) => {
    setLeaveRequests(
      (current) => {
        const exists =
          current.some(
            (leave) =>
              leave.id ===
              updatedLeave.id,
          );

        if (exists) {
          return current.map(
            (leave) =>
              leave.id ===
              updatedLeave.id
                ? updatedLeave
                : leave,
          );
        }

        return [
          ...current,
          updatedLeave,
        ];
      },
    );

    setSelectedLeave(null);
    setLeaveDialogOpen(false);
  };

  // ---------------------------------------------------------------------------
  // Approve / Reject
  // ---------------------------------------------------------------------------

  const handleApprove = (
    leave: LeaveRequest,
  ) => {
    setLeaveRequests(
      (current) =>
        current.map((item) =>
          item.id === leave.id
            ? {
                ...item,
                status: "Approved",
                approvedBy: "Admin",
              }
            : item,
        ),
    );
  };

  const handleReject = (
    leave: LeaveRequest,
  ) => {
    const confirmed =
      window.confirm(
        `Reject the leave request from ${leave.employeeName}?`,
      );

    if (!confirmed) {
      return;
    }

    setLeaveRequests(
      (current) =>
        current.map((item) =>
          item.id === leave.id
            ? {
                ...item,
                status: "Rejected",
                approvedBy: "Admin",
              }
            : item,
        ),
    );
  };

  // ---------------------------------------------------------------------------
  // Delete
  // ---------------------------------------------------------------------------

  const handleDelete = (
    leave: LeaveRequest,
  ) => {
    const confirmed =
      window.confirm(
        `Delete the leave request from ${leave.employeeName}?\n\nThis action cannot be undone.`,
      );

    if (!confirmed) {
      return;
    }

    setLeaveRequests(
      (current) =>
        current.filter(
          (item) =>
            item.id !== leave.id,
        ),
    );
  };

  // ---------------------------------------------------------------------------
  // View
  // ---------------------------------------------------------------------------

  const handleView = (
    leave: LeaveRequest,
  ) => {
    setViewingLeave(leave);
    setDetailsDialogOpen(true);
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="space-y-7">
      <LeaveHeader
        title="Leave Management"
        description="Review employee leave requests, approvals, balances and company leave activity."
      />

      <LeaveSummary
        pending={pendingRequests}
        approved={approvedRequests}
        onLeave={employeesOnLeave}
        totalDays={totalLeaveDays}
      />

      <LeaveToolbar
        search={search}
        onSearchChange={setSearch}
        type={type}
        onTypeChange={(value) =>
          setType(
            value ?? "All Types",
          )
        }
        status={status}
        onStatusChange={(value) =>
          setStatus(
            value ?? "All Status",
          )
        }
        department={department}
        onDepartmentChange={(value) =>
          setDepartment(
            value ??
              "All Departments",
          )
        }
        onCreateLeave={
          handleCreateLeave
        }
      />

      <LeaveTable
        requests={filteredRequests}
        onView={handleView}
        onEdit={handleEditLeave}
        onApprove={handleApprove}
        onReject={handleReject}
        onDelete={handleDelete}
      />

      <LeaveCalendar
        requests={leaveRequests}
      />

      <LeaveAnalytics />

      <LeaveDialog
        leave={selectedLeave}
        open={leaveDialogOpen}
        onOpenChange={(open) => {
          setLeaveDialogOpen(open);

          if (!open) {
            setSelectedLeave(null);
          }
        }}
        onSave={handleSaveLeave}
      />

      <LeaveDetailsDialog
        leave={viewingLeave}
        open={detailsDialogOpen}
        onOpenChange={(open) => {
          setDetailsDialogOpen(open);
          if (!open) {
            setViewingLeave(null);
          }
        }}
      />
    </div>
  );
}