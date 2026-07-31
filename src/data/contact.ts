import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaInstagram
} from "react-icons/fa";

import type { ContactItem, SocialLink } from "@/types/contact";

export const contactItems: ContactItem[] = [
  {
    title: "Email",
    value: "osuigwepaul.o@gmail.com",
    href: "mailto:osuigwepaul.o@gmail.com",
    icon: FaEnvelope,
  },
  {
    title: "Phone",
    value: "+234 807 491 6871",
    href: "tel:+2348074916871",
    icon: FaPhone,
  },
  {
    title: "Based In",
    value: "Lagos, Nigeria",
    description:
      "Open to remote, freelance, contract & full-time opportunities.",
    href: "#",
    icon: FaMapMarkerAlt,
  },
];


export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/Loopcodes",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/paul-osuigwe",
    icon: FaLinkedin,
  },
  {
    label: "X",
    href: "https://mobile.twitter.com/POsuigwe",
    icon: FaTwitter,
  },
    {
    label: "Instagram",
    href: "https://instagram.com/paul.webdev",
    icon: FaInstagram,
  },
];

export const contactCTA = {
  label: "View Résumé",
  href: "https://docs.google.com/document/d/e/2PACX-1vTA8tjrmZe7hybSsSoAToJ-4j7y_IxhCTosDTXimWdsFuKT9raw-EQMaubOQ3DgbIRzhFdb9sYO4By1/pub",
};