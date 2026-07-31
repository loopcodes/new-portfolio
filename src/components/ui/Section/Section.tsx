import * as React from "react";

import { cn } from "@/lib/cn";

import Container from "../Container";

interface SectionProps
  extends React.HTMLAttributes<HTMLElement> {
  id: string;
  container?: boolean;
}

export default function Section({
  id,
  container = true,
  className,
  children,
  ...props
}: SectionProps) {
  const content = container ? (
    <Container className="max-w-7xl">
      {children}
    </Container>
  ) : (
    children
  );

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-32 py-28 lg:py-36",
        className,
      )}
      {...props}
    >
      {content}
    </section>
  );
}