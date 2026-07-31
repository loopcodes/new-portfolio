import Section from "@/components/ui/Section";

import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

export default function Hero() {
  return (
    <Section
      id="home"
      className="min-h-screen flex items-center pt-40"
    >
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <HeroContent />

        <HeroImage />
      </div>
    </Section>
  );
}