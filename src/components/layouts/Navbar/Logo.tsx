import { Link } from "react-router-dom";

import { site } from "@/data/site";

export default function NavbarLogo() {
  return (
    <Link
      to="/"
      className="
        text-xl
        font-semibold
        tracking-tight
        transition-opacity
        hover:opacity-80
      "
    >
      {site.name}

      <span className="text-blue-500">
        {site.accent}
      </span>
    </Link>
  );
}