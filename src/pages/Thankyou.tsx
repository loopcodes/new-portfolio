import { CheckCircle2, ArrowLeft, FolderOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SEO from "@/components/Seo";

export default function ThankYou() {
  return (
    <Section className="min-h-screen flex items-center" id={"thank-you"}>
      <Container>
        <SEO
  title="Thank You"
  description="Thanks for getting in touch."
  url="https://paulosuigwe.site/thank-you"
/>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-2xl rounded-3xl border border-zinc-800 bg-zinc-900 p-10 text-center"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 220,
            }}
            className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/10"
          >
            <CheckCircle2
              size={42}
              className="text-blue-400"
            />
          </motion.div>

          <span className="text-sm uppercase tracking-[0.3em] text-blue-400">
            Message Sent
          </span>

          <h1 className="mt-4 text-4xl font-bold text-white">
            Thank You!
          </h1>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-zinc-400">
            Your message has been sent successfully. I appreciate you
            reaching out and will get back to you as soon as possible,
            usually within 24–48 hours.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild>
              <Link to="/">
                <ArrowLeft size={18} />
                <span>Back to Home</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="secondary"
            >
              <Link to="/#projects">
                <FolderOpen size={18} />
                <span>View Projects</span>
              </Link>
            </Button>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}