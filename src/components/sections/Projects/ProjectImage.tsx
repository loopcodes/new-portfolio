import { motion } from "framer-motion";

import { imageVariants } from "@/animations/projects";
import type { Project } from "@/types/project";

interface ProjectImageProps {
  project: Project;
}

export default function ProjectImage({
  project,
}: ProjectImageProps) {
  return (
<motion.div
    variants={imageVariants}
    className="overflow-hidden"
>
    <motion.img
        src={project.image}
        alt={project.title}
        whileHover={{
            scale: 1.05,
        }}
        transition={{
            duration: .4,
        }}
        className="h-full w-full object-cover"
    />
</motion.div>
  );
}
