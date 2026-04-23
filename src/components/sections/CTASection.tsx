"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative py-32 w-full border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[var(--color-primary)]/30 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto glass-card p-12 md:p-20 rounded-3xl border border-white/20 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] relative z-10">
            Let&apos;s Build the Future of Industrial Intelligence
          </h2>
          <p className="text-lg md:text-xl text-neutral-300 mb-10 relative z-10">
            Partner with Elicius Energy to transform your physical systems with
            deep tech innovation.
          </p>
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] transition-all hover:scale-105"
          >
            Start a Conversation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
