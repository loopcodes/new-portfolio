import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

import { projects } from "@/data/projects";
import { containerVariants } from "@/animations/projects";

export default function ArchiveProjects() {
  const archiveProjects = projects.slice(4);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      className="grid gap-10"
    >
{archiveProjects.map((project, index) => (
  <ProjectCard
    key={project.id}
    project={project}
    reversed={index % 2 !== 0}
  />
))}
    </motion.div>
  );
}