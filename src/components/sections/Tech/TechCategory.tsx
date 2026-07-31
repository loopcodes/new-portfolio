import { motion } from "framer-motion";

import type { TechCategory } from "@/types/tech";

interface Props {
  category: TechCategory;
}

export default function TechCategory({
  category,
}: Props) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="
        rounded-3xl
        border
        border-zinc-800
        bg-linear-to-br
from-zinc-900
to-zinc-950
        p-8
        hover:border-blue-500/30
      "
    >
      <h3 className="text-2xl font-semibold">
        {category.title}
      </h3>

      <div className="mt-8 flex flex-wrap gap-3">
        {category.technologies.map((tech) => {
          const Icon = tech.icon;

          return (
            <div
              key={tech.name}
              className="
                flex
                items-center
                gap-2
                px-4
                py-2
                transition-all
               
              "
            >
              <Icon className="text-blue-400" />

              <span className="text-sm">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </motion.article>
  );
}