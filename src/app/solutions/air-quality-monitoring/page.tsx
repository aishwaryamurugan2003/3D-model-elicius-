"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { Wind, BarChart2, ArrowRight, Thermometer, MapPin, AlertTriangle, Droplets } from "lucide-react";
import Link from "next/link";

// Dynamic import to avoid SSR issues with Three.js
const AirQualityScene = dynamic(() => import("@/components/three/AirQualityScene"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-[#050508]" />,
});

/* ── Glass Card ── */
function AQCard({ icon: Icon, tag, title, description, features, color, extraFeatures }: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties; strokeWidth?: number }>;
  tag: string; title: string; description: string;
  features: { icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; text: string }[];
  color: string; extraFeatures: string[];
}) {
  return (
    <div className="glass-card rounded-[2rem] p-10 md:p-12 border border-white/10 backdrop-blur-2xl shadow-[0_8px_60px_rgba(0,0,0,0.5)] max-w-2xl w-full">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border" style={{ borderColor: `${color}40`, background: "rgba(0,0,0,0.25)" }}>
        <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: color }} />
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color }}>{tag}</span>
      </div>
      <div className="flex items-start gap-5 mb-5">
        <div className="p-4 rounded-2xl shrink-0 border" style={{ background: `${color}12`, borderColor: `${color}25` }}>
          <Icon className="w-9 h-9" style={{ color }} strokeWidth={1.5} />
        </div>
        <h3 className="text-3xl font-bold text-white leading-tight">{title}</h3>
      </div>
      <p className="text-neutral-200 text-lg leading-relaxed mb-8">{description}</p>
      <div className="space-y-4 mb-8">
        {features.map((f, i) => { const FI = f.icon; return (<div key={i} className="flex items-center gap-3 text-neutral-200"><FI className="w-5 h-5 shrink-0" style={{ color }} /><span className="text-base">{f.text}</span></div>); })}
      </div>
      <ul className="space-y-2 mb-10 border-l pl-6" style={{ borderColor: `${color}25` }}>
        {extraFeatures.map((f, i) => (<li key={i} className="flex items-center gap-2.5 text-neutral-300 text-sm italic"><ArrowRight className="w-4 h-4 shrink-0" style={{ color }} />{f}</li>))}
      </ul>
      <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-medium transition-all transform hover:scale-105 border border-white/10" style={{ background: `${color}20`, boxShadow: `0 0 25px ${color}30` }}>
        Get a Quote <ArrowRight className="w-5 h-5" />
      </Link>
    </div>
  );
}

/* ── Scroll Progress Hook ── */
function useScrollProgressValue(ref: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Convert MotionValue to a plain number for Three.js
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return progress;
}

export default function AirQualityPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollProgressValue(containerRef);

  // We need a state-driven value for Three.js since MotionValues can't be passed directly
  const scrollRef = useRef(0);
  scrollProgress.on("change", (v) => { scrollRef.current = v; });

  return (
    <main ref={containerRef} className="relative text-white" style={{ height: "400vh" }}>

      {/* ── Fixed Static Background & 3D Particles ── */}
      <div className="fixed inset-0 z-0">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/aq-city-bg.png')" }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
        
        {/* 3D Scene — renders on top of the image but behind the text */}
        <ThreeSceneBridge scrollRef={scrollRef} />
      </div>

      {/* Content overlay */}
      <div className="relative z-10">
        {/* Hero — full viewport */}
        <section className="h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-[#10B981]/30">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-xs font-semibold text-[#10B981] uppercase tracking-widest">Environmental Intelligence</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 drop-shadow-2xl">
              Air <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#3B82F6]">Quality</span> Monitoring
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-neutral-200 mb-12 font-light max-w-2xl mx-auto">
              Sensing the invisible. Protecting the air we breathe with real-time industrial monitoring.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="animate-bounce flex flex-col items-center gap-3">
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-300">Scroll to explore</span>
              <ArrowRight className="rotate-90 w-6 h-6 text-neutral-400" />
            </motion.div>
          </div>
        </section>



        {/* Solution cards */}
        <section className="px-6 md:px-16 lg:px-24 pb-32 space-y-32 pt-16">
          <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }} className="flex justify-start">
            <AQCard icon={Wind} tag="Outdoor" title="Real-Time Air Quality Sensing"
              description="Minute-level tracking of environmental parameters across industrial zones and cities."
              features={[{ icon: Thermometer, text: "Multi-parameter Sensing" }, { icon: MapPin, text: "Geo-mapped Hotspots" }, { icon: AlertTriangle, text: "Instant Threshold Alerts" }]}
              color="#10B981" extraFeatures={["Solar-powered nodes", "LPWAN connectivity"]} />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }} className="flex justify-end">
            <AQCard icon={BarChart2} tag="Smart City" title="Urban Environmental Platform"
              description="Centralized intelligence for urban planners and industrial environmental officers."
              features={[{ icon: MapPin, text: "City-scale Sensor Grid" }, { icon: Droplets, text: "Weather Integration" }, { icon: BarChart2, text: "Regulatory Reporting" }]}
              color="#3B82F6" extraFeatures={["Open API access", "Forecast modeling"]} />
          </motion.div>
        </section>
      </div>
    </main>
  );
}

/* ── Bridge component: reads scrollRef every frame and renders the 3D scene ── */
function ThreeSceneBridge({ scrollRef }: { scrollRef: React.RefObject<number> }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf: number;
    const update = () => {
      setProgress(scrollRef.current ?? 0);
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [scrollRef]);

  return <AirQualityScene scrollProgress={progress} />;
}
