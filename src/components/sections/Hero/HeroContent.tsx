import { motion } from "framer-motion";

import HeroActions from "./HeroActions";
import HeroAvailability from "./HeroAvailability";

import { containerVariants, itemVariants } from "@/animations/hero";

export default function HeroContent() {
  return (
    <motion.div
      variants={containerVariants}
      viewport={{ once: true, amount: 0.3 }}
      initial="hidden"
      whileInView="visible"
    >
      <motion.div variants={itemVariants}>
        <HeroAvailability />
      </motion.div>

      <motion.h1
        variants={itemVariants}
        className="mt-8 text-5xl font-semibold leading-tight tracking-tight md:text-8xl"
      >
        Building modern digital experiences.
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="mt-8 max-w-xl text-lg leading-8 text-zinc-400"
      >
        I design and develop fast, accessible and scalable web applications with
        React, TypeScript and modern frontend technologies while expanding my
        backend skills.
      </motion.p>

      <motion.div variants={itemVariants}>
        <HeroActions />
      </motion.div>
    </motion.div>
  );
}
