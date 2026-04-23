"use client";

import { motion } from "framer-motion";
import { Battery, FlaskConical, Layers, ArrowRight } from "lucide-react";
import Link from "next/link";

const solutions = [
  {
    icon: Battery,
    tag: "Electrochemical Systems",
    title: "Fuel Cell Technology",
    description:
      "End-to-end fuel cell R&D — from Membrane Electrode Assembly (MEA) fabrication to stack design. We develop custom PEM and solid-oxide fuel cell solutions for clean energy applications.",
    features: [
      "Custom MEA fabrication",
      "Stack design & testing",
      "Performance characterization",
      "Durability & degradation analysis",
      "Electrochemical impedance spectroscopy",
    ],
    color: "#6E24FF",
  },
  {
    icon: FlaskConical,
    tag: "R&D Services",
    title: "Advanced Chemical Engineering Research",
    description:
      "Collaborative R&D in chemical process engineering, electrochemistry, and materials science. We partner with academic institutions and industry to solve complex problems in reaction engineering, catalysis, and process optimization.",
    features: [
      "Literature review & problem formulation",
      "Experimental design & execution",
      "Data analysis & modeling",
      "Publication-quality reports",
      "Technology transfer support",
    ],
    color: "#10B981",
  },
  {
    icon: Layers,
    tag: "Simulation",
    title: "Digital Twins for Processes",
    description:
      "Physics-informed digital twins that mirror your real-world processes in real-time. Simulate, predict, and optimize reactor performance, RTD experiments, and full plant operations without physical trials.",
    features: [
      "Process modeling & simulation",
      "Real-time data integration",
      "What-if scenario analysis",
      "Optimization & control tuning",
      "Validation against plant data",
    ],
    color: "#3B82F6",
  },
];

export default function ProcessModellingPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(110,36,255,0.1)_0%,transparent_60%)] pointer-events-none" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-[#6E24FF]/30"
          >
            <span className="text-xs font-semibold text-[#6E24FF] uppercase tracking-widest">
              Our Solutions
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-6"
          >
            Process <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E24FF] to-[#3B82F6]">Modelling</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-neutral-400 text-lg max-w-2xl mx-auto"
          >
            Advanced simulations, digital twins, and chemical engineering research to optimize industrial processes without costly physical trials.
          </motion.p>
        </div>
      </section>

      {/* Solutions */}
      <section className="pb-32 pt-16">
        <div className="container mx-auto px-6 space-y-32">
          {solutions.map((product, idx) => {
            const Icon = product.icon;
            const isReversed = idx % 2 !== 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-16`}
              >
                {/* Visual */}
                <div className="w-full lg:w-1/2 flex justify-center">
                  <div
                    className="relative w-full max-w-md aspect-square rounded-3xl glass-card flex items-center justify-center overflow-hidden group"
                    style={{
                      boxShadow: `0 0 60px ${product.color}15`,
                    }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      style={{
                        background: `radial-gradient(circle at center, ${product.color}10 0%, transparent 70%)`,
                      }}
                    />
                    <Icon
                      className="w-32 h-32 transition-transform duration-500 group-hover:scale-110"
                      style={{ color: product.color }}
                      strokeWidth={1}
                    />
                    {/* Orbit rings */}
                    <div
                      className="absolute w-48 h-48 rounded-full border opacity-20 animate-spin"
                      style={{
                        borderColor: product.color,
                        animationDuration: "20s",
                      }}
                    />
                    <div
                      className="absolute w-72 h-72 rounded-full border opacity-10 animate-spin"
                      style={{
                        borderColor: product.color,
                        animationDuration: "30s",
                        animationDirection: "reverse",
                      }}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2">
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border"
                    style={{ borderColor: `${product.color}40` }}
                  >
                    <span
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: product.color }}
                    />
                    <span
                      className="text-xs font-medium uppercase tracking-wider"
                      style={{ color: product.color }}
                    >
                      {product.tag}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {product.title}
                  </h2>
                  <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                    {product.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {product.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-3 text-neutral-300">
                        <ArrowRight className="w-4 h-4 shrink-0" style={{ color: product.color }} />
                        <span className="text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border text-sm font-medium hover:bg-white/5 transition-all"
                    style={{ borderColor: `${product.color}40`, color: product.color }}
                  >
                    Discuss Your Project
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
