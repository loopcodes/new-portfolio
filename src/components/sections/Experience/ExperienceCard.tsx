import { motion } from "framer-motion";

import type { Experience } from "@/types/experience";

import ExperienceHeader from "./ExperienceHeader";
import ExperienceBody from "./ExperienceBody";

import { cardVariants } from "@/animations/experience";

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.25,
      }}
      className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 hover:border-blue-500/30"
    >
      <ExperienceHeader experience={experience} />

      <ExperienceBody experience={experience} />
    </motion.article>
  );
}