import Button from "@/components/ui/Button";
import { site } from "@/data/site";

export default function NavbarAction() {
  return (
    <Button
      asChild
      size="sm"
      className="hidden lg:inline-flex"
    >
      <a href={site.cta.section}>
        {site.cta.label}
      </a>
    </Button>
  );
}