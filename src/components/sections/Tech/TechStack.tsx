import { motion } from "framer-motion";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

import TechGrid from "./TechGrid";
import { techContainerVariants } from "@/animations/tech";

export default function TechStack() {
  return (
    <Section id="tech-stack">
      <SectionHeading
        badge="Tech Stack"
        title="Technologies I work with"
        description="The tools and technologies I use to build performant, scalable and user-friendly web applications."
      />

      <motion.div
        variants={techContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.2,
        }}
      >
        <TechGrid />
      </motion.div>
    </Section>
  );
}
