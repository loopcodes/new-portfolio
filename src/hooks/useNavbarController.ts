import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import useLockBodyScroll from "./useLockBodyScroll";
import useMobileMenu from "./useMobileMenu";
import useScrolled from "./useScrolled";

export default function useNavbar() {
  const scrolled = useScrolled();

  const {
    isOpen,
    toggle,
    close,
  } = useMobileMenu();

  const buttonRef =
    useRef<HTMLButtonElement>(null);

  const location = useLocation();

  useLockBodyScroll(isOpen);

  useEffect(() => {
    close();
  }, [location.pathname, close]);

  useEffect(() => {
    const handleEscape = (
      event: KeyboardEvent,
    ) => {
      if (event.key === "Escape") {
        close();
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape,
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleEscape,
      );
  }, [close]);

  useEffect(() => {
    if (!isOpen) {
      buttonRef.current?.focus();
    }
  }, [isOpen]);

return {
  scrolled,

  menu: {
    isOpen,
    toggle,
    close,
  },

  buttonRef,
};
}