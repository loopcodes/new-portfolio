import { motion } from "framer-motion";

import { imageVariants } from "@/animations/hero";

import profileImage from "@/assets/images/profile.webp";

export default function HeroImage() {
  return (
    <motion.div
      variants={imageVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.3,
      }}
      className="flex justify-center lg:justify-end"
    >
      <div className="relative">
        {/* Background Glow */}

        <div
          className="
        absolute
        -bottom-5
        -left-5
        h-16
        w-16
        rounded-2xl
        bg-blue-500
        opacity-10
        blur-xl
    "
        />

        {/* Image Card */}

        <div
          className="
            overflow-hidden
            rounded-4xl

            bg-zinc-900
            shadow-2xl
          "
        >
          <img
            src={profileImage}
            alt="Paul Osuigwe"
            className="
              h-[400px]
              md:h-[520px]
              w-[400px]
              object-cover
            "
          />
        </div>
      </div>
    </motion.div>
  );
}
