import { type LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";

interface SocialButtonProps {
  social: {
    href: string;
    icon: LucideIcon;
    name: string;
  };

  className?: string;
}

export default function SocialButton({
  social,
  className,
}: SocialButtonProps) {
  const Icon = social.icon;

  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={social.name}
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-800",
        className,
      )}
    >
      <Icon size={18} />
    </a>
  );
}