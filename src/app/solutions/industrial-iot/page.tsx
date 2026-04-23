"use client";

import { motion } from "framer-motion";
import { Zap, LayoutDashboard, ArrowRight } from "lucide-react";
import Link from "next/link";

const solutions = [
  {
    icon: Zap,
    tag: "Energy Intelligence",
    title: "Continuous Energy Monitoring System",
    description:
      "Non-invasive, real-time energy monitoring for factories, buildings, and campuses. Track consumption patterns, detect anomalies, and optimize energy costs with AI-powered analytics.",
    features: [
      "CT clamp based sensors",
      "Real-time power factor & harmonics",
      "AI-driven anomaly detection",
      "Energy cost optimization reports",
      "Multi-site dashboard",
    ],
    color: "#F59E0B",
  },
  {
    icon: LayoutDashboard,
    tag: "Digital Solutions",
    title: "Industrial IoT Dashboards & Mobile Apps",
    description:
      "Full-stack development of real-time monitoring dashboards and mobile applications tailored for industrial use cases. From sensor data visualization to predictive maintenance alerts.",
    features: [
      "Custom web dashboards",
      "Cross-platform mobile apps",
      "Real-time data streaming",
      "Role-based access control",
      "Predictive analytics integration",
    ],
    color: "#3B82F6",
  },
];

export default function IndustrialIoTPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.1)_0%,transparent_60%)] pointer-events-none" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-[#3B82F6]/30"
          >
            <span className="text-xs font-semibold text-[#3B82F6] uppercase tracking-widest">
              Our Solutions
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-6"
          >
            Industrial <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#6E24FF]">IoT</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-neutral-400 text-lg max-w-2xl mx-auto"
          >
            Hardware-software systems engineered for real-world industrial deployment. We connect the physical world to actionable digital insights.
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
                    Get a Quote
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
