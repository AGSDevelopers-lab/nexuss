import {
  CalendarDays,
  Cake,
  Users,
} from "lucide-react";

import type { UpcomingEvent } from "../types/dashboard";

export const upcomingEvents: UpcomingEvent[] = [
  {
    id: "1",
    title: "Independence Day Holiday",
    date: "15 Aug 2026",
    type: "holiday",
    icon: CalendarDays,
  },
  {
    id: "2",
    title: "Ananya's Birthday",
    date: "02 Aug 2026",
    type: "birthday",
    icon: Cake,
  },
  {
    id: "3",
    title: "Monthly HR Meeting",
    date: "05 Aug 2026",
    type: "meeting",
    icon: Users,
  },
];