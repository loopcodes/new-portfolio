import { ArrowUpRight } from "lucide-react";

import Button from "@/components/ui/Button";

import type { Project } from "@/types/project";

interface ProjectLinksProps {
  project: Project;
}

export default function ProjectLinks({
  project,
}: ProjectLinksProps) {
  return (
    <div className="mt-10 flex gap-4">

      <Button
        asChild
        size="sm"
      >
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Demo

          <ArrowUpRight size={16} />
        </a>
      </Button>

      {/* {project.githubUrl && (
        <Button
          asChild
          variant="secondary"
          size="sm"
        >
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ArrowUpRight size={16} />

            Source
          </a>
        </Button>
      )} */}

    </div>
  );
}