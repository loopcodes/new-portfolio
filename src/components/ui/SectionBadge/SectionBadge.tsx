import * as React from "react";

import { cn } from "@/lib/cn";

type SectionBadgeProps = React.HTMLAttributes<HTMLDivElement>;

export default function SectionBadge({
  className,
  children,
  ...props
}: SectionBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-blue-400",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}