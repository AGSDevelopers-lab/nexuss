"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  UserPlus,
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

import type {
  Employee,
  EmployeeStatus,
  EmploymentType,
} from "../types/employee";

interface EmployeeDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  employee?: Employee | null;

  onSave: (
    employee: Employee,
  ) => void;
}

export function EmployeeDialog({
  open,
  onOpenChange,
  employee,
  onSave,
}: EmployeeDialogProps) {
  const isEditing =
    Boolean(employee);

  const [firstName, setFirstName] =
    useState("");

  const [lastName, setLastName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [employeeId, setEmployeeId] =
    useState("");

  const [department, setDepartment] =
    useState("Engineering");

  const [designation, setDesignation] =
    useState("");

  const [manager, setManager] =
    useState("");

  const [workLocation, setWorkLocation] =
    useState("");

  const [employmentType, setEmploymentType] =
    useState<EmploymentType>(
      "Full Time",
    );

  const [joinDate, setJoinDate] =
    useState("");

  const [status, setStatus] =
    useState<EmployeeStatus>("Active");

  useEffect(() => {
    if (employee) {
      setFirstName(
        employee.firstName,
      );

      setLastName(
        employee.lastName,
      );

      setEmail(employee.email);

      setEmployeeId(
        employee.employeeId,
      );

      setDepartment(
        employee.department,
      );

      setDesignation(
        employee.designation,
      );

      setManager(
        employee.manager,
      );

      setWorkLocation(
        employee.workLocation,
      );

      setEmploymentType(
        employee.employmentType,
      );

      setJoinDate(
        employee.joinDate,
      );

      setStatus(employee.status);
    } else {
      setFirstName("");
      setLastName("");
      setEmail("");
      setEmployeeId("");
      setDepartment("Engineering");
      setDesignation("");
      setManager("");
      setWorkLocation("");
      setEmploymentType("Full Time");
      setJoinDate("");
      setStatus("Active");
    }
  }, [employee, open]);

  const handleSave = () => {
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !employeeId.trim() ||
      !designation.trim() ||
      !manager.trim()
    ) {
      return;
    }

    const updatedEmployee: Employee = {
      id:
        employee?.id ??
        `employee-${Date.now()}`,

      employeeId:
        employeeId.trim(),

      firstName:
        firstName.trim(),

      lastName:
        lastName.trim(),

      email:
        email.trim(),

      department,

      designation:
        designation.trim(),

      manager:
        manager.trim(),

      employmentType,

      workLocation:
        workLocation.trim() ||
        "Not specified",

      joinDate:
        joinDate.trim() ||
        "Not specified",

      status,
    };

    onSave(updatedEmployee);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            {!isEditing && (
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <UserPlus className="h-4 w-4" />
              </div>
            )}

            <div>
              <DialogTitle>
                {isEditing
                  ? "Edit Employee"
                  : "Add Employee"}
              </DialogTitle>

              <DialogDescription>
                {isEditing
                  ? "Update employee information."
                  : "Enter employee information."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="grid gap-5 py-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>First Name</Label>

            <Input
              value={firstName}
              onChange={(event) =>
                setFirstName(
                  event.target.value,
                )
              }
              placeholder="Arjun"
            />
          </div>

          <div className="space-y-2">
            <Label>Last Name</Label>

            <Input
              value={lastName}
              onChange={(event) =>
                setLastName(
                  event.target.value,
                )
              }
              placeholder="Mehta"
            />
          </div>

          <div className="space-y-2">
            <Label>Email</Label>

            <Input
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(
                  event.target.value,
                )
              }
              placeholder="arjun@company.com"
            />
          </div>

          <div className="space-y-2">
            <Label>Employee ID</Label>

            <Input
              value={employeeId}
              onChange={(event) =>
                setEmployeeId(
                  event.target.value,
                )
              }
              placeholder="EMP-1001"
            />
          </div>

          <div className="space-y-2">
            <Label>Department</Label>

            <Select
              value={department}
              onValueChange={(value) =>
                setDepartment(
                  value ??
                    "Engineering",
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Engineering">
                  Engineering
                </SelectItem>

                <SelectItem value="Human Resources">
                  Human Resources
                </SelectItem>

                <SelectItem value="Finance">
                  Finance
                </SelectItem>

                <SelectItem value="Sales">
                  Sales
                </SelectItem>

                <SelectItem value="Marketing">
                  Marketing
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Designation</Label>

            <Input
              value={designation}
              onChange={(event) =>
                setDesignation(
                  event.target.value,
                )
              }
              placeholder="Senior Software Engineer"
            />
          </div>

          <div className="space-y-2">
            <Label>
              Reporting Manager
            </Label>

            <Input
              value={manager}
              onChange={(event) =>
                setManager(
                  event.target.value,
                )
              }
              placeholder="Rahul Verma"
            />
          </div>

          <div className="space-y-2">
            <Label>Work Location</Label>

            <Input
              value={workLocation}
              onChange={(event) =>
                setWorkLocation(
                  event.target.value,
                )
              }
              placeholder="Kolkata"
            />
          </div>

          <div className="space-y-2">
            <Label>
              Employment Type
            </Label>

            <Select
              value={employmentType}
              onValueChange={(value) =>
                setEmploymentType(
                  value as EmploymentType,
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Full Time">
                  Full Time
                </SelectItem>

                <SelectItem value="Part Time">
                  Part Time
                </SelectItem>

                <SelectItem value="Contract">
                  Contract
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Join Date</Label>

            <Input
              type="date"
              value={joinDate}
              onChange={(event) =>
                setJoinDate(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Status</Label>

            <Select
              value={status}
              onValueChange={(value) =>
                setStatus(
                  value as EmployeeStatus,
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Active">
                  Active
                </SelectItem>

                <SelectItem value="Inactive">
                  Inactive
                </SelectItem>

                <SelectItem value="Probation">
                  Probation
                </SelectItem>

                <SelectItem value="Notice Period">
                  Notice Period
                </SelectItem>
              </SelectContent>
            </Select>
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
              !firstName.trim() ||
              !lastName.trim() ||
              !email.trim() ||
              !employeeId.trim() ||
              !designation.trim() ||
              !manager.trim()
            }
            onClick={handleSave}
          >
            {isEditing
              ? "Save Changes"
              : "Create Employee"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}