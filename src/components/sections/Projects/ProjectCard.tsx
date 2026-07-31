import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

import type { Project } from "@/types/project";
import { cardVariants } from "@/animations/projects";

import ProjectContent from "./ProjectContent";
import ProjectImage from "./ProjectImage";

interface ProjectCardProps {
  project: Project;
  reversed?: boolean;
}

export default function ProjectCard({
  project,
  reversed = false,
}: ProjectCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.25,
      }}
      className={cn(
        "grid overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 lg:grid-cols-2 hover:border-blue-500/30",
        reversed && "lg:[&>*:first-child]:order-2",
      )}
    >
      <ProjectContent project={project} />

      <ProjectImage project={project} />
    </motion.article>
  );
}
