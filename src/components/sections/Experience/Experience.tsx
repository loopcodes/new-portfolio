import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

import ExperienceList from "./ExperienceList";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        badge="Experience"
        title="Professional Experience"
        description="A summary of the teams I've worked with, the products I've built and the technologies I've used."
      />

      <ExperienceList />
    </Section>
  );
}