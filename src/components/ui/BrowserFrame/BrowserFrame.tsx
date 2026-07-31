interface BrowserFrameProps {
  children: React.ReactNode;
  className?: string;
}

import { cn } from "@/lib/cn";

export default function BrowserFrame({
  children,
  className,
}: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-500" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
      </div>

      <div>{children}</div>
    </div>
  );
}