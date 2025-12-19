"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with slow zoom effect */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 30, repeat: Infinity, repeatType: "mirror" }}
      >
        <picture className="absolute inset-0 w-full h-full">
          {/* Desktop image */}
          <source
            srcSet="/images/desktop-title.jpg"
            media="(min-width: 768px)"
          />
          {/* Mobile image */}
          <Image
            src="/images/title.jpg"
            alt="Stelbin and Ansona"
            fill
            priority
            className="object-cover w-full h-full"
          />
        </picture>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />
      </motion.div>

      {/* Text content */}
      <div className="relative text-center text-white px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-serif tracking-wide mb-4"
        >
          Stelbin & Ansona
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-lg md:text-xl tracking-wide"
        >
          Two souls • One story • Forever
        </motion.p>
      </div>
    </section>
  );
}
