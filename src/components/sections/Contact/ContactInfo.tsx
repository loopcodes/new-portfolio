import { motion } from "framer-motion";
import { contactCTA, contactItems } from "@/data/contact";

import Button from "@/components/ui/Button";
import ContactCard from "./ContactCard";
import SocialLinks from "./SocialLinks";

import {
  contactItemVariants,
} from "@/animations/contact";


export default function ContactInfo() {
  return (

    <motion.div variants={contactItemVariants}>
    <div className="space-y-5">
      {contactItems.map((item) => (
        <ContactCard
          key={item.title}
          item={item}
        />
      ))}

      <SocialLinks />

      <Button
        asChild
        variant="secondary"
        className="w-full"
      >
        <a
          href={contactCTA.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {contactCTA.label}
        </a>
      </Button>
    </div>
    </motion.div>
  );
}