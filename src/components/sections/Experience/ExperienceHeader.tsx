import type { Experience } from "@/types/experience";

interface ExperienceHeaderProps {
  experience: Experience;
}

export default function ExperienceHeader({
  experience,
}: ExperienceHeaderProps) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
      <div>
        <h3 className="text-2xl font-semibold">
          {experience.position}
        </h3>

        <p className="mt-2 text-blue-400">
          {experience.company}
        </p>
      </div>

      <div className="text-sm text-zinc-400 md:text-right">
        <p>{experience.duration}</p>

        <p>{experience.location}</p>
      </div>
    </div>
  );
}