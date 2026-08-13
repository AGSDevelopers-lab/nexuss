"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  EmployeeDetailsSheet,
  EmployeeDialog,
  EmployeeHeader,
  EmployeeSummary,
  EmployeeTable,
  EmployeeToolbar,
} from "./components";

import {
  employees as initialEmployees,
} from "./constants/employees";

import type { Employee } from "./types/employee";

const STORAGE_KEY =
  "amrut-admin-employees";

export default function EmployeesPage() {
  const [employeeList, setEmployeeList] =
    useState<Employee[]>(
      initialEmployees,
    );

  const [search, setSearch] =
    useState("");

  const [department, setDepartment] =
    useState("All Departments");

  const [employmentType, setEmploymentType] =
    useState(
      "All Employment Types",
    );

  const [status, setStatus] =
    useState("All Status");

  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);

  const [editingEmployee, setEditingEmployee] =
    useState<Employee | null>(null);

  const [detailsOpen, setDetailsOpen] =
    useState(false);

  const [employeeDialogOpen, setEmployeeDialogOpen] =
    useState(false);

  useEffect(() => {
    try {
      const stored =
        window.localStorage.getItem(
          STORAGE_KEY,
        );

      if (!stored) {
        return;
      }

      const parsed =
        JSON.parse(
          stored,
        ) as Employee[];

      if (Array.isArray(parsed)) {
        setEmployeeList(parsed);
      }
    } catch {
      window.localStorage.removeItem(
        STORAGE_KEY,
      );
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(employeeList),
    );
  }, [employeeList]);

  const filteredEmployees =
    useMemo(() => {
      const query =
        search.toLowerCase().trim();

      return employeeList.filter(
        (employee) => {
          const fullName =
            `${employee.firstName} ${employee.lastName}`;

          const matchesSearch =
            !query ||
            fullName
              .toLowerCase()
              .includes(query) ||
            employee.employeeId
              .toLowerCase()
              .includes(query) ||
            employee.email
              .toLowerCase()
              .includes(query) ||
            employee.designation
              .toLowerCase()
              .includes(query) ||
            employee.department
              .toLowerCase()
              .includes(query);

          const matchesDepartment =
            department ===
              "All Departments" ||
            employee.department ===
              department;

          const matchesEmployment =
            employmentType ===
              "All Employment Types" ||
            employee.employmentType ===
              employmentType;

          const matchesStatus =
            status === "All Status" ||
            employee.status === status;

          return (
            matchesSearch &&
            matchesDepartment &&
            matchesEmployment &&
            matchesStatus
          );
        },
      );
    }, [
      employeeList,
      search,
      department,
      employmentType,
      status,
    ]);

  const totalEmployees =
    employeeList.length;

  const activeEmployees =
    employeeList.filter(
      (employee) =>
        employee.status === "Active",
    ).length;

  const probationEmployees =
    employeeList.filter(
      (employee) =>
        employee.status ===
        "Probation",
    ).length;

  const noticeEmployees =
    employeeList.filter(
      (employee) =>
        employee.status ===
        "Notice Period",
    ).length;

  const inactiveEmployees =
    employeeList.filter(
      (employee) =>
        employee.status === "Inactive",
    ).length;

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setEmployeeDialogOpen(true);
  };

  const handleView = (
    employee: Employee,
  ) => {
    setSelectedEmployee(employee);
    setDetailsOpen(true);
  };

  const handleEdit = (
    employee: Employee,
  ) => {
    setEditingEmployee(employee);
    setEmployeeDialogOpen(true);
  };

  const handleSave = (
    updatedEmployee: Employee,
  ) => {
    setEmployeeList(
      (currentEmployees) => {
        const exists =
          currentEmployees.some(
            (employee) =>
              employee.id ===
              updatedEmployee.id,
          );

        if (exists) {
          return currentEmployees.map(
            (employee) =>
              employee.id ===
              updatedEmployee.id
                ? updatedEmployee
                : employee,
          );
        }

        return [
          ...currentEmployees,
          updatedEmployee,
        ];
      },
    );

    setSelectedEmployee(
      (current) =>
        current?.id ===
        updatedEmployee.id
          ? updatedEmployee
          : current,
    );

    setEditingEmployee(null);
    setEmployeeDialogOpen(false);
  };

  const handleDelete = (
    employee: Employee,
  ) => {
    const fullName =
      `${employee.firstName} ${employee.lastName}`;

    const confirmed =
      window.confirm(
        `Delete "${fullName}"?\n\nThis action cannot be undone.`,
      );

    if (!confirmed) {
      return;
    }

    setEmployeeList(
      (currentEmployees) =>
        currentEmployees.filter(
          (item) =>
            item.id !==
            employee.id,
        ),
    );

    if (
      selectedEmployee?.id ===
      employee.id
    ) {
      setSelectedEmployee(null);
      setDetailsOpen(false);
    }

    if (
      editingEmployee?.id ===
      employee.id
    ) {
      setEditingEmployee(null);
      setEmployeeDialogOpen(false);
    }
  };

  const handleStatusChange = (
    employee: Employee,
  ) => {
    const nextStatus:
      Employee["status"] =
      employee.status === "Active"
        ? "Inactive"
        : "Active";

    setEmployeeList(
      (currentEmployees) =>
        currentEmployees.map(
          (item) =>
            item.id ===
              employee.id
              ? {
                  ...item,
                  status:
                    nextStatus,
                }
              : item,
        ),
    );

    setSelectedEmployee(
      (current) =>
        current?.id ===
        employee.id
          ? {
              ...current,
              status:
                nextStatus,
            }
          : current,
    );
  };

  return (
    <main className="space-y-7">
      <EmployeeHeader
        title="Employees"
        description="Manage complete employee profiles, employment information, workforce history and assigned resources."
        onAddEmployee={
          handleAddEmployee
        }
      />

      <EmployeeSummary
        total={totalEmployees}
        active={activeEmployees}
        probation={probationEmployees}
        notice={noticeEmployees}
        inactive={inactiveEmployees}
      />

      <EmployeeToolbar
        search={search}
        onSearchChange={setSearch}
        department={department}
        onDepartmentChange={
          setDepartment
        }
        employmentType={
          employmentType
        }
        onEmploymentTypeChange={
          setEmploymentType
        }
        status={status}
        onStatusChange={setStatus}
      />

      <EmployeeTable
        employees={filteredEmployees}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onStatusChange={
          handleStatusChange
        }
      />

      <EmployeeDetailsSheet
        employee={selectedEmployee}
        open={detailsOpen}
        onOpenChange={
          setDetailsOpen
        }
      />

      <EmployeeDialog
        employee={editingEmployee}
        open={employeeDialogOpen}
        onOpenChange={(open) => {
          setEmployeeDialogOpen(open);

          if (!open) {
            setEditingEmployee(null);
          }
        }}
        onSave={handleSave}
      />
    </main>
  );
}