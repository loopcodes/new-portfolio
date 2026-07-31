import { motion } from "framer-motion";

import Button from "@/components/ui/Button";
import Divider from "@/components/ui/Divider";

import NavbarLink from "@/components/layouts/Navbar/NavLink";

import { itemVariants, menuVariants } from "@/animations/navbar";

import { navigation, site } from "@/data/site";

interface NavigationDrawerProps {
  onClose: () => void;
}

export default function NavigationDrawer({ onClose }: NavigationDrawerProps) {
  return (
    <motion.div
      id="mobile-menu"
      variants={menuVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="
        absolute
        top-[calc(100%+0.75rem)]
        w-full
        overflow-hidden
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-900/95
        backdrop-blur-2xl
        shadow-2xl
        lg:hidden
      "
    >
      <div className="flex flex-col p-6">
        <motion.nav variants={itemVariants} className="flex flex-col gap-2">
          {navigation.map((item) => (
            <NavbarLink
              key={item.section}
              section={item.section}
              mobile
              onClick={onClose}
            >
              {item.label}
            </NavbarLink>
          ))}
        </motion.nav>

        <Divider className="my-6" />

        <motion.div variants={itemVariants}>
          <Button asChild className="w-full">
            <a href={site.cta.section} onClick={onClose}>
              {site.cta.label}
            </a>
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
