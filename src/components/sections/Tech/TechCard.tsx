import { motion } from "framer-motion";

import type { Technology } from "@/types/tech";

interface Props {
  tech: Technology;
}


export default function TechCard({ tech }: Props){
      const Icon = tech.icon;

  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.03,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
        flex
        flex-col
        items-center
        justify-center
        rounded-2xl
        border
        border-zinc-800
        bg-zinc-900
        p-6
        
      "
    >
<Icon className="text-4xl text-blue-400" />

      <p className="mt-4 text-center text-sm font-medium">
        {tech.name}
      </p>
    </motion.div>
  );
}