import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { notFoundVariants } from "@/animations/notFound";
import SEO from "@/components/Seo";

export default function NotFound() {
  return (
    <motion.div
      variants={notFoundVariants}
      initial="hidden"
      animate="visible"
      className="text-center"
    >
      <SEO
  title="Page Not Found"
  description="The page you requested could not be found."
/>
      <main className="relative flex min-h-screen items-center">
        <Container className="max-w-3xl">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
              404 Error
            </p>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight md:text-7xl">
              Looks like you're
              <br />
              off the beaten path.
            </h1>

            <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-zinc-400">
              The page you're looking for couldn't be found. Let's get you back
              to something useful.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link to="/">
                  <Home size={18} />
                  Back Home
                </Link>
              </Button>

              <Button asChild variant="secondary">
                <button onClick={() => window.history.back()}>
                  <ArrowLeft size={18} />
                  Go Back
                </button>
              </Button>
            </div>
          </div>
        </Container>
      </main>
    </motion.div>
  );
}
