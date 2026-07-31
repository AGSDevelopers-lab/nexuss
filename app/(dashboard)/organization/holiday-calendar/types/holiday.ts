export type HolidayType =
  | "Public"
  | "National"
  | "Festival"
  | "Company";

export type HolidayStatus =
  | "Active"
  | "Inactive";

export interface Holiday {
  id: string;
  name: string;
  date: string;
  day: string;
  type: HolidayType;
  region: string;
  status: HolidayStatus;
}