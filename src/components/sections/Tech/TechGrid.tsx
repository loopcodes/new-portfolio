import { techStack } from "@/data/tech";

import TechCategory from "./TechCategory";

export default function TechGrid() {
  return (
   <div
  className="
    mt-20
    grid
    gap-8
    lg:grid-cols-2
  "
>
      {techStack.map((category) => (
        <TechCategory
          key={category.title}
          category={category}
        />
      ))}
    </div>
  );
}

