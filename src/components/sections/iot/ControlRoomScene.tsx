"use client";

import { MotionValue, motion, useTransform } from "framer-motion";

/* ── SVG control room: monitors, dashboards, engineer silhouettes ── */

function DashboardMonitor({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Monitor frame */}
      <rect x={0} y={0} width={w} height={h} rx={4} fill="#0a0a1a" stroke="#3B82F6" strokeWidth={1} opacity={0.8} />
      {/* Screen glow */}
      <rect x={3} y={3} width={w - 6} height={h - 6} rx={2} fill="#050520" opacity={0.9} />

      {/* Line chart */}
      <polyline
        points={`${8},${h - 15} ${8 + (w - 16) * 0.15},${h - 25} ${8 + (w - 16) * 0.3},${h - 18} ${8 + (w - 16) * 0.5},${h - 35} ${8 + (w - 16) * 0.65},${h - 28} ${8 + (w - 16) * 0.8},${h - 40} ${w - 8},${h - 30}`}
        fill="none" stroke="#3B82F6" strokeWidth={1.5} strokeDasharray="200"
        className="animate-chart-draw" />

      {/* Bar chart elements */}
      {[0, 1, 2, 3, 4].map((i) => {
        const bh = 8 + Math.random() * 15;
        return (
          <rect key={i} x={8 + i * ((w - 20) / 5)} y={12} width={(w - 30) / 6} height={bh}
            rx={1} fill="#6E24FF" opacity={0.4 + Math.random() * 0.3} />
        );
      })}

      {/* Status LED */}
      <circle cx={w - 8} cy={8} r={2} fill="#10B981" className="animate-blink-led" />

      {/* Monitor stand */}
      <rect x={w / 2 - 4} y={h} width={8} height={10} fill="#222" />
      <rect x={w / 2 - 12} y={h + 10} width={24} height={3} rx={1} fill="#222" />
    </g>
  );
}

function GaugeWidget({ x, y, value }: { x: number; y: number; value: number }) {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * value);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx={0} cy={0} r={r + 4} fill="#0a0a1a" stroke="#1a1a2e" strokeWidth={1} />
      <circle cx={0} cy={0} r={r} fill="none" stroke="#1a1a2e" strokeWidth={3} />
      <circle cx={0} cy={0} r={r} fill="none" stroke="#3B82F6" strokeWidth={3}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round" transform="rotate(-90)"
        className="animate-gauge-fill" />
      <text x={0} y={4} textAnchor="middle" fill="#3B82F6" fontSize={10} fontWeight="bold">
        {Math.round(value * 100)}%
      </text>
    </g>
  );
}

function EngineerSilhouette({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y})${flip ? " scale(-1,1)" : ""}`}>
      {/* Head */}
      <circle cx={0} cy={-35} r={8} fill="#1a1a2a" />
      {/* Body */}
      <path d="M -8 -27 L -10 0 L 10 0 L 8 -27 Z" fill="#111122" />
      {/* Arms - one reaching toward desk */}
      <path d="M -8 -22 L -18 -10 L -16 -8" fill="none" stroke="#111122" strokeWidth={3} strokeLinecap="round" />
      <path d="M 8 -22 L 15 -12 L 20 -14" fill="none" stroke="#111122" strokeWidth={3} strokeLinecap="round" />
      {/* Chair */}
      <ellipse cx={0} cy={2} rx={10} ry={3} fill="#0a0a15" />
      <rect x={-2} y={2} width={4} height={15} fill="#0a0a15" />
      {/* Chair base */}
      <ellipse cx={0} cy={18} rx={8} ry={2} fill="#0a0a15" />
    </g>
  );
}

export default function ControlRoomScene({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.5, 0.62, 1], [0, 1, 1]);
  const scale = useTransform(progress, [0.5, 0.65], [0.9, 1]);
  const y = useTransform(progress, [0.5, 0.65], [40, 0]);

  return (
    <motion.div className="absolute inset-0" style={{ opacity, scale, y }}>
      {/* Background image */}
      <div className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/control-room-bg.png')" }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60" />

      {/* SVG overlay */}
      <svg viewBox="0 0 800 500" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        {/* Desk surface */}
        <rect x={80} y={340} width={640} height={8} rx={2} fill="#111" stroke="#222" strokeWidth={1} />

        {/* Monitors */}
        <DashboardMonitor x={100} y={220} w={130} h={100} />
        <DashboardMonitor x={250} y={200} w={140} h={120} />
        <DashboardMonitor x={420} y={200} w={140} h={120} />
        <DashboardMonitor x={580} y={220} w={120} h={100} />

        {/* Gauges on side panel */}
        <GaugeWidget x={80} y={280} value={0.78} />
        <GaugeWidget x={740} y={280} value={0.92} />
        <GaugeWidget x={740} y={230} value={0.65} />

        {/* Engineers */}
        <EngineerSilhouette x={280} y={370} />
        <EngineerSilhouette x={520} y={370} flip />

        {/* Ambient glow from screens */}
        <ellipse cx={400} cy={300} rx={300} ry={120} fill="#3B82F6" opacity={0.03} />

        {/* Server rack indicators in background */}
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i}>
            <rect x={720 + (i % 2) * 30} y={100 + Math.floor(i / 2) * 25} width={20} height={18}
              rx={2} fill="#0a0a15" stroke="#1a1a2e" strokeWidth={0.5} />
            <circle cx={735 + (i % 2) * 30} cy={109 + Math.floor(i / 2) * 25} r={1.5}
              fill={i % 3 === 0 ? "#10B981" : "#3B82F6"} className="animate-blink-led"
              style={{ animationDelay: `${i * 0.3}s` }} />
          </g>
        ))}

        {/* Overhead cable tray */}
        <rect x={60} y={150} width={680} height={4} fill="#111" opacity={0.6} />
        {[150, 300, 500, 650].map((cx, i) => (
          <line key={i} x1={cx} y1={154} x2={cx} y2={200} stroke="#222" strokeWidth={1} opacity={0.4} />
        ))}
      </svg>
    </motion.div>
  );
}
