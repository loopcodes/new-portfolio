import { NavbarLogo } from "../Navbar";

export default function FooterBrand() {
  return (
    <div className="mx-auto max-w-xl text-center">
      <NavbarLogo />

      <p className="mt-4 text-zinc-400 leading-7">
        Frontend Developer crafting modern, responsive and user-focused web
        experiences.
      </p>
    </div>
  );
}
