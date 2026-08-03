import type { Department } from "../types/department";

export const departments: Department[] = [
  {
    id: "1",
    name: "Engineering",
    code: "ENG",
    manager: "John Smith",
    employees: 48,
    location: "Kolkata",
    status: "Active",
  },
  {
    id: "2",
    name: "Human Resources",
    code: "HR",
    manager: "Sarah Lee",
    employees: 12,
    location: "Kolkata",
    status: "Active",
  },
  {
    id: "3",
    name: "Finance",
    code: "FIN",
    manager: "Michael Roy",
    employees: 9,
    location: "Mumbai",
    status: "Active",
  },
  {
    id: "4",
    name: "Sales",
    code: "SAL",
    manager: "Priya Das",
    employees: 21,
    location: "Bengaluru",
    status: "Active",
  },
];