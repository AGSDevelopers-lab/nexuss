"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  DesignationDetailsSheet,
  DesignationDialog,
  DesignationHeader,
  DesignationSummary,
  DesignationTable,
  DesignationToolbar,
} from "./components";

import {
  designations as initialDesignations,
} from "./constants/designations";

import type { Designation } from "./types/designation";

export default function DesignationsPage() {
  const [
    designationList,
    setDesignationList,
  ] = useState<Designation[]>(
    initialDesignations,
  );

  const [search, setSearch] =
    useState("");

  const [department, setDepartment] =
    useState("All Departments");

  const [level, setLevel] =
    useState("All Levels");

  const [status, setStatus] =
    useState("All Status");

  const [
    selectedDesignation,
    setSelectedDesignation,
  ] = useState<Designation | null>(
    null,
  );

  const [
    editingDesignation,
    setEditingDesignation,
  ] = useState<Designation | null>(
    null,
  );

  const [
    detailsOpen,
    setDetailsOpen,
  ] = useState(false);

  const [
    designationDialogOpen,
    setDesignationDialogOpen,
  ] = useState(false);

  const filteredDesignations =
    useMemo(() => {
      const query =
        search
          .toLowerCase()
          .trim();

      return designationList.filter(
        (designation) => {
          const matchesSearch =
            !query ||
            designation.title
              .toLowerCase()
              .includes(query) ||
            designation.department
              .toLowerCase()
              .includes(query) ||
            designation.level
              .toLowerCase()
              .includes(query);

          const matchesDepartment =
            department ===
              "All Departments" ||
            designation.department ===
              department;

          const matchesLevel =
            level === "All Levels" ||
            designation.level ===
              level;

          const matchesStatus =
            status === "All Status" ||
            designation.status ===
              status;

          return (
            matchesSearch &&
            matchesDepartment &&
            matchesLevel &&
            matchesStatus
          );
        },
      );
    }, [
      designationList,
      search,
      department,
      level,
      status,
    ]);

  const totalEmployees =
    designationList.reduce(
      (total, designation) =>
        total + designation.employees,
      0,
    );

  const activeDesignations =
    designationList.filter(
      (designation) =>
        designation.status ===
        "Active",
    ).length;

  const departmentCount =
    new Set(
      designationList.map(
        (designation) =>
          designation.department,
      ),
    ).size;

  const handleCreateDesignation =
    () => {
      setEditingDesignation(null);
      setDesignationDialogOpen(
        true,
      );
    };

  const handleView = (
    designation: Designation,
  ) => {
    setSelectedDesignation(
      designation,
    );

    setDetailsOpen(true);
  };

  const handleEdit = (
    designation: Designation,
  ) => {
    setEditingDesignation(
      designation,
    );

    setDesignationDialogOpen(
      true,
    );
  };

  const handleSave = (
    updatedDesignation: Designation,
  ) => {
    setDesignationList(
      (currentDesignations) => {
        const exists =
          currentDesignations.some(
            (designation) =>
              designation.id ===
              updatedDesignation.id,
          );

        if (exists) {
          return currentDesignations.map(
            (designation) =>
              designation.id ===
              updatedDesignation.id
                ? updatedDesignation
                : designation,
          );
        }

        return [
          ...currentDesignations,
          updatedDesignation,
        ];
      },
    );

    setSelectedDesignation(
      (current) =>
        current?.id ===
        updatedDesignation.id
          ? updatedDesignation
          : current,
    );

    setEditingDesignation(null);
    setDesignationDialogOpen(
      false,
    );
  };

  const handleDelete = (
    designation: Designation,
  ) => {
    const confirmed =
      window.confirm(
        `Delete "${designation.title}"?\n\nThis action cannot be undone.`,
      );

    if (!confirmed) {
      return;
    }

    setDesignationList(
      (currentDesignations) =>
        currentDesignations.filter(
          (item) =>
            item.id !==
            designation.id,
        ),
    );

    if (
      selectedDesignation?.id ===
      designation.id
    ) {
      setSelectedDesignation(null);
      setDetailsOpen(false);
    }

    if (
      editingDesignation?.id ===
      designation.id
    ) {
      setEditingDesignation(null);
      setDesignationDialogOpen(
        false,
      );
    }
  };

  return (
    <main className="space-y-7">
      <DesignationHeader
        title="Designations"
        description="Manage job titles, grades and organizational hierarchy."
        onCreateDesignation={
          handleCreateDesignation
        }
      />

      <DesignationSummary
        total={designationList.length}
        active={activeDesignations}
        employees={totalEmployees}
        departments={departmentCount}
      />

      <DesignationToolbar
        search={search}
        onSearchChange={setSearch}
        department={department}
        onDepartmentChange={
          setDepartment
        }
        level={level}
        onLevelChange={setLevel}
        status={status}
        onStatusChange={setStatus}
      />

      <DesignationTable
        designations={
          filteredDesignations
        }
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <DesignationDetailsSheet
        designation={
          selectedDesignation
        }
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />

      <DesignationDialog
        designation={
          editingDesignation
        }
        open={
          designationDialogOpen
        }
        onOpenChange={(open) => {
          setDesignationDialogOpen(
            open,
          );

          if (!open) {
            setEditingDesignation(
              null,
            );
          }
        }}
        onSave={handleSave}
      />
    </main>
  );
}