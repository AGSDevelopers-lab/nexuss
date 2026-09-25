import type { ProjectTemplate } from "../types/project-template";

export const projectTemplates: ProjectTemplate[] = [
  {
    id: "template-software",
    name: "Software Product",
    description:
      "Structured template for application and software development projects.",

    defaultClient: "Internal",
    defaultPriority: "High",
    defaultRisk: "Medium",
    defaultStatus: "Planning",

    defaultBudget: 500000,
    defaultTeamSize: 6,

    milestones: [
      {
        id: "template-software-1",
        title: "Requirements & Planning",
      },
      {
        id: "template-software-2",
        title: "UI/UX Design",
      },
      {
        id: "template-software-3",
        title: "Development",
      },
      {
        id: "template-software-4",
        title: "Testing",
      },
      {
        id: "template-software-5",
        title: "Production Release",
      },
    ],
  },

  {
    id: "template-hr",
    name: "HR Initiative",
    description:
      "Template for employee, HR process and workforce improvement initiatives.",

    defaultClient: "Internal",
    defaultPriority: "Medium",
    defaultRisk: "Low",
    defaultStatus: "Planning",

    defaultBudget: 250000,
    defaultTeamSize: 4,

    milestones: [
      {
        id: "template-hr-1",
        title: "Requirements Gathering",
      },
      {
        id: "template-hr-2",
        title: "Process Design",
      },
      {
        id: "template-hr-3",
        title: "Implementation",
      },
      {
        id: "template-hr-4",
        title: "Rollout",
      },
    ],
  },

  {
    id: "template-marketing",
    name: "Marketing Campaign",
    description:
      "Template for planning and executing marketing campaigns and initiatives.",

    defaultClient: "",
    defaultPriority: "Medium",
    defaultRisk: "Medium",
    defaultStatus: "Planning",

    defaultBudget: 300000,
    defaultTeamSize: 5,

    milestones: [
      {
        id: "template-marketing-1",
        title: "Campaign Planning",
      },
      {
        id: "template-marketing-2",
        title: "Content Production",
      },
      {
        id: "template-marketing-3",
        title: "Campaign Launch",
      },
      {
        id: "template-marketing-4",
        title: "Performance Review",
      },
    ],
  },

  {
    id: "template-finance",
    name: "Finance & Payroll",
    description:
      "Template for payroll, finance automation and financial operations projects.",

    defaultClient: "Internal",
    defaultPriority: "High",
    defaultRisk: "High",
    defaultStatus: "Planning",

    defaultBudget: 400000,
    defaultTeamSize: 5,

    milestones: [
      {
        id: "template-finance-1",
        title: "Process Analysis",
      },
      {
        id: "template-finance-2",
        title: "Solution Design",
      },
      {
        id: "template-finance-3",
        title: "Implementation",
      },
      {
        id: "template-finance-4",
        title: "Validation",
      },
      {
        id: "template-finance-5",
        title: "Go Live",
      },
    ],
  },
];