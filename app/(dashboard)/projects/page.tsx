import {
  ProjectHeader,
  ProjectTable,
  ProjectToolbar,
} from "./components";

export default function ProjectsPage() {
  return (
    <main className="space-y-6">
      <ProjectHeader
        title="Projects"
        description="Manage projects, teams, deadlines and overall project progress."
      />

      <ProjectToolbar />

      <ProjectTable />
    </main>
  );
}