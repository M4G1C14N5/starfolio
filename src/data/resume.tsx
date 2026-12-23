import { Icons } from "@/components/icons";
import { House, Library, FileText } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Astro } from "@/components/ui/svgs/astro";
import projectsData from "../data/projects-generated.json";

type ProjectLink = { type: string; href: string };
type ProjectEntry = {
  title: string; href: string; dates: string; active: boolean;
  description: string; technologies: string[]; links: ProjectLink[];
  image: string; video: string;
};

type SkillEntry = {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
};

type PhotoEntry = {
  src: string;
  alt: string;
};

type HackathonEntry = {
  title: string;
  dates: string;
  location: string;
  description: string;
  image?: string;
  links?: readonly { title: string; href: string; icon?: React.ReactNode }[];
};

const iconMap: Record<string, React.ReactNode> = {
  GitHub: <Icons.github className="size-3" />,
  Website: <Icons.globe className="size-3" />,
};

const curatedProjects: ProjectEntry[] = [
  {
    title: "Mission Control",
    href: "https://github.com/M4G1C14N5/mission-control",
    dates: "Jun 2025 - Present",
    active: true,
    description:
      "Task-orchestration platform (165 commits, ~24k lines JS/TS/SQL) that dispatches work to 4 AI agents, monitors collector health, alerts, and quota usage, and reports results to Discord.",
    technologies: [
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "Node.js",
      "Docker",
      "SQL",
    ],
    links: [
      {
        type: "GitHub",
        href: "https://github.com/M4G1C14N5/mission-control",
      },
    ],
    image: "/projects/mission-control.webp",
    video: "",
  },
  {
    title: "Self-Hosted Homelab",
    href: "",
    dates: "Jun 2025 - Present",
    active: true,
    description:
      "Administer 2 bare-metal Ubuntu servers hosting 14 apps, 9 services, and PostgreSQL via Coolify, exposed through Cloudflare Tunnels and Zero Trust Access over a ZeroTier private network.",
    technologies: [
      "Ubuntu",
      "Docker",
      "Coolify",
      "Cloudflare Zero Trust",
      "ZeroTier",
      "PostgreSQL",
    ],
    links: [],
    image: "/projects/homelab.webp",
    video: "",
  },
];

const generatedProjects = projectsData as ProjectEntry[];
const orderedProjects: ProjectEntry[] = [
  ...generatedProjects.slice(0, 1),
  ...curatedProjects,
  ...generatedProjects.slice(1),
];

const projects = orderedProjects.map((p) => ({
  ...p,
  links: p.links.map((link) => ({ ...link, icon: iconMap[link.type] ?? null })),
}));

const skills: readonly SkillEntry[] = [
  { name: "Python", icon: Python },
  { name: "TypeScript", icon: Typescript },
  { name: "SQL" },
  { name: "Bash" },
  { name: "PostgreSQL", icon: Postgresql },
  { name: "BigQuery" },
  { name: "pandas" },
  { name: "scikit-learn" },
  { name: "Apache Airflow" },
  { name: "Linux" },
  { name: "Docker", icon: Docker },
  { name: "REST APIs" },
  { name: "Next.js", icon: NextjsIconDark },
  { name: "React", icon: ReactLight },
  { name: "Node.js", icon: Nodejs },
  { name: "Astro", icon: Astro },
  { name: "Streamlit" },
  { name: "SwiftUI" },
  { name: "Supabase" },
  { name: "Stripe" },
];

export const DATA = {
  name: "Thomas Tsangou",
  initials: "TT",
  url: "https://thomas.camuedlabs.org",
  location: "New York, NY",
  locationLink: "https://www.google.com/maps/place/New+York,+NY",
  description:
    "Data & infrastructure engineer and bilingual technical instructor building Python ETL pipelines, Docker systems, and production-ready ML.",
  summary:
    "Computer Science student (bachelor's coursework, one course remaining; A.A.S. completed) and bilingual (English/French) technical instructor specializing in the infrastructure and automation required to bring data and ML models to production. Experience spans Linux system administration, Docker orchestration, database migrations, and Python ETL/ELT pipelines at the intersection of infrastructure, data, and machine learning.",
  avatarUrl: "/avatar.webp",
  ogImage: "/og_image.png",
  sections: {
    about: { order: 1, enabled: true, heading: "About" },
    work: { order: 2, enabled: true, heading: "Work Experience", presentLabel: "Present" },
    education: { order: 3, enabled: true, heading: "Education" },
    skills: { order: 4, enabled: true, heading: "Skills" },
    projects: {
      order: 5, enabled: true,
      label: "My Projects",
      heading: "Check out my latest work",
      text: "Selected data engineering, machine learning, and AI projects.",
    },
    hackathons: {
      order: 7, enabled: false, // disabling hackathons section as not relevant
      label: "Hackathons",
      heading: "I like building things",
      text: "During my time in university, I attended {count}+ hackathons. People from around the country would come together and build incredible things in 2-3 days. It was eye-opening to see the endless possibilities brought to life by a group of motivated and passionate individuals.",
    },
    photos: {
      order: 6, enabled: false, // disable photos unless user has them
      heading: "My Recent Travels",
    },
    contact: {
      order: 8, enabled: true,
      label: "Contact",
      heading: "Get in Touch",
      text: "Want to chat? Send me an email and I'll respond as soon as I can.",
    },
  },
  photos: [] as readonly PhotoEntry[],
  hackathons: [] as readonly HackathonEntry[],
  skills,
  navbar: [
    { href: "/", icon: House, label: "Home" },
    { href: "/blog", icon: Library, label: "Blog" },
  ],
  contact: {
    email: "thomastsangou@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/M4G1C14N5",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/thomas-tsangou-ab99a218a/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: "/Thomas_Tsangou_Resume.pdf",
        icon: FileText,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:thomastsangou@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "LIAT (Certificat en Data Science)",
      href: "https://www.linkedin.com/company/loangotech/",
      badges: ["Education", "DevOps/MLOps"],
      location: "Remote",
      title: "DevOps and MLOps Instructor",
      logoUrl: "/logos/liat.webp",
      start: "Nov 2026",
      end: "Present",
      description:
        "Teach CDS213 (DevOps and MLOps) with weekly live sessions for a data science certificate program. Design course content, hands-on labs, quizzes, and the final project, guiding students with Linux (WSL), Python, and Git through shipping a running project in their own GitHub repository. Deliver bilingual instruction with English materials and French explanations and quizzes.",
    },
    {
      company: "Focus Mind Tutoring",
      href: "https://www.linkedin.com/company/focus-minds-tutoring/",
      badges: ["iOS", "Full-Stack"],
      location: "Newark, NJ",
      title: "Lead Developer (iOS app)",
      logoUrl: "/logos/focus-mind-tutoring.webp",
      start: "Oct 2026",
      end: "Present",
      description:
        "Delivered 6+ full-stack features for a production iOS tutoring app (SwiftUI, Supabase, Stripe, Stream Chat) with zero regressions across 1,020+ database tests and 425 app tests. Led a phased, zero-downtime multi-child account database migration across 58 database functions and 49 Swift files with exact pre/post reconciliation on $988.75 in live transactions. Built frequency-aware billing logic, led WCAG 2.1 AA contrast remediation (5 compliance-blocking fixes), and enforced dev/prod branch-isolation deployment gates.",
    },
    {
      company: "Work Ed",
      href: "https://worked.com/",
      badges: ["Education", "AI"],
      location: "New York, NY",
      title: "AI Instructor & Program Lead",
      logoUrl: "https://www.google.com/s2/favicons?domain=worked.com&sz=128",
      start: "Jan 2024",
      end: "Present",
      description:
        "Lead classes across ~3 programs per year, teaching AI concepts, prompt engineering, and chatbot development to 100+ students and guiding them through training classification models. Rated 4.96/5 (staff) and 4.83/5 (program) by participants of the Brooklyn STEAM Cyber/AI Pre-Apprenticeship program (2026 post-survey, n=23). Led AI workshops at Amazon for 60+ attendees.",
    },
    {
      company: "Morrison Mentors",
      href: "https://www.mmentors.org/",
      badges: ["Education", "STEAM"],
      location: "New York, NY",
      title: "Lead Instructor",
      logoUrl: "https://www.google.com/s2/favicons?domain=mmentors.org&sz=128",
      start: "Nov 2024",
      end: "Nov 2025",
      description:
        "Led STEAM education programs in robotics, programming, and web design. Taught students to apply the scientific method to structure and visualize data sets.",
    },
    {
      company: "Headstarter AI",
      href: "https://headstarter.co/",
      badges: ["Fellowship"],
      location: "Remote",
      title: "Software Engineering Fellow",
      logoUrl: "https://www.google.com/s2/favicons?domain=headstarter.co&sz=128",
      start: "Jul 2024",
      end: "Dec 2024",
      description:
        "Completed an intensive 7-week fellowship focused on shipping production-ready code. Built and deployed 5 AI applications, prioritizing rapid prototyping and clean architecture.",
    },
    {
      company: "IBM Corporation",
      href: "https://ibm.com",
      badges: ["Data Engineering"],
      location: "New York, NY",
      title: "Data Engineering Intern (Security)",
      logoUrl: "https://www.google.com/s2/favicons?domain=ibm.com&sz=128",
      start: "Feb 2023",
      end: "Jan 2024",
      description:
        "Automated onboarding of 10,000 databases into IBM Guardium using Python and REST APIs, cutting onboarding time from hours to minutes and clearing a massive data-governance backlog. Embedded Python and pandas directly into Power BI, generated detailed reports with pandas, and automated Excel workflows with pywin32.",
    },
    {
      company: "IBM Corporation",
      href: "https://ibm.com",
      badges: ["Software Engineering"],
      location: "New York, NY",
      title: "Talent Acquisition Intern",
      logoUrl: "https://www.google.com/s2/favicons?domain=ibm.com&sz=128",
      start: "Jun 2022",
      end: "Dec 2022",
      description:
        "Maintained new features for Select for IBM (SFI) alongside developers and stakeholders. Managed and optimized a Cloudant (NoSQL) database with TypeScript.",
    },
  ],
  education: [
    {
      school: "Hunter College / CUNY",
      href: "https://hunter.cuny.edu",
      degree: "B.A. Computer Science, Minor in Mathematics (one course remaining)",
      logoUrl: "https://www.google.com/s2/favicons?domain=hunter.cuny.edu&sz=128",
      start: "Aug 2020",
      end: "Expected May 2027",
    },
    {
      school: "NYC College of Technology / CUNY",
      href: "https://citytech.cuny.edu",
      degree: "A.A.S. Computer Systems Technology",
      logoUrl: "https://www.google.com/s2/favicons?domain=citytech.cuny.edu&sz=128",
      start: "Aug 2017",
      end: "Aug 2020",
    },
  ],
  projects,
} as const;
