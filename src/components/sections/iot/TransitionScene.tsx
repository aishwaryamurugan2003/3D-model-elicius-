"use client";

import { MotionValue, motion, useTransform } from "framer-motion";

/* ── Data particles flowing from factory to control room ── */

function Particle({ delay, path }: { delay: number; path: { x1: number; y1: number; x2: number; y2: number } }) {
  return (
    <circle r={2.5} fill="#3B82F6" opacity={0.8}>
      <animate attributeName="cx" from={path.x1} to={path.x2} dur="2.5s" begin={`${delay}s`} repeatCount="indefinite" />
      <animate attributeName="cy" from={path.y1} to={path.y2} dur="2.5s" begin={`${delay}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;1;0" dur="2.5s" begin={`${delay}s`} repeatCount="indefinite" />
      <animate attributeName="r" values="1;3;2;1" dur="2.5s" begin={`${delay}s`} repeatCount="indefinite" />
    </circle>
  );
}

const particles = Array.from({ length: 24 }).map((_, i) => ({
  delay: i * 0.2,
  path: {
    x1: 50 + Math.random() * 200,
    y1: 50 + Math.random() * 100,
    x2: 550 + Math.random() * 200,
    y2: 350 + Math.random() * 100,
  },
}));

export default function TransitionScene({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.3, 0.4, 0.55, 0.65], [0, 1, 1, 0]);
  const scale = useTransform(progress, [0.3, 0.5, 0.65], [0.95, 1, 1.05]);

  return (
    <motion.div className="absolute inset-0" style={{ opacity, scale }}>
      {/* Gradient background transitioning from warm to cool */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse at center, rgba(59,130,246,0.15) 0%, rgba(110,36,255,0.08) 40%, rgba(2,2,2,0.95) 80%)"
      }} />

      {/* Cable conduit visual */}
      <svg viewBox="0 0 800 500" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        {/* Main data conduit paths */}
        <path d="M 0 250 C 200 250, 200 150, 400 250 C 600 350, 600 250, 800 250"
          fill="none" stroke="#3B82F6" strokeWidth={2} opacity={0.15} />
        <path d="M 0 230 C 180 230, 220 180, 400 230 C 580 280, 620 230, 800 230"
          fill="none" stroke="#6E24FF" strokeWidth={1.5} opacity={0.1} />
        <path d="M 0 270 C 180 270, 220 320, 400 270 C 580 220, 620 270, 800 270"
          fill="none" stroke="#3B82F6" strokeWidth={1.5} opacity={0.1} />

        {/* Flowing dash lines along conduit */}
        <path d="M 0 250 C 200 250, 200 150, 400 250 C 600 350, 600 250, 800 250"
          fill="none" stroke="#3B82F6" strokeWidth={1} strokeDasharray="12 8"
          opacity={0.4} className="animate-dash-flow" />

        {/* Data particles */}
        {particles.map((p, i) => (
          <Particle key={i} delay={p.delay} path={p.path} />
        ))}

        {/* Glowing nodes along the path */}
        {[200, 400, 600].map((nx, i) => (
          <g key={i}>
            <circle cx={nx} cy={250 + (i === 1 ? 0 : (i === 0 ? -30 : 30))} r={6}
              fill="#3B82F6" opacity={0.8} className="animate-pulse-glow"
              style={{ animationDelay: `${i * 0.5}s` }} />
            <circle cx={nx} cy={250 + (i === 1 ? 0 : (i === 0 ? -30 : 30))} r={16}
              fill="none" stroke="#3B82F6" strokeWidth={0.5} opacity={0.3}
              className="animate-signal-wave" style={{ animationDelay: `${i * 0.5}s` }} />
          </g>
        ))}
      </svg>

      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass border border-[#3B82F6]/20">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse"
                style={{ animationDelay: `${i * 0.3}s` }} />
            ))}
          </div>
          <span className="text-sm font-medium text-[#3B82F6]/80 uppercase tracking-widest">
            Data in Transit
          </span>
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#6E24FF] animate-pulse"
                style={{ animationDelay: `${i * 0.3 + 0.15}s` }} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
