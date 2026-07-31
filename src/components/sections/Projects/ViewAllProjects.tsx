import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Button from "@/components/ui/Button";

export default function ViewAllProjects() {
  return (
    <div className="mt-24 flex flex-col items-center text-center">
      <p className="max-w-2xl text-lg text-zinc-400">
Interested in seeing more work?
      </p>

      <Button
        asChild
        size="lg"
        className="mt-8"
      >
        <Link to="/projects">
          View All Projects

          <ArrowRight
            size={18}
            className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </Button>
    </div>
  );
}