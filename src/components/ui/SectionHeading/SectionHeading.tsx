import SectionBadge from "../SectionBadge";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  badge,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <header
      className={
        centered
          ? "mx-auto mb-16 max-w-3xl text-center"
          : "mb-16 max-w-3xl"
      }
    >
      {badge && (
        <SectionBadge>
          {badge}
        </SectionBadge>
      )}

      <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-6 text-lg leading-8 text-zinc-400">
          {description}
        </p>
      )}
    </header>
  );
}