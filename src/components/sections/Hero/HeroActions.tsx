import Button from "@/components/ui/Button";

export default function HeroActions() {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <Button asChild>
        <a href="#projects">
          View Projects
        </a>
      </Button>

      <Button
        asChild
        variant="secondary"
      >
        <a href="#contact">
          Let's Talk
        </a>
      </Button>
    </div>
  );
}