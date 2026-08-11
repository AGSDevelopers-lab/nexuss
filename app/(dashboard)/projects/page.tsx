"use client";

import { useMemo, useState } from "react";

import {
  FolderKanban,
  Pause,
  Target,
  TrendingUp,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { projects as initialProjects } from "./constants/projects";

import {
  ProjectDetailsDialog,
  ProjectDialog,
  ProjectHeader,
  ProjectKanban,
  ProjectTable,
  ProjectToolbar,
} from "./components";

import type { Project } from "./types/project";

export default function ProjectsPage() {
   // Project state
 
  const [projectList, setProjectList] =
    useState<Project[]>(initialProjects);

  const [archivedProjectIds, setArchivedProjectIds] =
    useState<string[]>([]);

   // Filters / view
 
  const [search, setSearch] = useState("");

  const [status, setStatus] =
    useState<string>("All Status");

  const [priority, setPriority] =
    useState<string>("All Priority");

  const [viewMode, setViewMode] =
    useState<"kanban" | "list">("kanban");

   // Dialog state
 
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const [editingProject, setEditingProject] =
    useState<Project | null>(null);

  const [projectDialogOpen, setProjectDialogOpen] =
    useState(false);

  const [detailsOpen, setDetailsOpen] =
    useState(false);

   // Active projects
 
  const activeProjectsList = useMemo(() => {
    return projectList.filter(
      (project) =>
        !archivedProjectIds.includes(project.id),
    );
  }, [projectList, archivedProjectIds]);

   // Filtering
 
  const filteredProjects = useMemo(() => {
    return activeProjectsList.filter((project) => {
      const searchValue =
        search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        project.name
          .toLowerCase()
          .includes(searchValue) ||
        project.client
          .toLowerCase()
          .includes(searchValue) ||
        project.manager
          .toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        status === "All Status" ||
        project.status === status;

      const matchesPriority =
        priority === "All Priority" ||
        project.priority === priority;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority
      );
    });
  }, [
    activeProjectsList,
    search,
    status,
    priority,
  ]);

   // Statistics
 
  const totalProjects =
    activeProjectsList.length;

  const activeProjects =
    activeProjectsList.filter(
      (project) =>
        project.status === "In Progress",
    ).length;

  const completedProjects =
    activeProjectsList.filter(
      (project) =>
        project.status === "Completed",
    ).length;

  const atRiskProjects =
    activeProjectsList.filter(
      (project) =>
        project.risk === "High" ||
        project.risk === "Critical",
    ).length;

   // View project
 
  const openProjectDetails = (
    project: Project,
  ) => {
    setSelectedProject(project);
    setDetailsOpen(true);
  };

   // Create project
 
  const handleCreateProject = () => {
    setEditingProject(null);
    setProjectDialogOpen(true);
  };

   // Edit project
 
  const openEditDialog = (
    project: Project,
  ) => {
    setEditingProject(project);
    setProjectDialogOpen(true);
  };

   // Save project
 
  const handleSaveProject = (
    updatedProject: Project,
  ) => {
    setProjectList((currentProjects) => {
      const exists = currentProjects.some(
        (project) =>
          project.id === updatedProject.id,
      );

      if (exists) {
        return currentProjects.map(
          (project) =>
            project.id === updatedProject.id
              ? updatedProject
              : project,
        );
      }

      return [
        ...currentProjects,
        updatedProject,
      ];
    });

    setEditingProject(null);
    setProjectDialogOpen(false);
  };

   // Archive project
 
  const handleArchiveProject = (
    project: Project,
  ) => {
    const confirmed = window.confirm(
      `Archive "${project.name}"?\n\nThe project will be removed from the active project views.`,
    );

    if (!confirmed) {
      return;
    }

    setArchivedProjectIds(
      (currentIds) => [
        ...currentIds,
        project.id,
      ],
    );

    if (
      selectedProject?.id === project.id
    ) {
      setSelectedProject(null);
      setDetailsOpen(false);
    }
  };

   // Delete project
 
  const handleDeleteProject = (
    project: Project,
  ) => {
    const confirmed = window.confirm(
      `Delete "${project.name}"?\n\nThis action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    setProjectList((currentProjects) =>
      currentProjects.filter(
        (item) =>
          item.id !== project.id,
      ),
    );

    setArchivedProjectIds(
      (currentIds) =>
        currentIds.filter(
          (id) => id !== project.id,
        ),
    );

    if (
      selectedProject?.id === project.id
    ) {
      setSelectedProject(null);
      setDetailsOpen(false);
    }

    if (
      editingProject?.id === project.id
    ) {
      setEditingProject(null);
      setProjectDialogOpen(false);
    }
  };

   // Render
 
  return (
    <main className="space-y-7">
      <ProjectHeader
        title="Projects"
        description="Manage projects, teams, milestones, budgets and delivery progress."
      />

      {/* Overview */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <FolderKanban className="h-5 w-5 text-primary" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Total Projects
              </p>

              <p className="text-2xl font-bold">
                {totalProjects}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
              <TrendingUp className="h-5 w-5 text-blue-500" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                In Progress
              </p>

              <p className="text-2xl font-bold">
                {activeProjects}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
              <Target className="h-5 w-5 text-green-500" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Completed
              </p>

              <p className="text-2xl font-bold">
                {completedProjects}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
              <Pause className="h-5 w-5 text-orange-500" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                At Risk
              </p>

              <p className="text-2xl font-bold">
                {atRiskProjects}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Toolbar */}
      <ProjectToolbar
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={(value) =>
          setStatus(
            value ?? "All Status",
          )
        }
        priority={priority}
        onPriorityChange={(value) =>
          setPriority(
            value ?? "All Priority",
          )
        }
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onCreateProject={
          handleCreateProject
        }
      />

      {/* Project View */}
      {viewMode === "kanban" ? (
        <ProjectKanban
          projects={filteredProjects}
          onView={openProjectDetails}
        />
      ) : (
        <ProjectTable
          projects={filteredProjects}
          onView={openProjectDetails}
          onEdit={openEditDialog}
          onArchive={
            handleArchiveProject
          }
          onDelete={
            handleDeleteProject
          }
        />
      )}

      {/* Create / Edit Project */}
      <ProjectDialog
        project={editingProject}
        open={projectDialogOpen}
        onOpenChange={(open) => {
          setProjectDialogOpen(open);

          if (!open) {
            setEditingProject(null);
          }
        }}
        onSave={handleSaveProject}
      />

      {/* Project Details */}
      <ProjectDetailsDialog
        project={selectedProject}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </main>
  );
}