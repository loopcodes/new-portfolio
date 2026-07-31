import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";
import { cardVariants } from "@/styles/cardVariants";

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  asChild?: boolean;
}

export default function Card({
  className,
  variant,
  padding,
  hover,
  asChild = false,
  ...props
}: CardProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      className={cn(
        cardVariants({
          variant,
          padding,
          hover,
        }),
        className,
      )}
      {...props}
    />
  );
}