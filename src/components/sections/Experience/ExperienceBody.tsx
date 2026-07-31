import type { Experience } from "@/types/experience";

interface ExperienceBodyProps {
  experience: Experience;
}

export default function ExperienceBody({
  experience,
}: ExperienceBodyProps) {
  return (
    <div className="mt-8">
      {/* <p className="leading-8 text-zinc-400">
        {experience.description}
      </p> */}

      <ul className="mt-8 space-y-3">
        {experience.responsibilities.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-zinc-300"
          >
            <span className="mt-2 h-2 w-2 rounded-full bg-blue-500" />

            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* <div className="mt-8 flex flex-wrap gap-3">
        {experience.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-zinc-700 px-3 py-1 text-sm"
          >
            {tech}
          </span>
        ))}
      </div> */}
    </div>
  );
}