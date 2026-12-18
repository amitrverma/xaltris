import {
  Activity, BookOpen, Boxes, CalendarDays, ChartNoAxesCombined, CheckCheck,
  ClipboardCheck, Cloud, Database, FileCheck, GitBranch, History, KeyRound, Layers,
  LockKeyhole, MessagesSquare, Network, NotebookPen, Search, ShieldCheck,
  SlidersHorizontal, Target, Timer, Users, type LucideIcon,
} from 'lucide-react'
import type { studies } from '@/lib/case-studies'

type Overview = {
  intro: string
  label: string
  heading: string
  engineering: string
  decisions: [LucideIcon, string, string][]
  stack: string
  result: string
  outcome: string
}

export const overviews: Record<keyof typeof studies, Overview> = {
  veltrix: {
    intro: 'I built a recruitment marketplace where verified employers and agencies can find each other, agree on a role and share candidate profiles privately.',
    label: 'How the marketplace works',
    heading: 'Share the role. Protect candidate details.',
    engineering: 'The rules behind the workflow',
    decisions: [
      [KeyRound, 'Control access', 'The server checks roles and verification status before it returns sensitive records.'],
      [GitBranch, 'Separate each partnership', 'An agency can see an open role without seeing another agency’s candidates.'],
      [BookOpen, 'Keep a record', 'Operators can trace approvals, review pending tasks and check payment records.'],
    ],
    stack: 'Next.js · React · TypeScript · Python · FastAPI · PostgreSQL',
    result: 'One place to follow a hiring decision.',
    outcome: 'Employers and agencies can see what needs their attention without piecing together email threads, phone calls and spreadsheets.',
  },
  sarasai: {
    intro: 'I built a tool that helps instructors turn a lesson objective into a practical cloud exercise, with instructions, a marking guide and a plan for the resources students need.',
    label: 'How a cloud lab runs',
    heading: 'An instructor reviews the plan before anything runs.',
    engineering: 'Keeping cloud use under control',
    decisions: [
      [Cloud, 'Limit the choices', 'The generator draws on an approved catalogue of services and patterns for AWS, Azure and Google Cloud.'],
      [ShieldCheck, 'Check the plan', 'The platform checks permissions, service restrictions and resource tags before provisioning.'],
      [History, 'Trace the session', 'A record of the lab connects the generated plan, resources and clean-up steps.'],
    ],
    stack: 'React · Vite · FastAPI · Gemini · ChromaDB · PostgreSQL',
    result: 'A lab the instructor can inspect and refine.',
    outcome: 'Instructors can review a complete exercise before students use it. The platform handles setup and clean-up and sends completion data back to the learning system.',
  },
  stocai: {
    intro: 'I built and maintain a career development platform that brings courses, guided exercises and coaching together. A learner can return to a workplace challenge across several sessions.',
    label: 'How coaching continues',
    heading: 'The next conversation starts with the last one.',
    engineering: 'What the assistant needs to remember',
    decisions: [
      [BookOpen, 'Use the course material', 'The assistant retrieves relevant course content to ground its responses in the programme.'],
      [MessagesSquare, 'Adapt to the task', 'Onboarding, analysing a workplace situation and guided reflection each use different instructions.'],
      [History, 'Connect sessions', 'Course progress and earlier responses give the assistant context when the learner comes back.'],
    ],
    stack: 'React · FastAPI · PostgreSQL · pgvector · OpenAI',
    result: 'Learners can revisit their progress.',
    outcome: 'A learner can return to an earlier goal, reflect on what happened at work and see how their challenges have changed over time.',
  },
  virtuoso: {
    intro: 'I built a market intelligence platform that analyses diner reviews so restaurant teams can investigate which dishes are attracting attention and why.',
    label: 'Reading a market signal',
    heading: 'What does a rise in ramen mentions mean?',
    engineering: 'Making comparisons meaningful',
    decisions: [
      [Layers, 'Group dish names', 'A shared catalogue connects alternate spellings and names while preserving distinctions between varieties.'],
      [Search, 'Read the context', 'A diner can praise one dish and criticise another in the same review. The analysis separates those opinions.'],
      [ChartNoAxesCombined, 'Compare like with like', 'Analysts can narrow a comparison by cuisine, restaurant type, location and period.'],
    ],
    stack: 'React · Vite · Python · FastAPI · PostgreSQL',
    result: 'A menu team can check the evidence.',
    outcome: 'Teams can trace a trend to the restaurants and reviews behind it. Review activity shows what diners discuss. Sales data would be needed to establish demand.',
  },
  ferox: {
    intro: 'I built two internal tools for supervisors at Ferox Tech Services. Two separate AI proofs of concept explored product quality checks and support for call centre agents.',
    label: 'Scope of the work',
    heading: 'Two internal tools and two experiments.',
    engineering: 'Where people make the decision',
    decisions: [
      [Activity, 'Make work visible', 'Supervisors can review time allocation and activity alongside deadlines and quality checks.'],
      [FileCheck, 'Compare with a reference', 'Lexel flags differences in prices, descriptions and images against an approved page.'],
      [MessagesSquare, 'Keep the agent in charge', 'LiveContext uses recorded calls to suggest actions. The call centre agent decides what to do.'],
    ],
    stack: 'React · .NET · Azure SQL · AWS',
    result: 'What the work demonstrated.',
    outcome: 'The tools demonstrated ways to track work and flag quality issues. The project did not reach wider rollout, so operational gains were not measured.',
  },
  neurocient: {
    intro: 'I built a habit tracker that brings together small actions, daily check-ins and the obstacles people encounter. Each week it turns those observations into a short reflection.',
    label: 'From daily notes to a weekly reflection',
    heading: 'What happened on the days you missed?',
    engineering: 'How a week becomes a reflection',
    decisions: [
      [NotebookPen, 'Record the circumstances', 'A check-in can capture effort and obstacles alongside whether someone completed an action.'],
      [CalendarDays, 'Review the whole week', 'The reflection draws on actual entries, including missed days and recurring difficulties.'],
      [Target, 'Leave room for choice', 'The user decides which adjustment to try next. The reflection gives them a starting point.'],
    ],
    stack: 'React · FastAPI · PostgreSQL · OpenAI',
    result: 'A practical next step for the week ahead.',
    outcome: 'People can look back at what helped, notice recurring obstacles and choose one change to try.',
  },
  catalyser: {
    intro: 'I took an AI-built prototype and turned it into a financial workspace for architecture and interior design studios managing several projects at once.',
    label: 'How the studio shares its books',
    heading: 'One set of records answers three questions.',
    engineering: 'Making a prototype dependable for shared use',
    decisions: [
      [Users, 'Separate contacts from users', 'Adding a supplier to the directory creates a financial relationship. Signing in requires an invitation and a role.'],
      [LockKeyhole, 'Enforce project access', 'The database limits staff access to the projects they are assigned and the records that belong to them.'],
      [CheckCheck, 'Verify saved changes', 'Browser tests edit a project, reopen it and check that the saved details are still there.'],
    ],
    stack: 'React · TypeScript · Vite · Supabase · PostgreSQL',
    result: 'A figure can be traced back to its source.',
    outcome: 'The studio can reconcile a contractor’s payments across sites, check a project’s remaining budget and review margins after salaries and overheads.',
  },
  panoptic: {
    intro: 'I built Panoptic independently to help people see how they move between apps and websites, then decide whether they want to change those patterns.',
    label: 'Reading an activity timeline',
    heading: 'Same hour in the inbox. Two different days.',
    engineering: 'Giving people control over their activity',
    decisions: [
      [Timer, 'Reconstruct the day', 'The desktop app and browser extension capture activity across applications and sites. The dashboard shows the sequence of visits.'],
      [SlidersHorizontal, 'Choose when to intervene', 'People can set a pause before opening a site, block it or schedule a break.'],
      [Database, 'Keep local and cloud history distinct', 'The desktop app queues activity offline. People can export local records and delete cloud history separately.'],
    ],
    stack: 'Rust · Tauri · SQLite · Next.js · PostgreSQL · Browser extensions',
    result: 'A pattern you can investigate.',
    outcome: 'People can see when switches cluster, try a pause and compare sessions. They decide whether those switches were useful or distracting.',
  },
  'corporate-longitudinal': {
    intro: 'Before Xaltris, I built software and led engineering teams at Cordys, iNautix / BNY Mellon and Capita. Our internal platforms supported thousands of people across sites and business functions.',
    label: 'Across multiple enterprise systems',
    heading: 'Where does a case lose time between teams?',
    engineering: 'Designing for day-to-day operations',
    decisions: [
      [Network, 'Follow the whole case', 'We mapped how work moved across teams and locations so managers could see where delays accumulated.'],
      [ClipboardCheck, 'Review the reviewers', 'Automated sampling supported quality checks and a second review of the assessments themselves.'],
      [Boxes, 'Connect existing systems', 'APIs linked workflow, quality and reporting systems. Enterprise sign-on connected access to existing identities.'],
    ],
    stack: 'Enterprise SSO · Relational databases · API integration · Operational analytics',
    result: 'Less time spent coordinating work.',
    outcome: 'Some implementations reduced end-to-end cycle times by double-digit percentages. Teams also gained a clearer audit history and relied less on manual coordination.',
  },
}
