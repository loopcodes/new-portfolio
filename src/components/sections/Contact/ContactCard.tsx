import { motion } from "framer-motion";

import type { ContactItem } from "@/types/contact";

interface Props {
  item: ContactItem;
}

export default function ContactCard({
  item,
}: Props) {
  const Icon = item.icon;

  return (
    <motion.a
      href={item.href}
      target={
        item.href.startsWith("http")
          ? "_blank"
          : undefined
      }
      rel="noreferrer"
      whileHover={{
        x: 6,
      }}
      className="
        flex
        items-center
        gap-5
        rounded-2xl
        border
        border-zinc-800
        bg-zinc-900
        p-5
        transition-colors
        hover:border-blue-500/40
      "
    >
      <div className="rounded-xl bg-blue-500/10 p-3">
        <Icon className="text-blue-400 text-xl" />
      </div>

      <div>
        <p className="text-sm text-zinc-500">
          {item.title}
        </p>

        <p className="font-medium">
          {item.value}
        </p>

          {item.description && (
    <p className="mt-1 text-sm text-zinc-400">
      {item.description}
    </p>
  )}
      </div>
    </motion.a>
  );
}