"use client";

import { useRef, useEffect, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Battery, FlaskConical, Layers, ArrowRight, Cpu, Activity, Zap, Box } from "lucide-react";
import Link from "next/link";

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function BackgroundDust({ color = "110, 36, 255" }: { color?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = window.innerWidth, h = window.innerHeight;
    canvas.width = w; canvas.height = h;
    const pts: { x: number; y: number; vx: number; vy: number; s: number }[] = [];
    for (let i = 0; i < 120; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, s: Math.random() * 2 + 0.5 });
    let id: number;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgba(${color}, 0.45)`;
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill();
      }
      id = requestAnimationFrame(draw);
    };
    draw();
    const onR = () => { w = window.innerWidth; h = window.innerHeight; canvas.width = w; canvas.height = h; };
    window.addEventListener("resize", onR);
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", onR); };
  }, [color]);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />;
}

function SolutionCard({ icon: Icon, tag, title, description, features, color, extraFeatures }: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties; strokeWidth?: number }>;
  tag: string; title: string; description: string;
  features: { icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; text: string }[];
  color: string; extraFeatures: string[];
}) {
  return (
    <div className="rounded-[2.5rem] p-10 md:p-12 border w-full backdrop-blur-2xl border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.4)]" style={{ background: "rgba(5,5,15,0.55)" }}>
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border" style={{ borderColor: `${color}50`, background: "rgba(0,0,0,0.35)" }}>
        <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: color }} />
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color }}>{tag}</span>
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
      <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-medium transition-all transform hover:scale-105 border border-white/10" style={{ background: `${color}25`, boxShadow: `0 0 30px ${color}35` }}>
        Discuss Your Project <ArrowRight className="w-5 h-5" />
      </Link>
    </div>
  );
}

const SCENES = [
  { bg: "radial-gradient(ellipse at 60% 40%, #3b0f8c 0%, #0d0520 55%, #020202 100%)", accent: "rgba(110,36,255,0.18)" },
  { bg: "radial-gradient(ellipse at 30% 60%, #1a0a4a 0%, #0a0820 50%, #020202 100%)", accent: "rgba(110,36,255,0.15)" },
  { bg: "radial-gradient(ellipse at 70% 30%, #032a1a 0%, #050e0a 55%, #020202 100%)", accent: "rgba(16,185,129,0.15)" },
  { bg: "radial-gradient(ellipse at 40% 70%, #031a3a 0%, #050b1a 55%, #020202 100%)", accent: "rgba(59,130,246,0.15)" },
];

export default function ProcessModellingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const xTranslate = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const s0 = useTransform(scrollYProgress, [0, 0.15, 0.3], [1, 1, 0]);
  const s1 = useTransform(scrollYProgress, [0.2, 0.33, 0.55, 0.65], [0, 1, 1, 0]);
  const s2 = useTransform(scrollYProgress, [0.55, 0.67, 0.88, 0.95], [0, 1, 1, 0]);
  const s3 = useTransform(scrollYProgress, [0.85, 0.95, 1], [0, 1, 1]);
  const ops = [s0, s1, s2, s3];
  const bubbles = useMemo(() => Array.from({ length: 8 }, (_, i) => ({ ix: seededRandom(i*7+1)*200-100, iy: seededRandom(i*7+2)*200+100, ay: seededRandom(i*7+3)*-200-100, dur: seededRandom(i*7+4)*3+2, del: seededRandom(i*7+5)*2 })), []);

  return (
    <main ref={containerRef} className="relative text-white" style={{ height: "400vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {SCENES.map((sc, i) => (<motion.div key={i} className="absolute inset-0 z-0" style={{ opacity: ops[i] }}><div className="absolute inset-0" style={{ background: sc.bg }} /><div className="absolute inset-0" style={{ background: sc.accent }} /></motion.div>))}
        <BackgroundDust />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(2,2,2,0.7)_100%)] pointer-events-none z-10" />
        <motion.div className="flex h-full w-[400vw] relative z-20" style={{ x: xTranslate }}>
          {/* Hero */}
          <div className="w-screen h-full flex items-center justify-center px-6 text-center">
            <div className="max-w-4xl">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border border-[#6E24FF]/40" style={{ background: "rgba(110,36,255,0.12)", backdropFilter: "blur(12px)" }}>
                <span className="w-2 h-2 rounded-full bg-[#6E24FF] animate-pulse" />
                <span className="text-xs font-semibold text-[#a78bfa] uppercase tracking-widest">Advanced Research &amp; Simulation</span>
              </motion.div>
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 drop-shadow-2xl">Process <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] via-[#60a5fa] to-[#34d399]">Modelling</span></h1>
              <p className="text-xl md:text-2xl text-neutral-300 mb-12 font-light max-w-2xl mx-auto">Bridging the gap between theory and industrial reality through physics-based simulations.</p>
              <div className="animate-bounce flex flex-col items-center gap-3">
                <span className="text-xs uppercase tracking-[0.3em] text-neutral-400">Scroll to enter the track</span>
                <ArrowRight className="rotate-90 w-6 h-6 text-neutral-500" />
              </div>
            </div>
          </div>
          {/* Fuel Cells */}
          <div className="w-screen h-full flex flex-col lg:flex-row items-center px-12 lg:px-24 gap-16">
            <div className="w-full lg:w-1/2">
              <SolutionCard icon={Battery} tag="Electrochemical" title="Fuel Cell Technology" description="Specialized R&D for next-gen energy storage. We design custom MEAs and stacks with verified performance characteristics." features={[{ icon: Activity, text: "MEA Fabrication & Analysis" }, { icon: Zap, text: "Advanced Stack Design" }, { icon: Activity, text: "Performance Validation" }]} color="#a78bfa" extraFeatures={["EIS characterization", "Degradation modeling"]} />
            </div>
            <div className="w-full lg:w-1/2 h-[60vh] flex items-center justify-center">
              <div className="relative w-full h-full bg-contain bg-no-repeat bg-center mix-blend-screen opacity-80" style={{ backgroundImage: "url('/fuel-cell-tech.png')" }} />
            </div>
          </div>
          {/* R&D */}
          <div className="w-screen h-full flex flex-col lg:flex-row-reverse items-center px-12 lg:px-24 gap-16">
            <div className="w-full lg:w-1/2">
              <SolutionCard icon={FlaskConical} tag="R&D Services" title="Process Optimization" description="Harnessing chemical engineering fundamentals to solve complex scale-up and optimization challenges." features={[{ icon: FlaskConical, text: "Reactor Design & Scale-up" }, { icon: Activity, text: "Kinetic Modelling" }, { icon: Zap, text: "Control Strategy Tuning" }]} color="#34d399" extraFeatures={["P&ID review", "Mass & Energy balance"]} />
            </div>
            <div className="w-full lg:w-1/2 h-[60vh] flex items-center justify-center p-12 rounded-[3rem] border border-white/5 overflow-hidden relative" style={{ background: "rgba(16,185,129,0.05)", backdropFilter: "blur(12px)" }}>
              <FlaskConical className="w-48 h-48 text-[#34d399]/20 z-10 relative" strokeWidth={0.5} />
              {bubbles.map((b, i) => (<motion.div key={i} className="absolute w-4 h-4 rounded-full bg-[#34d399]/20" initial={{ x: b.ix, y: b.iy, opacity: 0 }} animate={{ y: b.ay, opacity: [0, 1, 0], scale: [1, 1.5, 0.5] }} transition={{ duration: b.dur, repeat: Infinity, delay: b.del }} />))}
              <motion.div className="absolute w-72 h-72 border border-[#34d399]/25 rounded-full" animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} />
              <motion.div className="absolute w-96 h-96 border border-dashed border-[#34d399]/15 rounded-full" animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} />
            </div>
          </div>
          {/* Digital Twins */}
          <div className="w-screen h-full flex flex-col lg:flex-row items-center px-12 lg:px-24 gap-16">
            <div className="w-full lg:w-1/2">
              <SolutionCard icon={Layers} tag="Digital Twins" title="Virtual Twin Systems" description="Physics-informed digital representations of physical assets for real-time monitoring and predictive maintenance." features={[{ icon: Box, text: "Dynamic Simulation Models" }, { icon: Activity, text: "Real-time Synchronization" }, { icon: Cpu, text: "Predictive Analytics" }]} color="#60a5fa" extraFeatures={["What-if scenario analysis", "Remote asset management"]} />
            </div>
            <div className="w-full lg:w-1/2 h-[60vh] flex items-center justify-center p-12 rounded-[3rem] border border-white/5 overflow-hidden relative" style={{ background: "rgba(59,130,246,0.06)", backdropFilter: "blur(12px)" }}>
              <Layers className="w-48 h-48 text-[#60a5fa]/20 z-10 relative" strokeWidth={0.5} />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:40px_40px]" />
              <motion.div className="absolute inset-0 z-0" style={{ background: "linear-gradient(180deg, transparent, rgba(59,130,246,0.2), transparent)" }} animate={{ top: ["-100%", "200%"] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} />
              <motion.div className="absolute w-64 h-64 border border-[#60a5fa]/30 rounded-lg" animate={{ rotateX: 360, rotateY: 180 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} style={{ transformStyle: "preserve-3d" }} />
            </div>
          </div>
        </motion.div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex items-center gap-8">
          {["Start", "Fuel Cells", "R&D", "Twins"].map((l, i) => (<div key={i} className="flex flex-col items-center gap-2"><div className="h-1.5 w-2 rounded-full bg-white/20" /><span className="text-[10px] uppercase tracking-tighter text-neutral-500">{l}</span></div>))}
        </div>
      </div>
    </main>
  );
}
