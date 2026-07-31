import { motion } from "framer-motion";

import { philosophyVariants } from "@/animations/about";

export default function Philosophy() {
  return (
    <motion.div
      variants={philosophyVariants}
      className="
        mx-auto
        mt-20
        max-w-4xl
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-900
        p-10
        text-center
      "
    >
      <p className="text-xl leading-9 text-zinc-300">
        I believe great software isn't defined by the number of features it
        has, but by how effortlessly people can accomplish what they came to
        do.
      </p>
    </motion.div>
  );
}