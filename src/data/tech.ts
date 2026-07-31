import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiVite,
  SiSupabase,
  SiFirebase,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiFigma,
  SiRailway,
  SiNetlify,
  SiFramer,
  SiPostman,
  SiCpanel,
  SiSolidity,
} from "react-icons/si";

import { TbApi, TbSql } from "react-icons/tb";

export const techStack = [
  {
    title: "Frontend",
    technologies: [
      {
        name: "React",
        icon: SiReact,
      },

      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
      },
      {
        name: "Framer Motion",
        icon: SiFramer,
      },
      {
        name: "Vite",
        icon: SiVite,
      },
    ],
  },

  {
    title: "Backend",
    technologies: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
      },
      {
        name: "Express",
        icon: SiExpress,
      },
      {
        name: "PostgresSQL",
        icon: SiPostgresql,
      },
            {
        name: "Rest APIs",
        icon: TbApi,
      },
    ],
  },

  {
    title: "Languages",
    technologies: [
      {
        name: "TypeScript",
        icon: SiTypescript,
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
      },
            {
        name: "SQL",
        icon: TbSql,
      },
      {
        name: "Solidity",
        icon: SiSolidity,
      },
    ],
  },

  {
    title: "Database",
    technologies: [
      {
        name: "Supabase",
        icon: SiSupabase,
      },
      {
        name: "Firebase",
        icon: SiFirebase,
      },
    ],
  },

  {
    title: "Tools",
    technologies: [
      {
        name: "Git",
        icon: SiGit,
      },
      {
        name: "Github",
        icon: SiGithub,
      },
      {
        name: "Figma",
        icon: SiFigma,
      },
      {
        name: "Postman",
        icon: SiPostman,
      },
    ],
  },

  {
    title: "Deployment",
    technologies: [
      {
        name: "Railway",
        icon: SiRailway,
      },
      {
        name: "Netlify",
        icon: SiNetlify,
      },
      {
        name: "CPanel",
        icon: SiCpanel,
      },
    ],
  },
];
