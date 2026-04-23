"use client";

import { motion } from "framer-motion";

export default function AboutVision() {
  return (
    <section className="py-40 w-full relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-primary)]/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Driven by a singular vision: <br />
            <span className="text-gradient">Sustainable Engineering Depth.</span>
          </h2>
          <p className="text-xl md:text-2xl text-neutral-400 font-light leading-relaxed">
            By merging rigorous process engineering with advanced artificial intelligence, we build robust solutions that solve real-world industrial challenges. Innovation isn't just a buzzword; it's our operating system.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
