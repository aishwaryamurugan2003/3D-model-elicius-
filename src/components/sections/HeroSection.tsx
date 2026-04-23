"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

/**
 * High-density dust animation exclusively for the Hero Section.
 */
function DenseDustNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const symbols = ["{ }", "< >", "/>", "0 1", "λ", "∑", "∫", "π", "Φ", "⚙️", "ƒ(x)", "📡", "₹", "ƎE"];

    // Nodes
    const numNodes = Math.floor((width * height) / 30000); // More nodes
    const nodes: { x: number; y: number; vx: number; vy: number; symbol: string; phase: number }[] = [];
    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Dense Dust Particles
    const numParticles = Math.floor((width * height) / 1500); // Reduced density as requested
    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.0,
        vy: (Math.random() - 0.5) * 1.0,
        size: Math.random() * 2.0 + 0.5,
      });
    }

    let animId: number;
    let lastTime = performance.now();

    const draw = (time: number) => {
      const dt = Math.min((time - lastTime) / 16, 2);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      // Update nodes
      for (let i = 0; i < numNodes; i++) {
        const node = nodes[i];
        node.x += node.vx * dt;
        node.y += node.vy * dt;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      // Draw vibrating connections
      ctx.lineWidth = 1.5;
      for (let i = 0; i < numNodes; i++) {
        for (let j = i + 1; j < numNodes; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 350) {
            const vibration = Math.sin(time * 0.006 + nodes[i].phase) * 0.5 + 0.5;
            // Higher opacity connections
            const alpha = (1 - dist / 350) * 0.4 * vibration;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(110, 36, 255, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // Draw high-opacity dust
      ctx.fillStyle = "rgba(180, 180, 255, 0.9)"; // Much brighter/opaque
      for (const p of particles) {
        p.vx += (Math.random() - 0.5) * 0.04;
        p.vy += (Math.random() - 0.5) * 0.04;
        p.vx *= 0.98;
        p.vy *= 0.98;

        const dxM = p.x - mouse.x;
        const dyM = p.y - mouse.y;
        const distM = Math.sqrt(dxM * dxM + dyM * dyM);

        if (distM < 180) { // Larger interaction radius
          const force = (180 - distM) / 180;
          const angle = Math.atan2(dyM, dxM);
          p.vx += Math.cos(angle) * force * 2.5;
          p.vy += Math.sin(angle) * force * 2.5;
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw nodes
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 16px monospace";
      for (const node of nodes) {
        const glowAlpha = Math.sin(time * 0.004 + node.phase) * 0.3 + 0.3; // Reduced base glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 40); // Reduced radius
        gradient.addColorStop(0, `rgba(59, 130, 246, ${glowAlpha * 0.6})`); // Reduced opacity multiplier
        gradient.addColorStop(1, "rgba(59, 130, 246, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 40, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${0.6 + glowAlpha * 0.2})`; // Slightly less bright text
        ctx.fillText(node.symbol, node.x, node.y);
      }

      animId = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    animId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />;
}

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">

      {/* Opaque dark background for Hero only, to hide the global animation behind it */}
      <div className="absolute inset-0 bg-[#020202] z-0" />

      {/* Dense dust animation exclusively for the hero section */}
      <DenseDustNetworkCanvas />

      {/* Radial gradient overlay to blend canvas with edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020202_90%)] pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center justify-center pointer-events-none">

        <div className="max-w-4xl mx-auto p-8 md:p-12 rounded-[2.5rem] glass-card bg-[#020202]/30 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] pointer-events-auto flex flex-col items-center text-center relative overflow-hidden">

          {/* Subtle inner glow for the card */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-[var(--color-primary)]/30 backdrop-blur-xl relative z-10"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse" />
            <span className="text-xs font-semibold text-[var(--color-primary)] uppercase tracking-widest">
              Deep-Tech Startup from IIT Madras
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] relative z-10"
          >
            Any Industry.. Any Process.. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] via-[#3B82F6] to-[#6E24FF]">
              We make it Efficient & Intelligent
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="max-w-3xl mx-auto text-lg md:text-xl text-neutral-300 mb-10 leading-relaxed font-light drop-shadow-md relative z-10"
          >
            With our expertise in AI, IoT, and advanced process modelling research
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10"
          >
            <Link
              href="/solutions/industrial-iot"
              className="px-8 py-4 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-[0_0_25px_rgba(110,36,255,0.5)] hover:shadow-[0_0_35px_rgba(110,36,255,0.8)] border border-white/10"
            >
              Explore Solutions
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-medium transition-all duration-300 transform hover:scale-105 border border-white/20 backdrop-blur-xl"
            >
              Work With Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
