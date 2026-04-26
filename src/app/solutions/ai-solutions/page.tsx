"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Brain, ArrowRight, Bot, MessageSquare, TrendingUp } from "lucide-react";
import Link from "next/link";

/* ── Neural Network Canvas ── */
function NeuralNetworkBG() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = window.innerWidth, h = document.body.scrollHeight;
    canvas.width = w; canvas.height = h;

    const colors = ["110,36,255", "59,130,246", "139,92,246", "167,139,250"];
    const nodes: { bx: number; by: number; x: number; y: number; r: number; sp: number; ph: number; c: string }[] = [];
    for (let i = 0; i < 80; i++) {
      const bx = Math.random() * w, by = Math.random() * h;
      nodes.push({ bx, by, x: bx, y: by, r: Math.random() * 3 + 1, sp: Math.random() * 0.004 + 0.001, ph: Math.random() * Math.PI * 2, c: colors[i % colors.length] });
    }

    let t = 0, animId: number;
    const draw = () => {
      // Resize if scrollHeight changed
      const newH = document.body.scrollHeight;
      if (canvas.height !== newH) { canvas.height = newH; h = newH; }

      ctx.clearRect(0, 0, w, h);
      t += 0.016;

      for (const n of nodes) {
        n.x = n.bx + Math.sin(t * n.sp * 60 + n.ph) * 25;
        n.y = n.by + Math.cos(t * n.sp * 40 + n.ph) * 18;
      }

      // Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 220) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(110, 36, 255, ${(1 - dist / 220) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      for (const n of nodes) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + n.ph);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * (1 + pulse * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.c}, ${0.25 + pulse * 0.35})`;
        ctx.fill();
        // Glow
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 4);
        g.addColorStop(0, `rgba(${n.c}, ${0.08 * pulse})`);
        g.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }

      // Data particles
      for (let i = 0; i < 12; i++) {
        const a = Math.floor((t * 2 + i * 5.7) % nodes.length);
        const b = (a + 1) % nodes.length;
        const p = ((t * 0.4 + i * 0.08) % 1);
        const px = nodes[a].x + (nodes[b].x - nodes[a].x) * p;
        const py = nodes[a].y + (nodes[b].y - nodes[a].y) * p;
        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 139, 250, ${0.5 * (1 - Math.abs(p - 0.5) * 2)})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };
    draw();
    const onR = () => { w = window.innerWidth; canvas.width = w; for (const n of nodes) { n.bx = Math.random() * w; n.by = Math.random() * h; } };
    window.addEventListener("resize", onR);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", onR); };
  }, []);
  return <canvas ref={canvasRef} className="fixed inset-0 w-full pointer-events-none z-0" style={{ height: "100%" }} />;
}

/* ── Glass Section with Image ── */
function GlassSection({ icon: Icon, tag, title, description, features, color, idx, image }: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties; strokeWidth?: number }>;
  tag: string; title: string; description: string; features: string[]; color: string; idx: number; image: string;
}) {
  const isReversed = idx % 2 !== 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12 lg:gap-16 w-full`}
    >
      {/* Text Card */}
      <div className="glass-card rounded-[2rem] p-10 md:p-12 border border-white/10 backdrop-blur-2xl w-full lg:w-1/2 shadow-[0_8px_60px_rgba(0,0,0,0.4)]">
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
        <p className="text-neutral-300 text-lg leading-relaxed mb-8">{description}</p>
        <ul className="space-y-3 mb-10 border-l pl-6" style={{ borderColor: `${color}25` }}>
          {features.map((f, i) => (<li key={i} className="flex items-center gap-2.5 text-neutral-300 text-sm"><ArrowRight className="w-4 h-4 shrink-0" style={{ color }} />{f}</li>))}
        </ul>
        <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-medium transition-all transform hover:scale-105 border border-white/10" style={{ background: `${color}20`, boxShadow: `0 0 25px ${color}30` }}>
          Start a Project <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="w-full lg:w-1/2 flex items-center justify-center"
      >
        <div className="relative w-full aspect-square max-w-lg rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_8px_60px_rgba(0,0,0,0.4)]" style={{ boxShadow: `0 0 80px ${color}15` }}>
          <img src={image} alt={title} className="w-full h-full object-cover" />
          {/* Subtle gradient overlay to blend with theme */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      </motion.div>
    </motion.div>
  );
}

const SECTIONS = [
  {
    icon: Bot, tag: "Custom AI Agents", title: "Autonomous AI Agents",
    description: "Purpose-built autonomous agents that reason, plan, and execute complex workflows across your enterprise systems.",
    features: ["Multi-step task orchestration", "Tool-use & API integration", "Memory & context management", "Human-in-the-loop guardrails", "Domain-specific knowledge bases"],
    color: "#8B5CF6", image: "/ai1.png",
  },
  {
    icon: MessageSquare, tag: "LLM & NLP", title: "LLM Integration & Fine-tuning",
    description: "Deploy and fine-tune large language models for document analysis, conversational AI, and knowledge extraction in regulated industries.",
    features: ["RAG pipeline architecture", "Domain-specific fine-tuning", "Enterprise chatbots & copilots", "Document intelligence & parsing", "Compliance-aware generation"],
    color: "#3B82F6", image: "/ai2.png",
  },
  {
    icon: TrendingUp, tag: "Predictive AI", title: "Predictive Intelligence",
    description: "ML models for predictive maintenance, quality forecasting, and anomaly detection — deployed at the edge or in the cloud.",
    features: ["Time-series forecasting models", "Anomaly detection pipelines", "Computer vision for inspection", "Edge-optimized inference", "Real-time dashboards & alerts"],
    color: "#a78bfa", image: "/ai3.png",
  },
];

export default function AISolutionsPage() {
  return (
    <main className="relative min-h-screen text-white bg-[#020208]">
      {/* Neural network background covers entire page */}
      <NeuralNetworkBG />

      {/* Subtle gradient overlay */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(2,2,8,0.5)_100%)] pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero */}
        <section className="min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-[#6E24FF]/40">
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
              <span className="text-xs font-semibold text-[#a78bfa] uppercase tracking-widest">Artificial Intelligence</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 drop-shadow-2xl">
              AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#6E24FF] to-[#3B82F6]">Solutions</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-neutral-300 mb-12 font-light max-w-2xl mx-auto">
              Custom AI agents, LLM integrations, and predictive intelligence built for industrial-grade performance.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="animate-bounce flex flex-col items-center gap-3">
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-400">Scroll to explore</span>
              <ArrowRight className="rotate-90 w-6 h-6 text-neutral-500" />
            </motion.div>
          </div>
        </section>

        {/* Solution cards — alternating left/right with glass backgrounds */}
        <section className="px-6 md:px-16 lg:px-24 pb-32 space-y-32">
          {SECTIONS.map((sec, idx) => (
            <GlassSection key={idx} idx={idx} icon={sec.icon} tag={sec.tag} title={sec.title}
              description={sec.description} features={sec.features} color={sec.color} image={sec.image} />
          ))}
        </section>
      </div>
    </main>
  );
}
