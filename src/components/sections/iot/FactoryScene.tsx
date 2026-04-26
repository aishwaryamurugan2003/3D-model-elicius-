"use client";

import { MotionValue, motion, useTransform } from "framer-motion";

/* ── SVG factory floor: machines, motors, IoT sensors, network signals ── */

function Motor({ x, y, size = 40 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Motor body */}
      <rect x={-size/2} y={-size/3} width={size} height={size*0.66} rx={4}
        fill="#2a2a2a" stroke="#F59E0B" strokeWidth={1} opacity={0.9} />
      {/* Shaft */}
      <line x1={size/2} y1={0} x2={size/2+20} y2={0}
        stroke="#888" strokeWidth={3} />
      {/* Spinning rotor */}
      <g className="animate-spin-motor" style={{ transformOrigin: `${size/2+20}px 0px` }}>
        <circle cx={size/2+20} cy={0} r={8} fill="none" stroke="#F59E0B" strokeWidth={1.5} opacity={0.6} />
        <line x1={size/2+12} y1={0} x2={size/2+28} y2={0} stroke="#F59E0B" strokeWidth={1} opacity={0.5} />
        <line x1={size/2+20} y1={-8} x2={size/2+20} y2={8} stroke="#F59E0B" strokeWidth={1} opacity={0.5} />
      </g>
      {/* IoT sensor dot */}
      <circle cx={0} cy={-size/3 - 8} r={4} fill="#3B82F6" className="animate-pulse-glow" />
      {/* Sensor antenna */}
      <line x1={0} y1={-size/3 - 12} x2={0} y2={-size/3 - 22} stroke="#3B82F6" strokeWidth={1} opacity={0.6} />
    </g>
  );
}

function ConveyorBelt({ y }: { y: number }) {
  return (
    <g>
      <rect x={60} y={y} width={680} height={8} rx={4} fill="#1a1a1a" stroke="#333" strokeWidth={1} />
      {/* Rollers */}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={90 + i * 55} cy={y + 4} r={6} fill="#222" stroke="#444" strokeWidth={1}>
          <animateTransform attributeName="transform" type="rotate"
            from={`0 ${90 + i * 55} ${y + 4}`} to={`360 ${90 + i * 55} ${y + 4}`}
            dur="2s" repeatCount="indefinite" />
        </circle>
      ))}
      {/* Items on belt */}
      {[150, 370, 540].map((bx, i) => (
        <rect key={i} x={bx} y={y - 14} width={24} height={14} rx={2} fill="#333" stroke="#555" strokeWidth={0.5} />
      ))}
    </g>
  );
}

function NetworkSignals({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={0} cy={0} r={10} fill="none" stroke="#3B82F6" strokeWidth={1}
          opacity={0.6} className="animate-signal-wave"
          style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
      {/* Router/gateway box */}
      <rect x={-8} y={-8} width={16} height={16} rx={3} fill="#1a1a2e" stroke="#3B82F6" strokeWidth={1} />
      <circle cx={0} cy={0} r={2} fill="#3B82F6" className="animate-blink-led" />
    </g>
  );
}

function DataCable({ points }: { points: string }) {
  return (
    <polyline points={points} fill="none" stroke="#3B82F6" strokeWidth={1.5}
      strokeDasharray="6 4" opacity={0.3} className="animate-dash-flow" />
  );
}

export default function FactoryScene({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0, 0.32, 0.42], [1, 1, 0]);
  const scale = useTransform(progress, [0, 0.35, 0.45], [1, 1, 1.15]);
  const y = useTransform(progress, [0, 0.35, 0.45], [0, 0, -60]);

  return (
    <motion.div className="absolute inset-0" style={{ opacity, scale, y }}>
      {/* Background image */}
      <div className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: "url('/factory-floor-bg.png')" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

      {/* SVG overlay */}
      <svg viewBox="0 0 800 500" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        {/* Machines */}
        <Motor x={120} y={200} size={50} />
        <Motor x={340} y={180} size={60} />
        <Motor x={580} y={210} size={45} />
        <Motor x={680} y={160} size={55} />

        {/* Conveyor */}
        <ConveyorBelt y={320} />

        {/* Pipe system */}
        <path d="M 50 120 H 200 V 160 H 400 V 130 H 600 V 100 H 750"
          fill="none" stroke="#555" strokeWidth={6} opacity={0.4} />
        <path d="M 50 120 H 200 V 160 H 400 V 130 H 600 V 100 H 750"
          fill="none" stroke="#F59E0B" strokeWidth={1} strokeDasharray="8 6"
          opacity={0.3} className="animate-dash-flow" />

        {/* Network signals */}
        <NetworkSignals x={250} y={100} />
        <NetworkSignals x={500} y={80} />

        {/* Data cables connecting sensors to gateway */}
        <DataCable points="120,184 120,100 250,100" />
        <DataCable points="340,162 340,100 250,100" />
        <DataCable points="580,195 580,80 500,80" />
        <DataCable points="680,143 680,80 500,80" />

        {/* Ceiling beams */}
        {[0, 200, 400, 600].map((bx, i) => (
          <rect key={i} x={bx} y={40} width={200} height={6} fill="#1a1a1a" opacity={0.5} />
        ))}

        {/* Overhead lights */}
        {[100, 300, 500, 700].map((lx, i) => (
          <g key={i}>
            <rect x={lx - 4} y={46} width={8} height={12} fill="#333" />
            <ellipse cx={lx} cy={68} rx={30} ry={50} fill="#F59E0B" opacity={0.04} />
          </g>
        ))}
      </svg>

      {/* Title overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-[#F59E0B]/30">
          <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
          <span className="text-xs font-semibold text-[#F59E0B] uppercase tracking-widest">Shop Floor</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white text-center mb-4">
          Industrial <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] to-[#3B82F6]">IoT</span>
        </h1>
        <p className="text-neutral-400 text-lg max-w-xl text-center">
          From the factory floor to actionable insights — scroll to explore the journey of your data.
        </p>
        {/* Scroll hint */}
        <div className="mt-12 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-neutral-500 text-xs uppercase tracking-widest">Scroll</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 4 L10 16 M4 10 L10 16 L16 10" stroke="#666" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
