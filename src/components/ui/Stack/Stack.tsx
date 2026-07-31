import { cn } from "@/lib/cn";

interface StackProps {
  children: React.ReactNode;
  className?: string;
}

export default function Stack({
  children,
  className,
}: StackProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2",
        className,
      )}
    >
      {children}
    </div>
  );
}