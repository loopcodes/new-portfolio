import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

import ProjectsGrid from "./ProjectsGrid";
import ViewAllProjects from "./ViewAllProjects";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        badge="Projects"
        title="Selected work."
        description="A selection of projects that showcase my approach to building modern, performant and user-focused web applications."
      />

      <ProjectsGrid />

      <ViewAllProjects />
    </Section>
  );
}