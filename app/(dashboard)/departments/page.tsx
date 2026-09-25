"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  DepartmentDetailsDialog,
  DepartmentDialog,
  DepartmentSummary,
  DepartmentsHeader,
  DepartmentsTable,
  DepartmentsToolbar,
} from "./components";

import {
  departments as initialDepartments,
} from "./constants/departments";

import type { Department } from "./types/department";

export default function DepartmentsPage() {
  const [
    departmentList,
    setDepartmentList,
  ] = useState<Department[]>(
    initialDepartments,
  );

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("All Status");

  const [
    selectedDepartment,
    setSelectedDepartment,
  ] = useState<Department | null>(
    null,
  );

  const [
    editingDepartment,
    setEditingDepartment,
  ] = useState<Department | null>(
    null,
  );

  const [
    detailsOpen,
    setDetailsOpen,
  ] = useState(false);

  const [
    departmentDialogOpen,
    setDepartmentDialogOpen,
  ] = useState(false);

  const filteredDepartments =
    useMemo(() => {
      const query =
        search
          .toLowerCase()
          .trim();

      return departmentList.filter(
        (department) => {
          const matchesSearch =
            !query ||
            department.name
              .toLowerCase()
              .includes(query) ||
            department.code
              .toLowerCase()
              .includes(query) ||
            department.manager
              .toLowerCase()
              .includes(query) ||
            department.location
              .toLowerCase()
              .includes(query);

          const matchesStatus =
            status === "All Status" ||
            department.status ===
              status;

          return (
            matchesSearch &&
            matchesStatus
          );
        },
      );
    }, [
      departmentList,
      search,
      status,
    ]);

  const totalEmployees =
    departmentList.reduce(
      (total, department) =>
        total + department.employees,
      0,
    );

  const activeProjects =
    departmentList.reduce(
      (total, department) =>
        total +
        department.assignedProjects,
      0,
    );

  const totalBudget =
    departmentList.reduce(
      (total, department) =>
        total + department.budget,
      0,
    );

  const handleCreateDepartment =
    () => {
      setEditingDepartment(null);
      setDepartmentDialogOpen(
        true,
      );
    };

  const handleView = (
    department: Department,
  ) => {
    setSelectedDepartment(
      department,
    );

    setDetailsOpen(true);
  };

  const handleEdit = (
    department: Department,
  ) => {
    setEditingDepartment(
      department,
    );

    setDepartmentDialogOpen(
      true,
    );
  };

  const handleSave = (
    updatedDepartment: Department,
  ) => {
    setDepartmentList(
      (currentDepartments) => {
        const exists =
          currentDepartments.some(
            (department) =>
              department.id ===
              updatedDepartment.id,
          );

        if (exists) {
          return currentDepartments.map(
            (department) =>
              department.id ===
              updatedDepartment.id
                ? updatedDepartment
                : department,
          );
        }

        return [
          ...currentDepartments,
          updatedDepartment,
        ];
      },
    );

    setSelectedDepartment(
      (current) =>
        current?.id ===
        updatedDepartment.id
          ? updatedDepartment
          : current,
    );

    setEditingDepartment(null);
    setDepartmentDialogOpen(false);
  };

  const handleDelete = (
    department: Department,
  ) => {
    const confirmed =
      window.confirm(
        `Delete "${department.name}"?\n\nThis action cannot be undone.`,
      );

    if (!confirmed) {
      return;
    }

    setDepartmentList(
      (currentDepartments) =>
        currentDepartments.filter(
          (item) =>
            item.id !== department.id,
        ),
    );

    if (
      selectedDepartment?.id ===
      department.id
    ) {
      setSelectedDepartment(null);
      setDetailsOpen(false);
    }

    if (
      editingDepartment?.id ===
      department.id
    ) {
      setEditingDepartment(null);
      setDepartmentDialogOpen(
        false,
      );
    }
  };

  return (
    <main className="space-y-7">
      <DepartmentsHeader
        title="Departments"
        description="Manage departments, reporting structure, teams, assigned projects and department performance."
        onCreateDepartment={
          handleCreateDepartment
        }
      />

      <DepartmentSummary
        departments={
          departmentList.length
        }
        employees={totalEmployees}
        projects={activeProjects}
        budget={totalBudget}
      />

      <DepartmentsToolbar
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />

      <DepartmentsTable
        departments={
          filteredDepartments
        }
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <DepartmentDetailsDialog
        department={
          selectedDepartment
        }
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />

      <DepartmentDialog
        department={
          editingDepartment
        }
        open={
          departmentDialogOpen
        }
        onOpenChange={(open) => {
          setDepartmentDialogOpen(
            open,
          );

          if (!open) {
            setEditingDepartment(
              null,
            );
          }
        }}
        onSave={handleSave}
      />
    </main>
  );
}