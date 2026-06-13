"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CircuitBoard, Network, Activity, Zap, Cloud } from "lucide-react";

const capabilities = [
  {
    title: "Embedded Systems",
    description: "Custom PCB designs, firmware development, and hardware-software co-design for industrial-grade edge devices.",
    icon: CircuitBoard,
    color: "#6E24FF",
  },
  {
    title: "Artificial Intelligence",
    description: "Customised AI powered applications, Finetuned LLMs and SLMs for domain specific inference.",
    icon: Network,
    color: "#3B82F6",
  },
  {
    title: "Sensor Fusion",
    description: "Multi-modal data integration from heterogeneous sensor arrays for precision measurement.",
    icon: Activity,
    color: "#10B981",
  },
  {
    title: "Electrochemistry Modelling",
    description: "Physics-informed simulations for fuel cells, batteries, and electrochemical systems.",
    icon: Zap,
    color: "#F59E0B",
  },
  {
    title: "Cloud & Data Pipelines",
    description: "Scalable data ingestion, processing, and visualization platforms built for industrial IoT.",
    icon: Cloud,
    color: "#EC4899",
  },
];

export default function CapabilitiesGrid() {
  const total = capabilities.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);
  const scrollAccum = useRef(0);

  // Custom scroll lock logic
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // Find if the section is occupying the screen (mostly centered)
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Is the carousel essentially centered on the screen?
      const isCentered = rect.top <= viewportHeight * 0.2 && rect.bottom >= viewportHeight * 0.8;

      if (!isCentered) return; // Allow normal scrolling if not properly aligned

      if (isTransitioning.current) {
        e.preventDefault(); // Lock scroll while animation is running
        return;
      }

      if (e.deltaY > 0) {
        // Scrolling down
        if (activeIndex < total - 1) {
          e.preventDefault(); // Trap scroll
          scrollAccum.current += e.deltaY;
          if (scrollAccum.current > 60) {
            setActiveIndex((prev) => prev + 1);
            scrollAccum.current = 0;
            isTransitioning.current = true;
            setTimeout(() => (isTransitioning.current = false), 600);
          }
        }
        // Let it naturally scroll down if at the last card
      } else if (e.deltaY < 0) {
        // Scrolling up
        if (activeIndex > 0) {
          e.preventDefault(); // Trap scroll
          scrollAccum.current += e.deltaY;
          if (scrollAccum.current < -60) {
            setActiveIndex((prev) => prev - 1);
            scrollAccum.current = 0;
            isTransitioning.current = true;
            setTimeout(() => (isTransitioning.current = false), 600);
          }
        }
        // Let it naturally scroll up if at the first card
      }
    };

    // Use passive: false to allow e.preventDefault()
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [activeIndex, total]);

  /**
   * Cylindrical 3D positioning.
   */
  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    const angleStep = (2 * Math.PI) / total;
    const angle = diff * angleStep;

    const radiusX = 550;
    const radiusZ = 450;

    const x = Math.sin(angle) * radiusX;
    const z = Math.cos(angle) * radiusZ - radiusZ;
    const normalizedZ = (z + radiusZ) / (2 * radiusZ);
    const scale = 0.6 + 0.4 * normalizedZ;
    const opacity = 0.15 + 0.85 * normalizedZ;
    const zIndex = Math.round(normalizedZ * 100);

    return { x, z, scale, opacity, zIndex, rotateY: -(diff * 25) };
  };

  return (
    <div ref={containerRef} className="relative w-full min-h-screen flex flex-col items-center justify-center py-24 overflow-hidden">
      {/* Header */}
      <div className="container mx-auto px-6 mb-12 text-center relative z-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Deep Tech <span className="text-gradient">Capabilities</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-neutral-300 max-w-xl mx-auto text-lg"
        >
          Scroll to rotate through our core technological competencies.
        </motion.p>
      </div>

      {/* 3D Cylindrical Carousel */}
      <div
        className="relative w-full flex items-center justify-center"
        style={{ perspective: "1500px", height: "550px" }}
      >
        <div className="relative w-full max-w-6xl h-full" style={{ transformStyle: "preserve-3d" }}>
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            const style = getCardStyle(idx);
            const isFront = idx === activeIndex;

            return (
              <motion.div
                key={idx}
                className="absolute left-1/2 top-1/2"
                animate={{
                  x: style.x - 200,
                  y: -250,
                  scale: style.scale,
                  opacity: style.opacity,
                  rotateY: style.rotateY,
                }}
                transition={{ type: "spring", stiffness: 150, damping: 20 }}
                style={{
                  zIndex: style.zIndex,
                  transformStyle: "preserve-3d",
                  width: "400px",
                }}
                onClick={() => setActiveIndex(idx)}
              >
                <div
                  className={`h-[500px] p-10 rounded-3xl flex flex-col justify-between cursor-pointer transition-all duration-300 ${isFront ? "border-2" : "border border-white/10"
                    }`}
                  style={{
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    borderColor: isFront ? `${cap.color}60` : undefined,
                    boxShadow: isFront
                      ? `0 0 80px ${cap.color}30, 0 30px 80px rgba(0,0,0,0.6)`
                      : "0 10px 40px rgba(0,0,0,0.3)",
                    background: isFront
                      ? `linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)`
                      : `linear-gradient(145deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%)`,
                  }}
                >
                  <div>
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center mb-8 border border-white/15"
                      style={{
                        backgroundColor: `${cap.color}25`,
                        borderColor: `${cap.color}40`,
                      }}
                    >
                      <Icon className="w-10 h-10" style={{ color: cap.color }} />
                    </div>

                    <h3 className="text-3xl font-bold text-white mb-4">{cap.title}</h3>

                    <AnimatePresence mode="wait">
                      {isFront && (
                        <motion.p
                          key={`desc-${idx}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="text-neutral-200 text-lg leading-relaxed"
                        >
                          {cap.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div
                    className="w-full h-1.5 rounded-full transition-opacity duration-300"
                    style={{
                      backgroundColor: cap.color,
                      opacity: isFront ? 0.8 : 0.3,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Progress indicator */}
      <div className="flex items-center justify-center gap-4 mt-16 relative z-20">
        {capabilities.map((cap, idx) => (
          <div
            key={idx}
            className="relative h-2 rounded-full transition-all duration-500"
            style={{
              width: idx === activeIndex ? "3rem" : "0.75rem",
              backgroundColor: idx === activeIndex ? cap.color : "rgba(255,255,255,0.15)",
            }}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-neutral-600 text-xs mt-6 uppercase tracking-widest relative z-20"
      >
        {activeIndex < total - 1 ? "↓ Scroll to rotate" : "↓ Continue scrolling"}
      </motion.p>
    </div>
  );
}
