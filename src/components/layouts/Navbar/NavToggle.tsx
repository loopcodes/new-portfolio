import { type RefObject } from "react";
import { Menu, X } from "lucide-react";

import Button from "@/components/ui/Button";

interface NavbarToggleProps {
  isOpen: boolean;
  onToggle: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
}

export default function NavbarToggle({
  isOpen,
  onToggle,
  buttonRef,
}: NavbarToggleProps) {
  return (
    <Button
      ref={buttonRef}
      variant="ghost"
      size="icon"
      onClick={onToggle}
      className="lg:hidden"
      aria-label={
        isOpen
          ? "Close navigation menu"
          : "Open navigation menu"
      }
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
    >
      {isOpen ? (
        <X size={18} />
      ) : (
        <Menu size={18} />
      )}
    </Button>
  );
}