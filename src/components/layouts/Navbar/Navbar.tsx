import { AnimatePresence, motion } from "framer-motion";

import Container from "@/components/ui/Container";
import NavigationDrawer from "@/components/ui/NavDrawer";

import NavbarAction from "./NavAction";
import NavbarLinks from "./NavLinks";
import NavbarLogo from "./Logo";
import NavbarToggle from "./NavToggle";

import { navbarVariants } from "@/animations/navbar";

import { cn } from "@/lib/cn";

import useNavbar from "@/hooks/useNavbarController";

export default function Navbar() {
const {
  scrolled,
  menu,
  buttonRef,
} = useNavbar();

  return (
    <motion.header
      variants={navbarVariants}
      initial="hidden"
      animate="visible"
      className=" fixed inset-x-0 top-0 z-50"
    >
      <Container className="max-w-7xl">
        <div className="relative pt-5">
          <nav
            role="navigation"
            aria-label="Primary Navigation"
            className={cn(
              "pointer-events-auto flex h-16 items-center justify-between rounded-full border px-6 transition-all duration-300",
              scrolled
                ? "border-zinc-800 bg-zinc-900/80 shadow-lg backdrop-blur-2xl"
                : "border-transparent bg-transparent",
            )}
          >
            <NavbarLogo />

            <NavbarLinks />

            <div className="flex items-center gap-3">
              <NavbarAction />

<NavbarToggle
  isOpen={menu.isOpen}
  onToggle={menu.toggle}
  buttonRef={buttonRef}
/>
            </div>
          </nav>

<AnimatePresence mode="wait">
  {menu.isOpen && (
    <NavigationDrawer
      onClose={menu.close}
    />
  )}
</AnimatePresence>
        </div>
      </Container>
    </motion.header>
  );
}