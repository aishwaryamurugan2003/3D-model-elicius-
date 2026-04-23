"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useSpring } from "framer-motion";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const spring = useSpring(0, { duration: 2500, bounce: 0 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (inView) {
      spring.set(value);
    }
  }, [inView, spring, value]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      setDisplayValue(Math.floor(latest));
    });
  }, [spring]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function ImpactMetrics() {
  const metrics = [
    { label: "Devices Deployed", value: 250, suffix: "+" },
    { label: "Data Points Processed", value: 50, suffix: "M+" },
    { label: "Research Projects", value: 45, suffix: "+" },
    { label: "Industrial Clients", value: 120, suffix: "+" },
  ];

  return (
    <section className="py-32 w-full relative border-y border-white/5">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#6e24ff1a_1px,transparent_1px),linear-gradient(to_bottom,#6e24ff1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {metrics.map((metric, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              className="text-center p-8 rounded-2xl glass-card relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-primary)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-br from-white to-neutral-500 font-mono">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="text-sm text-[var(--color-primary)] uppercase tracking-widest font-semibold">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
