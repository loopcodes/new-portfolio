import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import TechStack from "@/components/sections/Tech";
import Contact from "@/components/sections/Contact";
import SEO from "@/components/Seo";

export default function Home() {
  return (
    <>
    <SEO />
      <Hero />
      <Projects />
      <About />
      <Experience />
      <TechStack />
      <Contact />
    </>
  );
}