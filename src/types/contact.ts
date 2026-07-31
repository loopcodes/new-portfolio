import type { IconType } from "react-icons";

export interface ContactItem {
  title: string;
  value: string;
  href: string;
  description?: string;
  icon: IconType;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}