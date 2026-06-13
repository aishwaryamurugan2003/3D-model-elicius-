"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Cpu, FlaskConical, Battery, Factory } from "lucide-react";

const pillars = [
  {
    title: "Industrial IoT Product Development",
    description: "Custom embedded systems, sensor fusion, and edge computing devices built for harsh industrial environments.",
    icon: Cpu,
  },
  {
    title: "AI for Manufacturing & Pharma",
    description: "Predictive maintenance, computer vision for quality control, and AI models for pharma experimentation and scale-up.",
    icon: Factory,
  },
  {
    title: "Fuel Cell & Electrochemical Systems",
    description: "Advanced research and development of PEM fuel cells, electrolyzers, and novel electrochemical architectures.",
    icon: Battery,
  },
  {
    title: "Advanced Modelling & Chemical Engineering",
    description: "Physics-based simulations, CFD, and complex modeling for naval research and chemical process optimization.",
    icon: FlaskConical,
  },
];

function TiltCard({ pillar, index }: { pillar: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = pillar.icon;

  return (
    <div className="perspective-[1000px]">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="relative w-full h-full p-8 rounded-2xl group cursor-none flex flex-col items-start gap-4"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
        }}
      >
        <div 
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, rgba(110,36,255,0.15) 0%, transparent 70%)"
          }}
        />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-white/15 group-hover:ring-[var(--color-primary)] transition-all duration-500 pointer-events-none shadow-[0_0_0_rgba(110,36,255,0)] group-hover:shadow-[0_0_30px_rgba(110,36,255,0.3)]" />
        
        <div className="p-4 rounded-xl bg-white/10 border border-white/15 group-hover:bg-[var(--color-primary)]/20 transition-colors duration-500" style={{ transform: "translateZ(40px)" }}>
          <Icon className="w-8 h-8 text-white/80 group-hover:text-white transition-colors" />
        </div>
        
        <h3 className="text-xl font-bold text-white mt-4" style={{ transform: "translateZ(30px)" }}>
          {pillar.title}
        </h3>
        <p className="text-neutral-300 leading-relaxed" style={{ transform: "translateZ(20px)" }}>
          {pillar.description}
        </p>
      </motion.div>
    </div>
  );
}

export default function WhatWeDoSection() {
  return (
    <section className="relative py-32 w-full z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            What We Do
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-neutral-300 max-w-2xl mx-auto text-lg"
          >
            We bridge the gap between physical systems and artificial intelligence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pillars.map((pillar, index) => (
            <TiltCard key={index} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
