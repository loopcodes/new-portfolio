import { motion } from "framer-motion";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

import ContactContent from "./ContactContent";
import { contactContainerVariants } from "@/animations/contact";

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        badge="Contact"
        title="Let's build something great together."
        description="Whether you have a project, an opportunity, or just want to say hello, I'd love to hear from you."
      />

      <motion.div
        variants={contactContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.2,
        }}
      >
        <ContactContent />
      </motion.div>
    </Section>
  );
}
