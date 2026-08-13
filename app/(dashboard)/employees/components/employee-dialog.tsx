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

import { Textarea } from "@/components/ui/textarea";

import type {
  Education,
  Employee,
  EmployeeDocument,
  EmployeeStatus,
  EmploymentType,
  AssignedAsset,
  WorkExperience,
} from "../types/employee";

interface EmployeeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee?: Employee | null;
  onSave: (employee: Employee) => void;
}

function createEmptyProfile() {
  return {
    emergencyName: "",
    emergencyRelationship: "",
    emergencyPhone: "",
    emergencyEmail: "",
    skills: "",
    education: "",
    workExperience: "",
    documents: "",
    assignedAssets: "",
  };
}

export function EmployeeDialog({
  open,
  onOpenChange,
  employee,
  onSave,
}: EmployeeDialogProps) {
  const isEditing = Boolean(employee);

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
    useState<EmploymentType>("Full Time");

  const [joinDate, setJoinDate] =
    useState("");

  const [status, setStatus] =
    useState<EmployeeStatus>("Active");

  const [
    emergencyName,
    setEmergencyName,
  ] = useState("");

  const [
    emergencyRelationship,
    setEmergencyRelationship,
  ] = useState("");

  const [
    emergencyPhone,
    setEmergencyPhone,
  ] = useState("");

  const [
    emergencyEmail,
    setEmergencyEmail,
  ] = useState("");

  const [skills, setSkills] =
    useState("");

  const [education, setEducation] =
    useState("");

  const [workExperience, setWorkExperience] =
    useState("");

  const [documents, setDocuments] =
    useState("");

  const [assignedAssets, setAssignedAssets] =
    useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    if (employee) {
      setFirstName(employee.firstName);
      setLastName(employee.lastName);
      setEmail(employee.email);
      setEmployeeId(employee.employeeId);
      setDepartment(employee.department);
      setDesignation(employee.designation);
      setManager(employee.manager);
      setWorkLocation(employee.workLocation);
      setEmploymentType(employee.employmentType);
      setJoinDate(employee.joinDate);
      setStatus(employee.status);

      setEmergencyName(
        employee.emergencyContact.name,
      );

      setEmergencyRelationship(
        employee.emergencyContact.relationship,
      );

      setEmergencyPhone(
        employee.emergencyContact.phone,
      );

      setEmergencyEmail(
        employee.emergencyContact.email ?? "",
      );

      setSkills(
        employee.skills.join(", "),
      );

      setEducation(
        employee.education
          .map(
            (item) =>
              `${item.degree} | ${item.institution} | ${item.year}`,
          )
          .join("\n"),
      );

      setWorkExperience(
        employee.workExperience
          .map(
            (item) =>
              `${item.company} | ${item.designation} | ${item.startDate} - ${item.endDate}`,
          )
          .join("\n"),
      );

      setDocuments(
        employee.documents
          .map(
            (item) =>
              `${item.name} | ${item.type} | ${item.uploadedAt}`,
          )
          .join("\n"),
      );

      setAssignedAssets(
        employee.assignedAssets
          .map(
            (item) =>
              `${item.name} | ${item.assetId} | ${item.assignedAt}`,
          )
          .join("\n"),
      );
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

      const empty =
        createEmptyProfile();

      setEmergencyName(
        empty.emergencyName,
      );

      setEmergencyRelationship(
        empty.emergencyRelationship,
      );

      setEmergencyPhone(
        empty.emergencyPhone,
      );

      setEmergencyEmail(
        empty.emergencyEmail,
      );

      setSkills("");
      setEducation("");
      setWorkExperience("");
      setDocuments("");
      setAssignedAssets("");
    }
  }, [employee, open]);

  const parseEducation = (): Education[] => {
    return education
      .split("\n")
      .map((line, index) => {
        const [
          degree,
          institution,
          year,
        ] = line
          .split("|")
          .map((value) =>
            value.trim(),
          );

        if (
          !degree ||
          !institution ||
          !year
        ) {
          return null;
        }

        return {
          id:
            employee?.education[
              index
            ]?.id ??
            `education-${Date.now()}-${index}`,
          degree,
          institution,
          year,
        };
      })
      .filter(
        (
          item,
        ): item is Education =>
          item !== null,
      );
  };

  const parseWorkExperience =
    (): WorkExperience[] => {
      return workExperience
        .split("\n")
        .map((line, index) => {
          const [
            company,
            designationValue,
            startDate,
            endDate,
          ] = line
            .split("|")
            .map((value) =>
              value.trim(),
            );

          if (
            !company ||
            !designationValue ||
            !startDate ||
            !endDate
          ) {
            return null;
          }

          return {
            id:
              employee?.workExperience[
                index
              ]?.id ??
              `experience-${Date.now()}-${index}`,
            company,
            designation:
              designationValue,
            startDate,
            endDate,
          };
        })
        .filter(
          (
            item,
          ): item is WorkExperience =>
            item !== null,
        );
    };

  const parseDocuments =
    (): EmployeeDocument[] => {
      return documents
        .split("\n")
        .map((line, index) => {
          const [
            name,
            type,
            uploadedAt,
          ] = line
            .split("|")
            .map((value) =>
              value.trim(),
            );

          if (
            !name ||
            !type ||
            !uploadedAt
          ) {
            return null;
          }

          return {
            id:
              employee?.documents[
                index
              ]?.id ??
              `document-${Date.now()}-${index}`,
            name,
            type,
            uploadedAt,
          };
        })
        .filter(
          (
            item,
          ): item is EmployeeDocument =>
            item !== null,
        );
    };

  const parseAssets =
    (): AssignedAsset[] => {
      return assignedAssets
        .split("\n")
        .map((line, index) => {
          const [
            name,
            assetId,
            assignedAt,
          ] = line
            .split("|")
            .map((value) =>
              value.trim(),
            );

          if (
            !name ||
            !assetId ||
            !assignedAt
          ) {
            return null;
          }

          return {
            id:
              employee?.assignedAssets[
                index
              ]?.id ??
              `asset-${Date.now()}-${index}`,
            name,
            assetId,
            assignedAt,
          };
        })
        .filter(
          (
            item,
          ): item is AssignedAsset =>
            item !== null,
        );
    };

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

    const now =
      new Date().toISOString();

    const timeline =
      employee?.timeline ??
      [];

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

      emergencyContact: {
        name:
          emergencyName.trim() ||
          "Not provided",
        relationship:
          emergencyRelationship.trim() ||
          "Not provided",
        phone:
          emergencyPhone.trim() ||
          "Not provided",
        email:
          emergencyEmail.trim() ||
          undefined,
      },

      skills: skills
        .split(",")
        .map((skill) =>
          skill.trim(),
        )
        .filter(Boolean),

      education:
        parseEducation(),

      workExperience:
        parseWorkExperience(),

      documents:
        parseDocuments(),

      assignedAssets:
        parseAssets(),

      timeline:
        employee
          ? timeline
          : [
              {
                id: `timeline-${Date.now()}`,
                type: "Joining",
                title:
                  "Joined the organization",
                description:
                  `Joined as ${designation.trim()} in ${department}.`,
                date:
                  joinDate ||
                  new Date(
                    now,
                  ).toLocaleDateString(
                    "en-IN",
                  ),
              },
            ],
    };

    onSave(updatedEmployee);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-4xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <UserPlus className="h-4 w-4" />
            </div>

            <div>
              <DialogTitle>
                {isEditing
                  ? "Edit Employee"
                  : "Add Employee"}
              </DialogTitle>

              <DialogDescription>
                {isEditing
                  ? "Update employee information and profile details."
                  : "Create a complete employee profile."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <section className="space-y-4">
            <SectionTitle
              title="Basic Information"
              description="Core employee identity and employment information."
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="First Name"
                value={firstName}
                onChange={setFirstName}
                placeholder="Arjun"
              />

              <Field
                label="Last Name"
                value={lastName}
                onChange={setLastName}
                placeholder="Mehta"
              />

              <Field
                label="Email"
                value={email}
                onChange={setEmail}
                placeholder="arjun@company.com"
                type="email"
              />

              <Field
                label="Employee ID"
                value={employeeId}
                onChange={setEmployeeId}
                placeholder="EMP-1001"
              />

              <div className="space-y-2">
                <Label>
                  Department
                </Label>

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

              <Field
                label="Designation"
                value={designation}
                onChange={setDesignation}
                placeholder="Senior Software Engineer"
              />

              <Field
                label="Reporting Manager"
                value={manager}
                onChange={setManager}
                placeholder="Rahul Verma"
              />

              <Field
                label="Work Location"
                value={workLocation}
                onChange={setWorkLocation}
                placeholder="Kolkata"
              />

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

              <Field
                label="Joining Date"
                value={joinDate}
                onChange={setJoinDate}
                type="date"
              />

              <div className="space-y-2">
                <Label>
                  Status
                </Label>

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
          </section>

          <section className="space-y-4">
            <SectionTitle
              title="Emergency Contact"
              description="Primary emergency contact details."
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Contact Name"
                value={emergencyName}
                onChange={setEmergencyName}
                placeholder="Neha Mehta"
              />

              <Field
                label="Relationship"
                value={
                  emergencyRelationship
                }
                onChange={
                  setEmergencyRelationship
                }
                placeholder="Spouse"
              />

              <Field
                label="Phone"
                value={emergencyPhone}
                onChange={setEmergencyPhone}
                placeholder="+91 98765 43210"
              />

              <Field
                label="Email"
                value={emergencyEmail}
                onChange={setEmergencyEmail}
                placeholder="contact@example.com"
                type="email"
              />
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle
              title="Skills"
              description="Separate multiple skills with commas."
            />

            <Textarea
              value={skills}
              onChange={(event) =>
                setSkills(
                  event.target.value,
                )
              }
              placeholder="React, TypeScript, PostgreSQL, System Design"
            />
          </section>

          <section className="space-y-4">
            <SectionTitle
              title="Education"
              description="One record per line: Degree | Institution | Year"
            />

            <Textarea
              value={education}
              onChange={(event) =>
                setEducation(
                  event.target.value,
                )
              }
              placeholder={
                "B.Tech in Computer Science | Jadavpur University | 2020"
              }
              className="min-h-28"
            />
          </section>

          <section className="space-y-4">
            <SectionTitle
              title="Work Experience"
              description="One record per line: Company | Designation | Start | End"
            />

            <Textarea
              value={workExperience}
              onChange={(event) =>
                setWorkExperience(
                  event.target.value,
                )
              }
              placeholder={
                "TechNova Solutions | Software Engineer | Jul 2020 | Dec 2023"
              }
              className="min-h-28"
            />
          </section>

          <section className="space-y-4">
            <SectionTitle
              title="Documents"
              description="One record per line: Name | Type | Uploaded Date"
            />

            <Textarea
              value={documents}
              onChange={(event) =>
                setDocuments(
                  event.target.value,
                )
              }
              placeholder={
                "Aadhaar Card | Identity | 12 Jan 2024"
              }
              className="min-h-24"
            />
          </section>

          <section className="space-y-4">
            <SectionTitle
              title="Assigned Assets"
              description="One record per line: Asset | Asset ID | Assigned Date"
            />

            <Textarea
              value={assignedAssets}
              onChange={(event) =>
                setAssignedAssets(
                  event.target.value,
                )
              }
              placeholder={
                "Dell Latitude 7440 | LAP-2044 | 15 Jan 2024"
              }
              className="min-h-24"
            />
          </section>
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

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h3 className="font-semibold">
        {title}
      </h3>

      <p className="text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      <Input
        type={type}
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value,
          )
        }
        placeholder={placeholder}
      />
    </div>
  );
}