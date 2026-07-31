import type { ScheduleItem } from "../types/dashboard";

export const todaysSchedule: ScheduleItem[] = [
  {
    id: "schedule_001",
    title: "Engineering Stand-up",
    description: "Daily sync with frontend & backend teams.",
    startTime: "09:30 AM",
    endTime: "10:00 AM",
    type: "meeting",
    attendees: 12,
  },
  {
    id: "schedule_002",
    title: "Backend Candidate Interview",
    description: "Technical Round 2",
    startTime: "11:30 AM",
    endTime: "12:15 PM",
    type: "interview",
    attendees: 4,
  },
  {
    id: "schedule_003",
    title: "Quarterly Performance Review",
    description: "Engineering Department",
    startTime: "02:00 PM",
    endTime: "03:30 PM",
    type: "review",
    attendees: 8,
  },
  {
    id: "schedule_004",
    title: "HR Compliance Training",
    description: "Mandatory annual session",
    startTime: "04:30 PM",
    endTime: "05:30 PM",
    type: "training",
    attendees: 25,
  },
];