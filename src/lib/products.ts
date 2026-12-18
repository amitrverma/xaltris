import type { StudyId } from './case-studies'

export type Project = {
  id: StudyId
  kind: 'Independent product' | 'Vibe to Viable' | 'Client engagement' | 'Enterprise experience'
  category: string
  title: string
  context: string
  summary: string
  outcome: string
  tags: string[]
  websiteHref?: string
}

export const projects: Project[] = [
  {
    id: "veltrix",
    kind: "Client engagement",
    category: "Recruitment",
    title: "Veltrix Global Connect",
    context: "How can two companies share a candidate without losing control of the hiring record?",
    summary: "Employers and agencies used email and spreadsheets to manage hiring. I built a marketplace where verified partners can agree on a role, share candidates privately and track payments.",
    outcome: "Each partner can see what’s waiting for them and check the history of a hiring decision.",
    tags: ["Next.js and FastAPI","PostgreSQL","B2B marketplace"],
    websiteHref: "https://www.veltrixconnect.com/",
  },
  {
    id: "sarasai",
    kind: "Client engagement",
    category: "Cloud training",
    title: "SarasAI Cloud Labs",
    context: "Who checks an AI-generated lab before it uses cloud resources?",
    summary: "Instructors used to set up each exercise by hand. I built a tool that turns a lesson objective into instructions, a marking guide and a plan for the cloud resources students need.",
    outcome: "An instructor reviews the lab before it runs. The system uses approved services, records what it creates and cleans up afterwards.",
    tags: ["React, Vite, and Tailwind","FastAPI","Gemini","ChromaDB","PostgreSQL"],
    websiteHref: "https://cloud-lab-frontend-240554129702.us-central1.run.app/",
  },
  {
    id: "virtuoso",
    kind: "Client engagement",
    category: "Restaurant market intelligence",
    title: "Virtuoso Intelligence",
    context: "How are local tastes changing across restaurants and cuisines?",
    summary: "I built a market intelligence platform that discovers restaurants, analyses diner reviews and tracks how interest in dishes and cuisines changes across markets.",
    outcome: "Teams can compare sentiment, momentum and restaurant coverage, investigate emerging dishes and trace weekly findings back to individual reviews.",
    tags: ["Python","FastAPI","React","PostgreSQL","Natural language processing"],
  },
  {
    id: "stocai",
    kind: "Client engagement",
    category: "Career development",
    title: "Better Corporate Life",
    context: "How can coaching pick up where the last session ended?",
    summary: "I built and maintain a platform that brings courses, guided exercises and coaching together. Its AI assistant uses course material and each learner’s progress to guide reflection.",
    outcome: "Learners can pick up where they left off and see how their goals and challenges change over time.",
    tags: ["React and FastAPI","PostgreSQL and pgvector","OpenAI","RAG"],
    websiteHref: "https://www.bettercorporatelife.com/",
  },
  {
    id: "ferox",
    kind: "Client engagement",
    category: "Business operations",
    title: "Ferox Tech Services",
    context: "How can supervisors spot delays before the next manual report?",
    summary: "I built Momentum for performance tracking and Flow for task management. Two proofs of concept explored e-commerce content checks and guidance drawn from recorded calls.",
    outcome: "The work demonstrated how to track tasks and flag quality issues. It did not progress to wider operational use.",
    tags: ["React and .NET","Azure SQL","Workflow and AI POCs"],
    websiteHref: "https://www.ferox-ts.com/",
  },
  {
    id: "neurocient",
    kind: "Client engagement",
    category: "Habit tracking",
    title: "Neurocient Labs",
    context: "What can a missed day tell someone about their habits?",
    summary: "I built a tool for recording small actions, daily check-ins and the things that get in the way of a new habit.",
    outcome: "A weekly reflection helps people see what worked, spot recurring obstacles and choose one adjustment to try.",
    tags: ["React and FastAPI","PostgreSQL","OpenAI","Behavioural design"],
    websiteHref: "https://neurocient.com/",
  },
  {
    id: "catalyser",
    kind: "Vibe to Viable",
    category: "Architecture and interior design",
    title: "Catalyser",
    context: "How does a design studio manage project finances across several sites?",
    summary: "I turned an AI-built prototype into a shared financial workspace for architecture and interior design studios, bringing project budgets, invoices, payments and contractor ledgers together.",
    outcome: "The team can reconcile payments across projects, review margins after salaries and overheads, and control access to financial records and documents.",
    tags: ["React","TypeScript","Supabase","PostgreSQL"],
  },
  {
    id: "panoptic",
    kind: "Independent product",
    category: "Personal attention analytics",
    title: "Panoptic",
    context: "How do you recognise and change your own attention patterns?",
    summary: "I built a Windows app, browser extension and web dashboard that let people retrace their day, spot patterns across apps and sites, and choose when to intervene.",
    outcome: "People can compare sessions, set pauses or blocks, schedule breaks and control what they keep on their computer and in the cloud.",
    tags: ["Rust","Tauri","Next.js","PostgreSQL","Browser extensions"],
  },
  {
    id: "corporate-longitudinal",
    kind: "Enterprise experience",
    category: "Enterprise engineering",
    title: "Enterprise systems at scale",
    context: "Where does a case lose time as it moves between teams?",
    summary: "Across two decades in engineering and leadership, I helped build operational systems used by thousands of people across sites and business functions.",
    outcome: "Some implementations cut end-to-end cycle times by double-digit percentages. Teams also gained a clearer audit history and relied less on manual coordination.",
    tags: ["Enterprise SSO","Relational databases","API integration","Operational analytics"],
  },
]

export const selectedWork = projects.filter(project =>
  ['veltrix', 'sarasai', 'virtuoso', 'stocai', 'catalyser', 'panoptic'].includes(project.id)
)
