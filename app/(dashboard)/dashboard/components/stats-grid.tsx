import { dashboardStats } from "../constants/dashboard-metadata";
import { StatCard } from "./stat-card";
export function StatsGrid() {
  return (
    <section
      aria-label="Dashboard statistics"
      className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
    >
      {dashboardStats.map((stat) => (
        <StatCard
          key={stat.id}
          stat={stat}
        />
      ))}
    </section>
  );
}