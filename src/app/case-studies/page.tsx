"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

const caseStudies = [
  {
    tag: "Air Quality",
    title: "City-Wide AQM Deployment",
    summary: "Deployed 100+ air quality monitoring devices across a major metropolitan area, providing real-time environmental data to municipal authorities.",
    status: "Completed",
  },
  {
    tag: "Energy Monitoring",
    title: "Manufacturing Plant Energy Optimization",
    summary: "Installed continuous energy monitoring across a large-scale manufacturing facility, identifying 23% energy savings opportunities through AI-driven analytics.",
    status: "Completed",
  },
  {
    tag: "Pharma AI",
    title: "AI-Driven Pharma Experimentation",
    summary: "Developed predictive AI models to optimize pharmaceutical formulation experiments, reducing trial iterations by 40%.",
    status: "In Progress",
  },
  {
    tag: "Naval Research",
    title: "Simulation Models for Naval Systems",
    summary: "Built advanced CFD and process simulation models for naval research applications, enabling virtual testing of complex fluid dynamics scenarios.",
    status: "Completed",
  },
];

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(110,36,255,0.08)_0%,transparent_60%)] pointer-events-none" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-4"
          >
            Case <span className="text-gradient">Studies</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-neutral-400 text-lg max-w-2xl mx-auto"
          >
            Real-world impact through deep-tech solutions.
          </motion.p>
        </div>
      </section>

      {/* Case Study Cards */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((cs, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-8 group hover:border-[var(--color-primary)]/30 transition-colors relative overflow-hidden"
              >
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[var(--color-primary)]/5 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-medium text-[var(--color-primary)] uppercase tracking-wider px-3 py-1 rounded-full glass border border-[var(--color-primary)]/20">
                      {cs.tag}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-neutral-500">
                      <Clock className="w-3 h-3" />
                      {cs.status}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4">{cs.title}</h3>
                  <p className="text-neutral-400 leading-relaxed mb-8">{cs.summary}</p>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm text-[var(--color-primary)] font-medium hover:underline"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* More coming */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-neutral-500 text-sm">
              More case studies are being documented. Stay tuned.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
