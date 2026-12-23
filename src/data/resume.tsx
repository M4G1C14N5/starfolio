import type React from "react";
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
import profileData from "./profile-generated.json";
import projectsData from "./projects-generated.json";

type ProjectLink = { type: string; href: string };
type ProjectEntry = {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  description: string;
  technologies: string[];
  links: ProjectLink[];
  image: string;
  video: string;
};

type RawSkillEntry = {
  name: string;
  icon?: string;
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

const skillIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  python: Python,
  typescript: Typescript,
  postgresql: Postgresql,
  docker: Docker,
  nextjs: NextjsIconDark,
  react: ReactLight,
  nodejs: Nodejs,
  astro: Astro,
};

const projectLinkIconMap: Record<string, React.ReactNode> = {
  GitHub: <Icons.github className="size-3" />,
  Website: <Icons.globe className="size-3" />,
};

const projects = (projectsData as ProjectEntry[]).map((p) => ({
  ...p,
  links: p.links.map((link) => ({
    ...link,
    icon: projectLinkIconMap[link.type] ?? null,
  })),
}));

const skills: readonly SkillEntry[] = (profileData.skills as readonly RawSkillEntry[]).map(
  (skill) => ({
    name: skill.name,
    ...(skill.icon && skillIconMap[skill.icon] ? { icon: skillIconMap[skill.icon] } : {}),
  })
);

export const DATA = {
  name: profileData.name,
  initials: profileData.initials,
  url: profileData.url,
  location: profileData.location,
  locationLink: profileData.locationLink,
  description: profileData.description,
  summary: profileData.summary,
  avatarUrl: profileData.avatarUrl,
  ogImage: profileData.ogImage,
  sections: {
    about: { order: 1, enabled: true, heading: "About" },
    work: { order: 2, enabled: true, heading: "Work Experience", presentLabel: "Present" },
    education: { order: 3, enabled: true, heading: "Education" },
    skills: { order: 4, enabled: true, heading: "Skills" },
    projects: {
      order: 5,
      enabled: true,
      label: "My Projects",
      heading: "Check out my latest work",
      text: "Selected data engineering, machine learning, and AI projects.",
    },
    hackathons: {
      order: 7,
      enabled: false,
      label: "Hackathons",
      heading: "I like building things",
      text: "During my time in university, I attended {count}+ hackathons. People from around the country would come together and build incredible things in 2-3 days. It was eye-opening to see the endless possibilities brought to life by a group of motivated and passionate individuals.",
    },
    photos: {
      order: 6,
      enabled: false,
      heading: "My Recent Travels",
    },
    contact: {
      order: 8,
      enabled: true,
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
    email: profileData.contact.email,
    social: {
      GitHub: {
        name: "GitHub",
        url: profileData.contact.githubUrl,
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: profileData.contact.linkedinUrl,
        icon: Icons.linkedin,
        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: profileData.contact.resumeUrl,
        icon: FileText,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: `mailto:${profileData.contact.email}`,
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: profileData.work,
  education: profileData.education,
  projects,
} as const;
