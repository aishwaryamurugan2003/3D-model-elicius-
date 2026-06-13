"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

const IndustrialIoTScene = dynamic(
  () => import("@/components/three/IndustrialIoTScene"),
  { ssr: false, loading: () => <div className="fixed inset-0 bg-[#050510]" /> }
);

/* ═══════════════════════════════════════════════════════════
   MIND MAP CONNECTOR LINES — static SVG lines connecting boxes
   ═══════════════════════════════════════════════════════════ */
function MindMapLines({ lines, color }: { lines: { x1: string; y1: string; x2: string; y2: string }[]; color: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
      {lines.map((l, i) => (
        <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
          stroke={color} strokeWidth="1.5" opacity="0.4"
          strokeDasharray="6 4" />
      ))}
      {/* Static dots at line endpoints */}
      {lines.map((l, i) => (
        <g key={`dots-${i}`}>
          <circle cx={l.x1} cy={l.y1} r="3" fill={color} opacity="0.6" />
          <circle cx={l.x2} cy={l.y2} r="3" fill={color} opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   SATELLITE CARD — smaller connected glass box
   ═══════════════════════════════════════════════════════════ */
function SatelliteCard({ title, desc, color, className = "" }: {
  title: string; desc: string; color: string; className?: string;
}) {
  return (
    <div className={`rounded-2xl p-4 md:p-5 border border-white/15 ${className}`}
      style={{ background: "rgba(18,18,28,0.82)", boxShadow: `0 0 25px rgba(0,0,0,0.5), 0 0 15px ${color}10` }}>
      <div className="flex items-center gap-2 mb-2">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <h4 className="text-base font-semibold text-white">{title}</h4>
      </div>
      <p className="text-neutral-300 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HUB CARD — central title card in mind map
   ═══════════════════════════════════════════════════════════ */
function HubCard({ tag, title, description, color }: {
  tag: string; title: string; description: string; color: string;
}) {
  return (
    <div className="rounded-[2rem] p-6 md:p-8 border border-white/15"
      style={{ background: "rgba(18,18,28,0.85)", boxShadow: `0 0 40px rgba(0,0,0,0.6), 0 0 20px ${color}15` }}>
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 border"
        style={{ borderColor: `${color}40`, background: "rgba(0,0,0,0.5)" }}>
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color }}>{tag}</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-3">{title}</h2>
      <p className="text-neutral-200 text-base leading-relaxed">{description}</p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════════ */
export default function IndustrialIoTPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.06], ["0%", "-30%"]);
  const heroVisibility = useTransform(scrollYProgress, (v) => (v > 0.07 ? "hidden" : "visible") as "hidden" | "visible");
  const heroPointerEvents = useTransform(scrollYProgress, (v) => (v > 0.07 ? "none" : "auto") as "none" | "auto");

  const energyOpacity = useTransform(scrollYProgress, [0.10, 0.18, 0.40, 0.45], [0, 1, 1, 0]);
  const predOpacity = useTransform(scrollYProgress, [0.45, 0.52, 0.70, 0.75], [0, 1, 1, 0]);
  const dashOpacity = useTransform(scrollYProgress, [0.75, 0.82, 0.97, 1], [0, 1, 1, 1]);

  return (
    <main ref={containerRef} className="relative text-white" style={{ height: "700vh" }}>
      {/* 3D Scene — fixed background */}
      <div className="fixed inset-0 z-0 bg-[#050510]">
        <IndustrialIoTScene />
        <div className="absolute inset-0 bg-black/55 pointer-events-none" />
      </div>

      <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">

        {/* ═══ HERO ═══ */}
        <motion.div className="absolute inset-0 z-20 flex items-center justify-center px-6"
          style={{ opacity: heroOpacity, y: heroY, visibility: heroVisibility, pointerEvents: heroPointerEvents }}>
          <div className="text-center max-w-3xl p-10 md:p-14 rounded-[3rem] border border-white/15"
            style={{ background: "rgba(18,18,28,0.85)", boxShadow: "0 0 60px rgba(0,0,0,0.6)" }}>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-[#F59E0B]/30"
              style={{ background: "rgba(0,0,0,0.4)" }}>
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
              <span className="text-xs font-semibold text-[#F59E0B] uppercase tracking-widest">Deep-Tech IoT Solutions</span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-5 text-white drop-shadow-lg">
              Industrial{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] to-[#3B82F6]">IoT</span>
            </h1>
            <p className="text-base md:text-lg text-neutral-200 mb-4 font-light max-w-xl mx-auto">
              End-to-end industrial monitoring, predictive intelligence and custom dashboards.
            </p>
            <p className="text-sm text-neutral-400 mb-8 max-w-md mx-auto">
              Any Industry. Any Process. From the factory floor to the cloud.
            </p>
            <div className="animate-bounce flex flex-col items-center gap-2">
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-medium">Scroll to explore</span>
              <ArrowRight className="rotate-90 w-5 h-5 text-neutral-500" />
            </div>
          </div>
        </motion.div>

        {/* ═══ SECTION 1: CONTINUOUS ENERGY MONITORING — MIND MAP ═══ */}
        <motion.div className="absolute inset-0 z-20 flex items-center justify-center px-4 md:px-6 pointer-events-auto"
          style={{ opacity: energyOpacity }}>
          <div className="relative w-full max-w-[1100px] h-[600px] md:h-[640px]">

            {/* SVG connector lines */}
            <MindMapLines color="#F59E0B" lines={[
              { x1: "50%", y1: "45%", x2: "15%", y2: "12%" },
              { x1: "50%", y1: "45%", x2: "85%", y2: "12%" },
              { x1: "50%", y1: "55%", x2: "10%", y2: "82%" },
              { x1: "50%", y1: "55%", x2: "50%", y2: "92%" },
              { x1: "50%", y1: "55%", x2: "90%", y2: "82%" },
              { x1: "50%", y1: "45%", x2: "50%", y2: "8%" },
            ]} />

            {/* Center hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] md:w-[380px]" style={{ zIndex: 2 }}>
              <HubCard tag="Service 01" title="Continuous Energy Monitoring" description="Real-time electrical & mechanical parameter capture from every motor and process machine through our Elicius IoT Gateway to secure cloud analytics." color="#F59E0B" />
            </div>

            {/* Top-left satellite */}
            <div className="absolute left-0 top-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="3-Phase Power Analytics" desc="Voltages, currents, real/reactive/apparent power, power factor, energy (kWh), and full harmonics analysis." color="#F59E0B" />
            </div>

            {/* Top-center satellite */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Elicius IoT Gateway" desc="Edge aggregation, protocol translation, and secure uplink to central cloud storage." color="#F59E0B" />
            </div>

            {/* Top-right satellite */}
            <div className="absolute right-0 top-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Vibration & Temperature" desc="Continuous mechanical health monitoring from embedded sensors on all rotating assets." color="#F59E0B" />
            </div>

            {/* Bottom-left satellite */}
            <div className="absolute left-0 bottom-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Efficiency Curve Modelling" desc="ML models correlate operating load vs efficiency using LEDL test data or manufacturer datasheets." color="#F59E0B" />
            </div>

            {/* Bottom-center satellite */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="AI-Powered Dashboard" desc="Real-time visualisation, historical trends, alerts, and downloadable PDF & CSV reports." color="#F59E0B" />
            </div>

            {/* Bottom-right satellite */}
            <div className="absolute right-0 bottom-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Energy Savings Analytics" desc="Projected reduction in consumption when replacing current motor with higher-efficiency alternatives." color="#F59E0B" />
            </div>
          </div>
        </motion.div>

        {/* ═══ SECTION 2: PREDICTIVE MAINTENANCE — MIND MAP ═══ */}
        <motion.div className="absolute inset-0 z-20 flex items-center justify-center px-4 md:px-6 pointer-events-auto"
          style={{ opacity: predOpacity }}>
          <div className="relative w-full max-w-[1100px] h-[600px] md:h-[640px]">

            <MindMapLines color="#10B981" lines={[
              { x1: "50%", y1: "45%", x2: "12%", y2: "15%" },
              { x1: "50%", y1: "45%", x2: "88%", y2: "15%" },
              { x1: "50%", y1: "55%", x2: "8%", y2: "85%" },
              { x1: "50%", y1: "55%", x2: "50%", y2: "93%" },
              { x1: "50%", y1: "55%", x2: "92%", y2: "85%" },
              { x1: "50%", y1: "45%", x2: "50%", y2: "7%" },
            ]} />

            {/* Center hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] md:w-[380px]" style={{ zIndex: 2 }}>
              <HubCard tag="Service 02" title="Predictive Maintenance for Rotating Assets" description="AI-driven analysis of vibration spectra, temperature trends, and power draw patterns to predict failures weeks in advance." color="#10B981" />
            </div>

            {/* Top-left */}
            <div className="absolute left-0 top-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Vibration Spectral Analysis" desc="FFT-based frequency decomposition detecting bearing faults, misalignment, and rotor imbalance." color="#10B981" />
            </div>

            {/* Top-center */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="AI Anomaly Detection" desc="ML models trained on historical baselines flag deviations in real-time with confidence scoring." color="#10B981" />
            </div>

            {/* Top-right */}
            <div className="absolute right-0 top-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Smart Alert System" desc="Tiered alerts — advisory, warning, critical — via email, SMS, and mobile push notifications." color="#10B981" />
            </div>

            {/* Bottom-left */}
            <div className="absolute left-0 bottom-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Supported Assets" desc="Motors, pumps, compressors, gearboxes, conveyors, cooling towers, fans, and blowers." color="#10B981" />
            </div>

            {/* Bottom-center */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Maintenance Scheduling" desc="Auto-generated work orders with predicted remaining useful life (RUL) and recommended actions." color="#10B981" />
            </div>

            {/* Bottom-right */}
            <div className="absolute right-0 bottom-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="40% Less Downtime" desc="Proven reduction in unplanned downtime and 25% lower maintenance costs across deployments." color="#10B981" />
            </div>
          </div>
        </motion.div>

        {/* ═══ SECTION 3: CUSTOM DASHBOARDS — MIND MAP ═══ */}
        <motion.div className="absolute inset-0 z-20 flex items-center justify-center px-4 md:px-6 pointer-events-auto"
          style={{ opacity: dashOpacity }}>
          <div className="relative w-full max-w-[1100px] h-[600px] md:h-[640px]">

            <MindMapLines color="#3B82F6" lines={[
              { x1: "50%", y1: "45%", x2: "14%", y2: "13%" },
              { x1: "50%", y1: "45%", x2: "86%", y2: "13%" },
              { x1: "50%", y1: "55%", x2: "6%", y2: "80%" },
              { x1: "50%", y1: "55%", x2: "50%", y2: "90%" },
              { x1: "50%", y1: "55%", x2: "94%", y2: "80%" },
              { x1: "50%", y1: "45%", x2: "50%", y2: "6%" },
            ]} />

            {/* Center hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] md:w-[380px]" style={{ zIndex: 2 }}>
              <HubCard tag="Service 03" title="Custom Industrial Monitoring Dashboards" description="Purpose-built visualization platforms tailored to your facility's unique data architecture — from single machines to plant-wide SCADA views." color="#3B82F6" />
            </div>

            {/* Top-left */}
            <div className="absolute left-0 top-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Web & Mobile Interfaces" desc="Responsive dashboards accessible from any device — desktop, tablet, or mobile with sub-second latency." color="#3B82F6" />
            </div>

            {/* Top-center */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Real-Time Visualization" desc="Live charts, gauges, heatmaps, and trend lines with configurable update frequencies." color="#3B82F6" />
            </div>

            {/* Top-right */}
            <div className="absolute right-0 top-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Role-Based Access" desc="Operator, engineer, and management views with granular permission levels and audit trails." color="#3B82F6" />
            </div>

            {/* Bottom-left */}
            <div className="absolute left-0 bottom-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Multi-Plant Overview" desc="Aggregate KPIs across all facilities in a single unified view with drill-down capability." color="#3B82F6" />
            </div>

            {/* Bottom-center — CTA */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[240px] md:w-[280px]" style={{ zIndex: 2 }}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/contact"
                  className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-white font-semibold transition-all border border-white/15"
                  style={{ background: "rgba(18,18,28,0.82)", boxShadow: "0 0 30px rgba(59,130,246,0.15)" }}>
                  Get a Custom Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>

            {/* Bottom-right */}
            <div className="absolute right-0 bottom-0 w-[220px] md:w-[260px]" style={{ zIndex: 2 }}>
              <SatelliteCard title="Data Export & Reports" desc="Configurable retention, scheduled email delivery, and on-demand PDF, CSV & API exports." color="#3B82F6" />
            </div>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
