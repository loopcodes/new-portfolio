import Container from "@/components/ui/Container";

import FooterBrand from "./FooterBrand";
import FooterNavigation from "./FooterNavigation";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <Container>
        <div className="py-16">
          <FooterBrand />

          <FooterNavigation />

          <FooterBottom />
        </div>
      </Container>
    </footer>
  );
}