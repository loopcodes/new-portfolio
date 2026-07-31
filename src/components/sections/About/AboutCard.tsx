import { motion } from "framer-motion";

import { cardVariants } from "@/animations/about";

interface AboutCardProps {
  title: string;
  description: string;
}

export default function AboutCard({
  title,
  description,
}: AboutCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-900
        p-8
        hover:-translate-y-1 
        hover:border-blue-500/30
      "
    >
      <h3 className="text-lg font-semibold">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-zinc-400">
        {description}
      </p>
    </motion.article>
  );
}