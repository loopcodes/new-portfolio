import { motion } from "framer-motion";

export default function HeroAvailability() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        inline-flex
        items-center
        gap-3
        rounded-full
        border
        border-zinc-800
        bg-zinc-900
        px-4
        py-2
      "
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />

        <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-500" />
      </span>

      <span className="text-sm text-zinc-300">
        Available for opportunities
      </span>
    </motion.div>
  );
}