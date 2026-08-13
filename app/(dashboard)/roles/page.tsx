"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  RoleDetailsSheet,
  RoleDialog,
  RolesHeader,
  RolesSummary,
  RolesTable,
  RolesToolbar,
} from "./components";

import {
  roles as initialRoles,
} from "./constants/roles";

import type { Role } from "./types/role";

const STORAGE_KEY =
  "amrut-admin-roles";

export default function RolesPage() {
  const [roleList, setRoleList] =
    useState<Role[]>(initialRoles);

  const [search, setSearch] =
    useState("");

  const [type, setType] =
    useState("All Types");

  const [status, setStatus] =
    useState("All Status");

  const [selectedRole, setSelectedRole] =
    useState<Role | null>(null);

  const [editingRole, setEditingRole] =
    useState<Role | null>(null);

  const [detailsOpen, setDetailsOpen] =
    useState(false);

  const [roleDialogOpen, setRoleDialogOpen] =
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
        JSON.parse(stored) as Role[];

      if (Array.isArray(parsed)) {
        setRoleList(parsed);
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
      JSON.stringify(roleList),
    );
  }, [roleList]);

  const filteredRoles =
    useMemo(() => {
      const query =
        search.toLowerCase().trim();

      return roleList.filter(
        (role) => {
          const matchesSearch =
            !query ||
            role.name
              .toLowerCase()
              .includes(query) ||
            role.description
              .toLowerCase()
              .includes(query);

          const matchesType =
            type === "All Types" ||
            role.type === type;

          const matchesStatus =
            status === "All Status" ||
            role.status === status;

          return (
            matchesSearch &&
            matchesType &&
            matchesStatus
          );
        },
      );
    }, [
      roleList,
      search,
      type,
      status,
    ]);

  const totalUsers =
    roleList.reduce(
      (total, role) =>
        total + role.users,
      0,
    );

  const systemRoles =
    roleList.filter(
      (role) =>
        role.type === "System",
    ).length;

  const customRoles =
    roleList.filter(
      (role) =>
        role.type === "Custom",
    ).length;

  const handleCreateRole = () => {
    setEditingRole(null);
    setRoleDialogOpen(true);
  };

  const handleView = (
    role: Role,
  ) => {
    setSelectedRole(role);
    setDetailsOpen(true);
  };

  const handleEdit = (
    role: Role,
  ) => {
    if (role.type === "System") {
      return;
    }

    setEditingRole(role);
    setRoleDialogOpen(true);
  };

  const handleSave = (
    updatedRole: Role,
  ) => {
    if (
      updatedRole.type === "System" &&
      editingRole?.type === "System"
    ) {
      return;
    }

    setRoleList(
      (currentRoles) => {
        const exists =
          currentRoles.some(
            (role) =>
              role.id ===
              updatedRole.id,
          );

        if (exists) {
          return currentRoles.map(
            (role) =>
              role.id ===
              updatedRole.id
                ? updatedRole
                : role,
          );
        }

        return [
          ...currentRoles,
          updatedRole,
        ];
      },
    );

    setSelectedRole(
      (current) =>
        current?.id ===
        updatedRole.id
          ? updatedRole
          : current,
    );

    setEditingRole(null);
    setRoleDialogOpen(false);
  };

  const handleDelete = (
    role: Role,
  ) => {
    if (role.type === "System") {
      return;
    }

    if (role.users > 0) {
      const confirmed =
        window.confirm(
          `"${role.name}" currently has ${role.users} assigned users.\n\nDeleting this role will require those users to be reassigned.\n\nContinue?`,
        );

      if (!confirmed) {
        return;
      }
    } else {
      const confirmed =
        window.confirm(
          `Delete "${role.name}"?\n\nThis action cannot be undone.`,
        );

      if (!confirmed) {
        return;
      }
    }

    setRoleList(
      (currentRoles) =>
        currentRoles.filter(
          (item) =>
            item.id !== role.id,
        ),
    );

    if (
      selectedRole?.id ===
      role.id
    ) {
      setSelectedRole(null);
      setDetailsOpen(false);
    }

    if (
      editingRole?.id ===
      role.id
    ) {
      setEditingRole(null);
      setRoleDialogOpen(false);
    }
  };

  const handleStatusChange = (
    role: Role,
  ) => {
    if (role.type === "System") {
      return;
    }

    setRoleList(
      (currentRoles) =>
        currentRoles.map(
          (item) =>
            item.id === role.id
              ? {
                  ...item,
                  status:
                    item.status ===
                    "Active"
                      ? "Inactive"
                      : "Active",
                }
              : item,
        ),
    );

    setSelectedRole(
      (current) =>
        current?.id === role.id
          ? {
              ...current,
              status:
                current.status ===
                "Active"
                  ? "Inactive"
                  : "Active",
            }
          : current,
    );
  };

  return (
    <main className="space-y-7">
      <RolesHeader
        title="Roles & Permissions"
        description="Manage user roles and define module and action-level access permissions across the organization."
        onCreateRole={
          handleCreateRole
        }
      />

      <RolesSummary
        total={roleList.length}
        system={systemRoles}
        custom={customRoles}
        users={totalUsers}
      />

      <RolesToolbar
        search={search}
        onSearchChange={setSearch}
        type={type}
        onTypeChange={setType}
        status={status}
        onStatusChange={setStatus}
      />

      <RolesTable
        roles={filteredRoles}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onStatusChange={
          handleStatusChange
        }
      />

      <RoleDetailsSheet
        role={selectedRole}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />

      <RoleDialog
        role={editingRole}
        open={roleDialogOpen}
        onOpenChange={(open) => {
          setRoleDialogOpen(open);

          if (!open) {
            setEditingRole(null);
          }
        }}
        onSave={handleSave}
      />
    </main>
  );
}