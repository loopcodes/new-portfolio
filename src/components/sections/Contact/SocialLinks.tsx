import { motion } from "framer-motion";
import { socialLinks } from "@/data/contact";
import {
  contactCardVariants,
  contactContainerVariants,
} from "@/animations/contact";

export default function SocialLinks() {
  return (
    <div className="pt-4">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
        Connect
      </h3>

      <motion.div
        variants={contactContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex gap-3"
      >
        {socialLinks.map((social) => {
          const Icon = social.icon;

          return (
            <motion.a
              key={social.label}
              href={social.href}
              variants={contactCardVariants}
              whileHover={{
                y: -4,
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.95,
              }}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 transition-all hover:border-blue-500 hover:text-blue-400"
            >
              <Icon size={20} />
            </motion.a>
          );
        })}
      </motion.div>
    </div>
  );
}
