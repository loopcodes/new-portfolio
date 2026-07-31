import ProjectLinks from "./ProjectLinks";

import type { Project } from "@/types/project";

interface ProjectContentProps {
  project: Project;
}

export default function ProjectContent({
  project,
}: ProjectContentProps) {
  return (
    <div className="flex flex-col justify-between p-5 md:p-10">

      <div>

        <h3 className="text-3xl font-semibold">
          {project.title}
        </h3>

        <p className="mt-6 text-zinc-400 leading-8">
          {project.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">

          {project.tags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-full
                border
                border-zinc-700
                px-3
                py-1
                text-sm
              "
            >
              {tag}
            </span>
          ))}

        </div>

      </div>

      <ProjectLinks project={project} />

    </div>
  );
}