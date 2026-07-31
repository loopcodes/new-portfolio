import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

import ArchiveProjects from "@/components/sections/Projects/ArchiveProjects";
import SEO from "@/components/Seo";

// import ContactCTA from "@/components/sections/Contact/ContactCTA";

export default function Projects() {
  return (
    <>
      <SEO
        title="Projects"
        description="Explore a collection of React, TypeScript, and frontend development projects showcasing modern web applications."
        url="https://paulosuigwe.site/projects"
      />
      <Section id="all-projects">
        <SectionHeading
          badge="Archive"
          title="More Projects"
          description="Additional applications and experiments"
        />

        <ArchiveProjects />
      </Section>

      {/* <ContactCTA /> */}
    </>
  );
}
