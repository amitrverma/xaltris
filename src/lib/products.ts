import type { StudyId } from './case-studies'

export type Project = {
  id: StudyId
  kind: 'Independent product' | 'Vibe to Viable' | 'MVP' | 'Client engagement' | 'New product development' | 'Enterprise experience'
  category: string
  title: string
  context: string
  summary: string
  outcome: string
  engineering: string
  tags: string[]
  websiteHref?: string
}

export const projects: Project[] = [
  {
    id: "veltrix",
    kind: "New product development",
    category: "Recruitment",
    title: "Veltrix Connect",
    context: "How can two companies share a candidate without losing control of the hiring record?",
    summary: "Employers and agencies used email and spreadsheets to manage hiring. I built a marketplace where verified partners can agree on a role, share candidates privately and track payments.",
    outcome: "Each partner can see what’s waiting for them and check the history of a hiring decision.",
    engineering: "Server checks restrict candidate records to approved hiring partners. Operators can trace approvals and payments.",
    tags: ["Next.js and FastAPI","PostgreSQL","B2B marketplace"],
    websiteHref: "https://www.veltrixconnect.com/",
  },
  {
    id: "sarasai",
    kind: "New product development",
    category: "Cloud training",
    title: "SarasAI Cloud Labs",
    context: "Who checks an AI-generated lab before it uses cloud resources?",
    summary: "Instructors used to set up each exercise by hand. I built a tool that turns a lesson objective into instructions, a marking guide and a plan for the cloud resources students need.",
    outcome: "An instructor reviews the lab before it runs. The system uses approved services, records what it creates and cleans up afterwards.",
    engineering: "Instructors review proposed labs before provisioning. The platform checks cloud permissions and allowed services, then records setup and clean-up.",
    tags: ["React, Vite, and Tailwind","FastAPI","Gemini","ChromaDB","PostgreSQL"],
    websiteHref: "https://cloud-lab-frontend-240554129702.us-central1.run.app/",
  },
  {
    id: "stocai",
    kind: "New product development",
    category: "Career development",
    title: "Better Corporate Life",
    context: "How can coaching pick up where the last session ended?",
    summary: "I built and maintain a platform that brings courses, guided exercises and coaching together. Its AI assistant uses course material and each learner’s progress to guide reflection.",
    outcome: "Learners can pick up where they left off and see how their goals and challenges change over time.",
    engineering: "The assistant retrieves relevant course material and uses earlier responses and progress to pick up each learner’s coaching context.",
    tags: ["React and FastAPI","PostgreSQL and pgvector","OpenAI","RAG"],
    websiteHref: "https://www.bettercorporatelife.com/",
  },
  {
    id: "catalyser",
    kind: "Vibe to Viable",
    category: "Architecture and interior design",
    title: "Catalyser",
    websiteHref: "https://catalyser-roan.vercel.app/",
    context: "How does a design studio manage project finances across several sites?",
    summary: "I turned an AI-built prototype into a shared financial workspace for architecture and interior design studios, bringing project budgets, invoices, payments and contractor ledgers together.",
    outcome: "The team can reconcile payments across projects, review margins after salaries and overheads, and control access to financial records and documents.",
    engineering: "I added individual sign-ins, studio workspaces and private document storage. The database limits staff to their assigned projects.",
    tags: ["React","TypeScript","Supabase","PostgreSQL"],
  },
  {
    id: "panoptic",
    kind: "Independent product",
    category: "Personal attention analytics",
    title: "Panoptic",
    websiteHref: "https://panoptic.xaltris.com/",
    context: "How do you recognise and change your own attention patterns?",
    summary: "I built a Windows app, browser extension and web dashboard that let people retrace their day, spot patterns across apps and sites, and choose when to intervene.",
    outcome: "People can compare sessions, set pauses or blocks, schedule breaks and control what they keep on their computer and in the cloud.",
    engineering: "The desktop app queues activity offline. People can export local records, manage cloud history separately and choose when to pause or block a site.",
    tags: ["Rust","Tauri","Next.js","PostgreSQL","Browser extensions"],
  },
  {
    id: "virtuoso",
    kind: "MVP",
    category: "Restaurant market intelligence",
    title: "Virtuoso Intelligence",
    context: "How are local tastes changing across restaurants and cuisines?",
    summary: "I built a market intelligence MVP that discovers restaurants, analyses diner reviews and tracks how interest in dishes and cuisines changes across markets.",
    outcome: "Teams can compare sentiment, momentum and restaurant coverage, investigate emerging dishes and trace weekly findings back to individual reviews.",
    engineering: "A shared dish catalogue groups alternate names. Analysts can filter by market and cuisine and trace trends to source reviews. Review mentions alone cannot establish sales.",
    tags: ["Python","FastAPI","React","PostgreSQL","Natural language processing"],
  },
  {
    id: "corporate-longitudinal",
    kind: "Enterprise experience",
    category: "Enterprise engineering",
    title: "Prior corporate experience",
    context: "How can teams manage work that depends on spreadsheets, email and manual follow-up?",
    summary: "Before Xaltris, my work ranged from business process management (BPM) at Cordys and iNautix / BNY Mellon to building 16 enterprise software solutions at Capita for work allocation, quality review, employee services and other business functions.",
    outcome: "Capita teams could allocate and review work, access employee services and keep records of approvals, controls and assets in the software.",
    engineering: "At Capita, WorkWatch routed queues by skill and priority, Exion showed live capacity, iQAT sampled quality reviews and DigiScore brought reporting together. Twelve further applications covered business and employee services.",
    tags: ["Workflow automation", "Business intelligence", "Enterprise integration", "Azure"],
  },
]

export const selectedWork = projects.filter(project => project.kind !== 'Enterprise experience')
