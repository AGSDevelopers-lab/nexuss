"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  FolderKanban,
  Pause,
  Target,
  TrendingUp,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import {
  projectTemplates as initialProjectTemplates,
} from "./constants/project-templates";

import {
  projects as initialProjects,
} from "./constants/projects";

import {
  ProjectArchiveDialog,
  ProjectDetailsDialog,
  ProjectDialog,
  ProjectHeader,
  ProjectKanban,
  ProjectTable,
  ProjectTemplatesDialog,
  ProjectTemplateDialog,
  ProjectToolbar,
} from "./components";

import type { Project } from "./types/project";

import type { ProjectTemplate } from "./types/project-template";

import type {
  ProjectScope,
} from "./components/project-toolbar";

const PROJECT_STORAGE_KEY =
  "workforce-projects";

const TEMPLATE_STORAGE_KEY =
  "workforce-project-templates";

export default function ProjectsPage() {
  const [
    projectList,
    setProjectList,
  ] = useState<Project[]>(
    initialProjects,
  );

  const [
    templateList,
    setTemplateList,
  ] = useState<ProjectTemplate[]>(
    initialProjectTemplates,
  );

  const [
    hydrated,
    setHydrated,
  ] = useState(false);

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState<string>(
      "All Status",
    );

  const [
    priority,
    setPriority,
  ] = useState<string>(
    "All Priority",
  );

  const [scope, setScope] =
    useState<ProjectScope>(
      "active",
    );

  const [viewMode, setViewMode] =
    useState<"kanban" | "list">(
      "kanban",
    );

  const [
    selectedProject,
    setSelectedProject,
  ] = useState<Project | null>(
    null,
  );

  const [
    editingProject,
    setEditingProject,
  ] = useState<Project | null>(
    null,
  );

  const [
    selectedTemplate,
    setSelectedTemplate,
  ] = useState<ProjectTemplate | null>(
    null,
  );

  const [
    editingTemplate,
    setEditingTemplate,
  ] = useState<ProjectTemplate | null>(
    null,
  );

  const [
    projectDialogOpen,
    setProjectDialogOpen,
  ] = useState(false);

  const [
    detailsOpen,
    setDetailsOpen,
  ] = useState(false);

  const [
    archiveDialogOpen,
    setArchiveDialogOpen,
  ] = useState(false);

  const [
    projectForArchive,
    setProjectForArchive,
  ] = useState<Project | null>(
    null,
  );

  const [
    templatesOpen,
    setTemplatesOpen,
  ] = useState(false);

  const [
    templateDialogOpen,
    setTemplateDialogOpen,
  ] = useState(false);

  useEffect(() => {
    try {
      const storedProjects =
        window.localStorage.getItem(
          PROJECT_STORAGE_KEY,
        );

      const storedTemplates =
        window.localStorage.getItem(
          TEMPLATE_STORAGE_KEY,
        );

      if (storedProjects) {
        const parsed =
          JSON.parse(
            storedProjects,
          ) as Project[];

        if (
          Array.isArray(parsed)
        ) {
          setProjectList(
            parsed.map(
              (project) => ({
                ...project,
                isArchived:
                  project.isArchived ??
                  false,
              }),
            ),
          );
        }
      }

      if (storedTemplates) {
        const parsedTemplates =
          JSON.parse(
            storedTemplates,
          ) as ProjectTemplate[];

        if (
          Array.isArray(
            parsedTemplates,
          )
        ) {
          setTemplateList(
            parsedTemplates,
          );
        }
      }
    } catch {
      window.localStorage.removeItem(
        PROJECT_STORAGE_KEY,
      );

      window.localStorage.removeItem(
        TEMPLATE_STORAGE_KEY,
      );
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(
      PROJECT_STORAGE_KEY,
      JSON.stringify(
        projectList,
      ),
    );
  }, [
    projectList,
    hydrated,
  ]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(
      TEMPLATE_STORAGE_KEY,
      JSON.stringify(
        templateList,
      ),
    );
  }, [
    templateList,
    hydrated,
  ]);

  const visibleProjects =
    useMemo(() => {
      switch (scope) {
        case "archived":
          return projectList.filter(
            (project) =>
              project.isArchived,
          );

        case "all":
          return projectList;

        case "active":
        default:
          return projectList.filter(
            (project) =>
              !project.isArchived,
          );
      }
    }, [
      projectList,
      scope,
    ]);

  const filteredProjects =
    useMemo(() => {
      const searchValue =
        search.toLowerCase().trim();

      return visibleProjects.filter(
        (project) => {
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
              .includes(searchValue) ||
            project.description
              .toLowerCase()
              .includes(searchValue);

          const matchesStatus =
            status === "All Status" ||
            project.status ===
              status;

          const matchesPriority =
            priority ===
              "All Priority" ||
            project.priority ===
              priority;

          return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority
          );
        },
      );
    }, [
      visibleProjects,
      search,
      status,
      priority,
    ]);

  const activeProjectsList =
    projectList.filter(
      (project) =>
        !project.isArchived,
    );

  const archivedProjects =
    projectList.filter(
      (project) =>
        project.isArchived,
    );

  const totalProjects =
    activeProjectsList.length;

  const activeProjects =
    activeProjectsList.filter(
      (project) =>
        project.status ===
        "In Progress",
    ).length;

  const completedProjects =
    activeProjectsList.filter(
      (project) =>
        project.status ===
        "Completed",
    ).length;

  const atRiskProjects =
    activeProjectsList.filter(
      (project) =>
        project.risk ===
          "High" ||
        project.risk ===
          "Critical",
    ).length;

  const handleCreateProject =
    () => {
      setEditingProject(null);
      setSelectedTemplate(null);
      setProjectDialogOpen(true);
    };

  const handleUseTemplate = (
    template: ProjectTemplate,
  ) => {
    setTemplatesOpen(false);
    setEditingProject(null);
    setSelectedTemplate(template);
    setProjectDialogOpen(true);
  };

  const openProjectDetails = (
    project: Project,
  ) => {
    setSelectedProject(project);
    setDetailsOpen(true);
  };

  const openEditDialog = (
    project: Project,
  ) => {
    setEditingProject(project);
    setSelectedTemplate(null);
    setProjectDialogOpen(true);
  };

  const handleSaveProject = (
    updatedProject: Project,
  ) => {
    setProjectList(
      (currentProjects) => {
        const exists =
          currentProjects.some(
            (project) =>
              project.id ===
              updatedProject.id,
          );

        if (exists) {
          return currentProjects.map(
            (project) =>
              project.id ===
              updatedProject.id
                ? updatedProject
                : project,
          );
        }

        return [
          ...currentProjects,
          updatedProject,
        ];
      },
    );

    setSelectedProject(
      (current) =>
        current?.id ===
        updatedProject.id
          ? updatedProject
          : current,
    );

    setEditingProject(null);
    setSelectedTemplate(null);
    setProjectDialogOpen(false);
  };

  const requestArchive =
    (project: Project) => {
      setProjectForArchive(project);
      setArchiveDialogOpen(true);
    };

  const handleArchiveOrRestore =
    (project: Project) => {
      setProjectList(
        (currentProjects) =>
          currentProjects.map(
            (item) =>
              item.id === project.id
                ? {
                    ...item,
                    isArchived:
                      !item.isArchived,
                  }
                : item,
          ),
      );

      setSelectedProject(
        (current) =>
          current?.id === project.id
            ? {
                ...current,
                isArchived:
                  !current.isArchived,
              }
            : current,
      );

      setProjectForArchive(null);
    };

  const handleDeleteProject =
    (project: Project) => {
      const confirmed =
        window.confirm(
          `Delete "${project.name}"?\n\nThis permanently removes the project from the current frontend dataset.`,
        );

      if (!confirmed) {
        return;
      }

      setProjectList(
        (currentProjects) =>
          currentProjects.filter(
            (item) =>
              item.id !==
              project.id,
          ),
      );

      if (
        selectedProject?.id ===
        project.id
      ) {
        setSelectedProject(null);
        setDetailsOpen(false);
      }

      if (
        editingProject?.id ===
        project.id
      ) {
        setEditingProject(null);
        setProjectDialogOpen(
          false,
        );
      }
    };

  const handleSaveTemplate =
    (
      template: ProjectTemplate,
    ) => {
      setTemplateList(
        (currentTemplates) => {
          const exists =
            currentTemplates.some(
              (item) =>
                item.id ===
                template.id,
            );

          if (exists) {
            return currentTemplates.map(
              (item) =>
                item.id ===
                template.id
                  ? template
                  : item,
            );
          }

          return [
            ...currentTemplates,
            template,
          ];
        },
      );

      setEditingTemplate(null);
      setTemplateDialogOpen(false);
    };

  const handleDeleteTemplate =
    (
      template: ProjectTemplate,
    ) => {
      const confirmed =
        window.confirm(
          `Delete "${template.name}"?\n\nProjects already created from this template will not be affected.`,
        );

      if (!confirmed) {
        return;
      }

      setTemplateList(
        (currentTemplates) =>
          currentTemplates.filter(
            (item) =>
              item.id !==
              template.id,
          ),
      );
    };

  return (
    <main className="space-y-7">
      <ProjectHeader
        title="Projects"
        description="Manage projects, teams, milestones, budgets and delivery progress."
      />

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

              <p className="text-xs text-muted-foreground">
                {archivedProjects.length} archived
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

      <ProjectToolbar
        search={search}
        onSearchChange={
          setSearch
        }
        status={status}
        onStatusChange={(value) =>
          setStatus(
            value ??
              "All Status",
          )
        }
        priority={priority}
        onPriorityChange={(
          value,
        ) =>
          setPriority(
            value ??
              "All Priority",
          )
        }
        scope={scope}
        onScopeChange={setScope}
        viewMode={viewMode}
        onViewModeChange={
          setViewMode
        }
        onCreateProject={
          handleCreateProject
        }
        onOpenTemplates={() =>
          setTemplatesOpen(true)
        }
      />

      {viewMode === "kanban" ? (
        <ProjectKanban
          projects={
            filteredProjects
          }
          onView={
            openProjectDetails
          }
          onEdit={
            openEditDialog
          }
          onArchive={
            requestArchive
          }
          onRestore={
            requestArchive
          }
          onDelete={
            handleDeleteProject
          }
        />
      ) : (
        <ProjectTable
          projects={
            filteredProjects
          }
          onView={
            openProjectDetails
          }
          onEdit={
            openEditDialog
          }
          onArchive={
            requestArchive
          }
          onRestore={
            requestArchive
          }
          onDelete={
            handleDeleteProject
          }
        />
      )}

      <ProjectDialog
        project={editingProject}
        template={
          selectedTemplate
        }
        open={
          projectDialogOpen
        }
        onOpenChange={(
          open: boolean,
        ) => {
          setProjectDialogOpen(
            open,
          );

          if (!open) {
            setEditingProject(
              null,
            );

            setSelectedTemplate(
              null,
            );
          }
        }}
        onSave={
          handleSaveProject
        }
      />

      <ProjectDetailsDialog
        project={
          selectedProject
        }
        open={detailsOpen}
        onOpenChange={
          setDetailsOpen
        }
      />

      <ProjectArchiveDialog
        project={
          projectForArchive
        }
        open={
          archiveDialogOpen
        }
        onOpenChange={(
          open: boolean,
        ) => {
          setArchiveDialogOpen(
            open,
          );

          if (!open) {
            setProjectForArchive(
              null,
            );
          }
        }}
        onConfirm={
          handleArchiveOrRestore
        }
      />

      <ProjectTemplatesDialog
        open={templatesOpen}
        onOpenChange={
          setTemplatesOpen
        }
        templates={
          templateList
        }
        onUseTemplate={
          handleUseTemplate
        }
        onCreateTemplate={() => {
          setEditingTemplate(
            null,
          );

          setTemplateDialogOpen(
            true,
          );
        }}
        onEditTemplate={(
          template,
        ) => {
          setEditingTemplate(
            template,
          );

          setTemplateDialogOpen(
            true,
          );
        }}
        onDeleteTemplate={
          handleDeleteTemplate
        }
      />

      <ProjectTemplateDialog
        open={
          templateDialogOpen
        }
        onOpenChange={(
          open: boolean,
        ) => {
          setTemplateDialogOpen(
            open,
          );

          if (!open) {
            setEditingTemplate(
              null,
            );
          }
        }}
        template={
          editingTemplate
        }
        onSave={
          handleSaveTemplate
        }
      />
    </main>
  );
}