"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { attendanceTrend } from "../constants/attendance-trend";
import { DashboardSection } from "./dashboard-section";

export function AttendanceTrend() {
  return (
    <DashboardSection
      title="Attendance Trend"
      description="Last 7 days"
    >
      <div className="h-72">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <LineChart data={attendanceTrend}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="day" />

            <YAxis domain={[80, 100]} />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="attendance"
              stroke="var(--color-primary)"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </DashboardSection>
  );
}