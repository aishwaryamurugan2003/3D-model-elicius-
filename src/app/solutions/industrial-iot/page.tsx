"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Zap, LayoutDashboard, ArrowRight, Wifi, Cpu, Activity, Monitor } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

const FactoryScene = dynamic(() => import("@/components/three/FactoryScene"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-[#0a0a0f]" />,
});

// A simple wrapper for the 3D scene
function ThreeSceneBridge() {
  return <FactoryScene />;
}

// Hook to track scroll progress smoothly
function useScrollProgressValue(ref: React.RefObject<HTMLElement>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return progress;
}

function SolutionCard({ icon: Icon, tag, title, description, features, color, extraFeatures }: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties; strokeWidth?: number }>;
  tag: string; title: string; description: string;
  features: { icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; text: string }[];
  color: string; extraFeatures: string[];
}) {
  return (
    <motion.div className="rounded-[2.5rem] p-10 md:p-12 border w-full glass-card backdrop-blur-2xl border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.4)]">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border" style={{ borderColor: `${color}40`, background: "rgba(0,0,0,0.3)" }}>
        <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: color }} />
        <span className="text-sm font-semibold uppercase tracking-widest" style={{ color }}>{tag}</span>
      </div>
      <div className="flex items-start gap-5 mb-5">
        <div className="p-4 rounded-2xl shrink-0 border" style={{ background: `${color}15`, borderColor: `${color}30` }}>
          <Icon className="w-9 h-9" style={{ color }} strokeWidth={1.5} />
        </div>
        <h3 className="text-3xl font-bold text-white leading-tight">{title}</h3>
      </div>
      <p className="text-neutral-300 text-lg leading-relaxed mb-8">{description}</p>
      <div className="space-y-4 mb-8">
        {features.map((f, i) => { const FI = f.icon; return (<div key={i} className="flex items-center gap-3 text-neutral-200"><FI className="w-5 h-5 shrink-0" style={{ color }} /><span className="text-base">{f.text}</span></div>); })}
      </div>
      <ul className="space-y-2 mb-10 border-l pl-6" style={{ borderColor: `${color}30` }}>
        {extraFeatures.map((f, i) => (<li key={i} className="flex items-center gap-2.5 text-neutral-400 text-sm italic"><ArrowRight className="w-4 h-4 shrink-0" style={{ color }} />{f}</li>))}
      </ul>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-medium transition-all border border-white/10" style={{ background: `${color}20`, boxShadow: `0 0 25px ${color}30` }}>
          Get a Quote <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default function IndustrialIoTPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const corridorOpacity = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.72], [0, 1, 1, 0]);
  const corridorScale   = useTransform(scrollYProgress, [0.3, 0.72], [1, 1.4]);
  const controlOpacity  = useTransform(scrollYProgress, [0.58, 0.72, 1], [0, 1, 1]);
  const controlScale    = useTransform(scrollYProgress, [0.58, 0.85], [1.1, 1]);
  
  // Hero fades out and slides up out of the viewport
  const heroFadeOut     = useTransform(scrollYProgress, [0.0, 0.15], [1, 0]);
  const heroY           = useTransform(scrollYProgress, [0.0, 0.15], ["0%", "-100%"]);
  
  const energyOpacity   = useTransform(scrollYProgress, [0.12, 0.2, 0.35, 0.45], [0, 1, 1, 0]);
  const dashOpacity     = useTransform(scrollYProgress, [0.65, 0.75, 1], [0, 1, 1]);

  return (
    <main ref={containerRef} className="relative text-white" style={{ height: "500vh" }}>
      
      {/* 3D Scene — fixed background */}
      <div className="fixed inset-0 z-0 bg-[#0a0a0f]">
        <ThreeSceneBridge />
        {/* Dark overlay to ensure text readability against the bright 3D model */}
        <div className="absolute inset-0 bg-black/60 pointer-events-none" />
      </div>

      <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">


        {/* Hero */}
        <motion.div className="absolute inset-0 z-20 flex items-center justify-center px-6 pointer-events-auto" style={{ opacity: heroFadeOut, y: heroY }}>
          <div className="text-center max-w-4xl glass-card p-12 md:p-16 rounded-[3rem] border border-white/10 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.4)]">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border border-[#F59E0B]/30" style={{ background: "rgba(0,0,0,0.4)" }}>
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
              <span className="text-xs font-semibold text-[#F59E0B] uppercase tracking-widest">Deep-Tech IoT</span>
            </motion.div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 text-white drop-shadow-lg">Industrial <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] to-[#3B82F6]">IoT</span></h1>
            <p className="text-xl md:text-2xl text-neutral-200 mb-12 font-light max-w-2xl mx-auto drop-shadow-md">Connecting machines, empowering people. From the floor to the cloud.</p>
            <div className="animate-bounce flex flex-col items-center gap-3">
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-400 font-medium">Scroll to explore</span>
              <ArrowRight className="rotate-90 w-6 h-6 text-neutral-400" />
            </div>
          </div>
        </motion.div>

        {/* Card 1 */}
        <motion.div className="absolute inset-0 z-20 flex items-center justify-center px-6 pointer-events-auto" style={{ opacity: energyOpacity }}>
          <div className="max-w-2xl w-full">
            <SolutionCard icon={Zap} tag="Energy" title="Continuous Monitoring" description="Real-time power analytics and anomaly detection for industrial facilities." features={[{ icon: Activity, text: "CT Clamp Sensors" }, { icon: Wifi, text: "LPWAN Connectivity" }, { icon: Cpu, text: "Edge Intelligence" }]} color="#F59E0B" extraFeatures={["Harmonics analysis", "Cost optimization"]} />
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div className="absolute inset-0 z-20 flex items-center justify-center px-6 pointer-events-auto" style={{ opacity: dashOpacity }}>
          <div className="max-w-2xl w-full">
            <SolutionCard icon={LayoutDashboard} tag="Digital" title="IoT Dashboards" description="Customized visualization platforms for industrial data streams." features={[{ icon: Monitor, text: "Web Dashboards" }, { icon: Cpu, text: "Mobile Apps" }, { icon: Activity, text: "Alert Systems" }]} color="#3B82F6" extraFeatures={["Role-based access", "Predictive maintenance"]} />
          </div>
        </motion.div>
      </div>
    </main>
  );
}
