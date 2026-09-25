import type { Employee } from "../types/employee";

export const employees: Employee[] = [
  {
    id: "1",
    employeeId: "EMP-1001",
    firstName: "Arjun",
    lastName: "Mehta",
    email: "arjun.mehta@company.com",
    department: "Engineering",
    designation: "Senior Software Engineer",
    manager: "Rahul Verma",
    employmentType: "Full Time",
    workLocation: "Kolkata",
    joinDate: "12 Jan 2024",
    status: "Active",

    emergencyContact: {
      name: "Neha Mehta",
      relationship: "Spouse",
      phone: "+91 98765 43210",
      email: "neha.mehta@example.com",
    },

    skills: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "System Design",
    ],

    education: [
      {
        id: "edu-1001",
        degree: "B.Tech in Computer Science",
        institution: "Jadavpur University",
        year: "2020",
      },
      {
        id: "edu-1002",
        degree: "Higher Secondary",
        institution: "Delhi Public School",
        year: "2016",
      },
    ],

    workExperience: [
      {
        id: "exp-1001",
        company: "TechNova Solutions",
        designation: "Software Engineer",
        startDate: "Jul 2020",
        endDate: "Dec 2023",
      },
      {
        id: "exp-1002",
        company: "Amrut Global Solutions",
        designation: "Senior Software Engineer",
        startDate: "Jan 2024",
        endDate: "Present",
      },
    ],

    documents: [
      {
        id: "doc-1001",
        name: "Aadhaar Card",
        type: "Identity",
        uploadedAt: "12 Jan 2024",
      },
      {
        id: "doc-1002",
        name: "PAN Card",
        type: "Identity",
        uploadedAt: "12 Jan 2024",
      },
      {
        id: "doc-1003",
        name: "Employment Contract",
        type: "Employment",
        uploadedAt: "12 Jan 2024",
      },
    ],

    assignedAssets: [
      {
        id: "asset-1001",
        name: "Dell Latitude 7440",
        assetId: "LAP-2044",
        assignedAt: "15 Jan 2024",
      },
      {
        id: "asset-1002",
        name: "Company Mobile",
        assetId: "MOB-1128",
        assignedAt: "15 Jan 2024",
      },
    ],

    timeline: [
      {
        id: "timeline-1001",
        type: "Joining",
        title: "Joined the organization",
        description:
          "Joined Amrut Global Solutions as a Software Engineer.",
        date: "12 Jan 2024",
      },
      {
        id: "timeline-1002",
        type: "Promotion",
        title: "Promoted to Senior Software Engineer",
        description:
          "Promoted based on performance and role progression.",
        date: "01 Jan 2025",
      },
      {
        id: "timeline-1003",
        type: "Salary Revision",
        title: "Annual salary revision",
        description:
          "Compensation revised as part of the annual review.",
        date: "01 Apr 2025",
      },
      {
        id: "timeline-1004",
        type: "Achievement",
        title: "Project excellence award",
        description:
          "Recognized for successful delivery of a critical engineering project.",
        date: "20 Dec 2025",
      },
    ],
  },

  {
    id: "2",
    employeeId: "EMP-1002",
    firstName: "Priya",
    lastName: "Sharma",
    email: "priya.sharma@company.com",
    department: "Human Resources",
    designation: "HR Executive",
    manager: "Sneha Banerjee",
    employmentType: "Full Time",
    workLocation: "Kolkata",
    joinDate: "03 Apr 2023",
    status: "Active",

    emergencyContact: {
      name: "Rakesh Sharma",
      relationship: "Father",
      phone: "+91 98310 22211",
      email: "rakesh.sharma@example.com",
    },

    skills: [
      "Recruitment",
      "Employee Relations",
      "HR Operations",
      "Payroll Coordination",
    ],

    education: [
      {
        id: "edu-2001",
        degree: "MBA in Human Resources",
        institution: "Xavier Business School",
        year: "2022",
      },
    ],

    workExperience: [
      {
        id: "exp-2001",
        company: "PeopleFirst HR",
        designation: "HR Associate",
        startDate: "Jun 2022",
        endDate: "Mar 2023",
      },
    ],

    documents: [
      {
        id: "doc-2001",
        name: "Aadhaar Card",
        type: "Identity",
        uploadedAt: "03 Apr 2023",
      },
      {
        id: "doc-2002",
        name: "Employment Contract",
        type: "Employment",
        uploadedAt: "03 Apr 2023",
      },
    ],

    assignedAssets: [
      {
        id: "asset-2001",
        name: "HP EliteBook",
        assetId: "LAP-1810",
        assignedAt: "05 Apr 2023",
      },
    ],

    timeline: [
      {
        id: "timeline-2001",
        type: "Joining",
        title: "Joined the organization",
        description:
          "Joined the Human Resources department as HR Executive.",
        date: "03 Apr 2023",
      },
      {
        id: "timeline-2002",
        type: "Department Change",
        title: "Moved to Human Resources",
        description:
          "Assigned permanently to the Human Resources department.",
        date: "03 Apr 2023",
      },
      {
        id: "timeline-2003",
        type: "Achievement",
        title: "Employee engagement award",
        description:
          "Recognized for improving employee engagement initiatives.",
        date: "15 Dec 2025",
      },
    ],
  },

  {
    id: "3",
    employeeId: "EMP-1003",
    firstName: "Rohan",
    lastName: "Das",
    email: "rohan.das@company.com",
    department: "Finance",
    designation: "Finance Manager",
    manager: "Ananya Roy",
    employmentType: "Full Time",
    workLocation: "Mumbai",
    joinDate: "18 Aug 2022",
    status: "Probation",

    emergencyContact: {
      name: "Mita Das",
      relationship: "Mother",
      phone: "+91 98700 33221",
    },

    skills: [
      "Financial Analysis",
      "Budgeting",
      "Forecasting",
      "Excel",
    ],

    education: [
      {
        id: "edu-3001",
        degree: "MBA in Finance",
        institution: "NMIMS",
        year: "2021",
      },
    ],

    workExperience: [
      {
        id: "exp-3001",
        company: "FinCore Ltd.",
        designation: "Financial Analyst",
        startDate: "Jul 2021",
        endDate: "Jul 2022",
      },
    ],

    documents: [
      {
        id: "doc-3001",
        name: "PAN Card",
        type: "Identity",
        uploadedAt: "18 Aug 2022",
      },
    ],

    assignedAssets: [
      {
        id: "asset-3001",
        name: "Lenovo ThinkPad",
        assetId: "LAP-1771",
        assignedAt: "20 Aug 2022",
      },
    ],

    timeline: [
      {
        id: "timeline-3001",
        type: "Joining",
        title: "Joined the organization",
        description:
          "Joined the Finance department.",
        date: "18 Aug 2022",
      },
      {
        id: "timeline-3002",
        type: "Salary Revision",
        title: "Compensation revision",
        description:
          "Compensation updated after annual review.",
        date: "01 Apr 2025",
      },
    ],
  },

  {
    id: "4",
    employeeId: "EMP-1004",
    firstName: "Sneha",
    lastName: "Kapoor",
    email: "sneha.kapoor@company.com",
    department: "Engineering",
    designation: "Software Engineer",
    manager: "Rahul Verma",
    employmentType: "Contract",
    workLocation: "Kolkata",
    joinDate: "15 Feb 2026",
    status: "Probation",

    emergencyContact: {
      name: "Ankit Kapoor",
      relationship: "Brother",
      phone: "+91 90070 22110",
    },

    skills: [
      "React",
      "JavaScript",
      "REST APIs",
    ],

    education: [
      {
        id: "edu-4001",
        degree: "BCA",
        institution: "Techno India University",
        year: "2024",
      },
    ],

    workExperience: [],

    documents: [
      {
        id: "doc-4001",
        name: "Identity Proof",
        type: "Identity",
        uploadedAt: "15 Feb 2026",
      },
    ],

    assignedAssets: [
      {
        id: "asset-4001",
        name: "MacBook Pro",
        assetId: "LAP-2291",
        assignedAt: "15 Feb 2026",
      },
    ],

    timeline: [
      {
        id: "timeline-4001",
        type: "Joining",
        title: "Joined the organization",
        description:
          "Joined Engineering as Software Engineer.",
        date: "15 Feb 2026",
      },
    ],
  },

  {
    id: "5",
    employeeId: "EMP-1005",
    firstName: "Amit",
    lastName: "Roy",
    email: "amit.roy@company.com",
    department: "Sales",
    designation: "Sales Manager",
    manager: "Priya Das",
    employmentType: "Full Time",
    workLocation: "Bengaluru",
    joinDate: "21 Sep 2021",
    status: "Notice Period",

    emergencyContact: {
      name: "Rina Roy",
      relationship: "Spouse",
      phone: "+91 98888 44221",
    },

    skills: [
      "Sales Strategy",
      "CRM",
      "Negotiation",
      "Account Management",
    ],

    education: [
      {
        id: "edu-5001",
        degree: "BBA",
        institution: "St. Xavier's College",
        year: "2018",
      },
    ],

    workExperience: [
      {
        id: "exp-5001",
        company: "MarketEdge",
        designation: "Account Executive",
        startDate: "Jun 2018",
        endDate: "Aug 2021",
      },
    ],

    documents: [
      {
        id: "doc-5001",
        name: "Employment Contract",
        type: "Employment",
        uploadedAt: "21 Sep 2021",
      },
    ],

    assignedAssets: [
      {
        id: "asset-5001",
        name: "Dell Latitude",
        assetId: "LAP-1220",
        assignedAt: "25 Sep 2021",
      },
    ],

    timeline: [
      {
        id: "timeline-5001",
        type: "Joining",
        title: "Joined the organization",
        description:
          "Joined the Sales department.",
        date: "21 Sep 2021",
      },
      {
        id: "timeline-5002",
        type: "Promotion",
        title: "Promoted to Sales Manager",
        description:
          "Promoted to manage the regional sales team.",
        date: "01 Jan 2024",
      },
      {
        id: "timeline-5003",
        type: "Department Change",
        title: "Moved to Bengaluru region",
        description:
          "Transferred to the Bengaluru sales region.",
        date: "01 Jun 2024",
      },
    ],
  },

  {
    id: "6",
    employeeId: "EMP-1006",
    firstName: "Meera",
    lastName: "Nair",
    email: "meera.nair@company.com",
    department: "Marketing",
    designation: "Marketing Executive",
    manager: "Aditi Sen",
    employmentType: "Part Time",
    workLocation: "Kolkata",
    joinDate: "08 Jun 2025",
    status: "Active",

    emergencyContact: {
      name: "Vijay Nair",
      relationship: "Father",
      phone: "+91 98801 66554",
    },

    skills: [
      "Digital Marketing",
      "Content Writing",
      "SEO",
      "Social Media",
    ],

    education: [
      {
        id: "edu-6001",
        degree: "B.Com",
        institution: "Calcutta University",
        year: "2024",
      },
    ],

    workExperience: [],

    documents: [
      {
        id: "doc-6001",
        name: "Identity Proof",
        type: "Identity",
        uploadedAt: "08 Jun 2025",
      },
    ],

    assignedAssets: [],

    timeline: [
      {
        id: "timeline-6001",
        type: "Joining",
        title: "Joined the organization",
        description:
          "Joined Marketing as Marketing Executive.",
        date: "08 Jun 2025",
      },
      {
        id: "timeline-6002",
        type: "Achievement",
        title: "Campaign performance award",
        description:
          "Recognized for contributing to a successful marketing campaign.",
        date: "12 Dec 2025",
      },
    ],
  },
];