import type { Holiday } from "../types/holiday";

export const holidays: Holiday[] = [
  {
    id: "1",
    name: "New Year's Day",
    date: "01 Jan 2026",
    day: "Thursday",
    type: "Public",
    region: "All Locations",
    status: "Active",
  },
  {
    id: "2",
    name: "Republic Day",
    date: "26 Jan 2026",
    day: "Monday",
    type: "National",
    region: "India",
    status: "Active",
  },
  {
    id: "3",
    name: "Holi",
    date: "04 Mar 2026",
    day: "Wednesday",
    type: "Festival",
    region: "India",
    status: "Active",
  },
  {
    id: "4",
    name: "Independence Day",
    date: "15 Aug 2026",
    day: "Saturday",
    type: "National",
    region: "India",
    status: "Active",
  },
  {
    id: "5",
    name: "Christmas",
    date: "25 Dec 2026",
    day: "Friday",
    type: "Public",
    region: "Global",
    status: "Active",
  },
];