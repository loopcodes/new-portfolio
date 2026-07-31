import { motion } from "framer-motion";

import { focusAreas } from "@/data/about";

import AboutCard from "./AboutCard";

import { aboutContainerVariants } from "@/animations/about";

export default function AboutFocus() {
  return (
    <motion.div
      variants={aboutContainerVariants}
      className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
    >
      {focusAreas.map((item) => (
        <AboutCard
          key={item.title}
          title={item.title}
          description={item.description}
        />
      ))}
    </motion.div>
  );
}