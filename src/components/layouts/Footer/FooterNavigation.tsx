import { Link } from "react-router-dom";

import { navigation } from "@/data/site";

export default function FooterNavigation() {
  return (
    <nav className="mt-10">
      <ul className="flex flex-wrap justify-center gap-8">
        {navigation.map((item) => (
          <li key={item.section}>
            <Link
              to={item.section}
              className="
                text-zinc-400
                transition-colors
                hover:text-white
              "
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}