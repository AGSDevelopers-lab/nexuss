import {
  TaskHeader,
  TaskToolbar,
  TaskTable,
} from "./components";

export default function TasksPage() {
  return (
    <main className="space-y-6">
      <TaskHeader
        title="Tasks"
        description="Manage assigned tasks, priorities and deadlines."
      />

      <TaskToolbar />

      <TaskTable />
    </main>
  );
}