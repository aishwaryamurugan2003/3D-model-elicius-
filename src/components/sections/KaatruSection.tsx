"use client";

import { motion } from "framer-motion";
import { Wind, BarChart2, CloudRain } from "lucide-react";

export default function KaatruSection() {
  return (
    <section className="relative py-32 w-full z-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Content */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-[#10B981]/30"
            >
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-sm font-medium text-[#10B981] uppercase tracking-wider">Sister Company</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Kaatru <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#3B82F6]">
                Air Quality Intelligence
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-neutral-400 text-lg mb-10 max-w-lg leading-relaxed"
            >
              Advanced mobile monitoring systems designed to track, analyze, and predict air quality metrics in real-time. We provide the actionable intelligence with our stationary and mobile air quality devices and data analysis package.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {[
                { icon: Wind, text: "High-Precision AQM Devices" },
                { icon: BarChart2, text: "Real-time Predictive Analytics" },
                { icon: CloudRain, text: "Comprehensive Environmental Monitoring" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center border border-white/5 group-hover:border-[#10B981]/50 transition-colors">
                    <item.icon className="w-6 h-6 text-[#10B981] group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-neutral-300 font-medium text-lg">{item.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.a
              href="https://www.kaatru.org"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="inline-block mt-10 px-8 py-4 rounded-full border border-[#10B981]/30 text-[#10B981] font-medium hover:bg-[#10B981]/10 transition-all duration-300 cursor-none"
            >
              Visit Kaatru
            </motion.a>
          </div>

          {/* Visuals */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl glass-card border border-white/10 overflow-hidden flex flex-col p-6 shadow-2xl shadow-[#10B981]/10"
            >
              <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="text-xs text-[#10B981] font-mono tracking-widest">LIVE FEED // KAATRU_NODE_04</div>
              </div>

              {/* Fake Data Viz Animation */}
              <div className="flex-1 flex items-end gap-2 px-4 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#10B981]/10 to-transparent rounded-xl" />
                {[...Array(16)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-[#10B981] to-[#059669] rounded-t-sm opacity-80"
                    animate={{
                      height: [`${20 + Math.random() * 20}%`, `${60 + Math.random() * 40}%`, `${30 + Math.random() * 30}%`],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut"
                    }}
                    style={{ height: "50%" }}
                  />
                ))}
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { label: "PM2.5", value: "12.4", unit: "µg/m³" },
                  { label: "CO2", value: "412", unit: "ppm" },
                  { label: "AQI", value: "45", unit: "Good" }
                ].map((stat, idx) => (
                  <div key={idx} className="glass rounded-xl p-4 border border-white/5 hover:border-[#10B981]/30 transition-colors">
                    <div className="text-xs text-neutral-500 mb-1 font-mono">{stat.label}</div>
                    <div className="text-2xl font-bold text-white">
                      {stat.value} <span className="text-sm text-neutral-400 font-normal">{stat.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
