import NavbarLink from "./NavLink";

import { navigation } from "@/data/site";

export default function NavbarLinks() {
  return (
    <div className="hidden items-center gap-8 lg:flex">
      {navigation.map((item) => (
        <NavbarLink
          key={item.section}
          section={item.section}
        >
          {item.label}
        </NavbarLink>
      ))}
    </div>
  );
}