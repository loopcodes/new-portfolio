import type { NavigationItem } from "@/types/navigation";

export const navigation: readonly NavigationItem[] = [
  { label: "Home", section: "/#home" },
  { label: "Projects", section: "/#projects" },
  { label: "About", section: "/#about" },
  { label: "Experience", section: "/#experience" },
    { label: "Tech Stack", section: "/#tech-stack" },
  { label: "Contact", section: "/#contact" },
] as const;

export const site = {
  name: "Paul",
  accent: ".",

  cta: {
    label: "Let's Talk",
    section: "/#contact",
  },
} as const;