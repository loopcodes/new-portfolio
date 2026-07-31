import { cn } from "@/lib/cn";

interface DividerProps {
  className?: string;
}

export default function Divider({
  className,
}: DividerProps) {
  return (
    <div
      className={cn(
        "h-px w-full bg-zinc-800",
        className,
      )}
    />
  );
}