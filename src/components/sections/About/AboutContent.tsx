import { motion } from "framer-motion";

import { aboutItemVariants } from "@/animations/about";

export default function AboutContent() {
  return (
    <motion.div
      variants={aboutItemVariants}
      className="mx-auto mt-20 max-w-4xl"
    >
      <p className="text-lg leading-9 text-zinc-300">
        I'm a frontend developer focused on building modern, performant and
        accessible web applications. I enjoy transforming ideas into products
        that are intuitive, responsive and built with long-term maintainability
        in mind.
      </p>

      <p className="mt-8 text-lg leading-9 text-zinc-400">
        Over the years, I've worked on business websites, internal tools and
        personal products using React, TypeScript and modern frontend
        technologies. I'm currently expanding my backend knowledge to build more
        complete, scalable applications while continuing to refine my frontend
        craft.
      </p>
    </motion.div>
  );
}
