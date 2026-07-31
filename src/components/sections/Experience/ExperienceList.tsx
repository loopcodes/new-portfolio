import { motion } from "framer-motion";

import ExperienceCard from "./ExperienceCard";

import { experiences } from "@/data/experience";

import { containerVariants } from "@/animations/experience";

export default function ExperienceList() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      className="mt-20 space-y-8"
    >
      {experiences.map((experience) => (
        <ExperienceCard
          key={experience.id}
          experience={experience}
        />
      ))}
    </motion.div>
  );
}