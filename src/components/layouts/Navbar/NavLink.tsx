import { motion } from "framer-motion";
import { HashLink } from "react-router-hash-link";

import { cn } from "@/lib/cn";

const MotionHashLink = motion(HashLink);

interface NavbarLinkProps {
  section: string;
  children: React.ReactNode;
  active?: boolean;
  mobile?: boolean;
  onClick?: () => void;
}

export default function NavbarLink({
  section,
  children,
  mobile,
  active = false,
  onClick,
}: NavbarLinkProps) {
  return (
    <MotionHashLink
      to={section}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative font-medium transition-colors duration-200",
        mobile
          ? "rounded-xl px-4 py-3 text-lg hover:bg-zinc-800"
          : "text-sm",
        active
          ? "text-white"
          : "text-zinc-400 hover:text-white"
      )}
    >
      {children}

      {active && (
        <motion.span
          layoutId="active-link"
          className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-blue-500"
        />
      )}
    </MotionHashLink>
  );
}