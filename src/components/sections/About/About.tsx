import { motion } from "framer-motion";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

import AboutContent from "./AboutContent";
import AboutFocus from "./AboutFocus";
import Philosophy from "./Philosophy";

import { aboutContainerVariants } from "@/animations/about";

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        badge="About"
        title="Building experiences, not just interfaces."
        description="I enjoy solving problems through thoughtful design and well-crafted code."
      />

      <motion.div
        variants={aboutContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.2,
        }}
      >
        <AboutContent />

        <AboutFocus />

        <Philosophy />
      </motion.div>
    </Section>
  );
}