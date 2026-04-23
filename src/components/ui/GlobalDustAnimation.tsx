"use client";

import { useEffect, useRef } from "react";

/**
 * Global dust + data-node animation that runs behind ALL pages.
 * Rendered once in the root layout at very low opacity.
 */
export default function GlobalDustAnimation() {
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

    const symbols = ["{ }", "< >", "/>", "0 1", "λ", "∑", "∫", "π", "IoT", "AI"];

    // Nodes
    const numNodes = Math.floor((width * height) / 60000);
    const nodes: { x: number; y: number; vx: number; vy: number; symbol: string; phase: number }[] = [];
    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Dust particles
    const numParticles = Math.floor((width * height) / 2000);
    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 1.2 + 0.3,
      });
    }

    let animId: number;
    let lastTime = performance.now();

    const draw = (time: number) => {
      const dt = Math.min((time - lastTime) / 16, 2);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      // Update + draw nodes
      for (let i = 0; i < numNodes; i++) {
        const node = nodes[i];
        node.x += node.vx * dt;
        node.y += node.vy * dt;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      // Connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < numNodes; i++) {
        for (let j = i + 1; j < numNodes; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 300) {
            const vibration = Math.sin(time * 0.004 + nodes[i].phase) * 0.5 + 0.5;
            const alpha = (1 - dist / 300) * 0.12 * vibration;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(110, 36, 255, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      ctx.fillStyle = "rgba(180, 180, 255, 0.35)";
      for (const p of particles) {
        p.vx += (Math.random() - 0.5) * 0.015;
        p.vy += (Math.random() - 0.5) * 0.015;
        p.vx *= 0.99;
        p.vy *= 0.99;

        const dxM = p.x - mouse.x;
        const dyM = p.y - mouse.y;
        const distM = Math.sqrt(dxM * dxM + dyM * dyM);
        if (distM < 120) {
          const force = (120 - distM) / 120;
          const angle = Math.atan2(dyM, dxM);
          p.vx += Math.cos(angle) * force * 1.2;
          p.vy += Math.sin(angle) * force * 1.2;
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

      // Draw node symbols
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "11px monospace";
      for (const node of nodes) {
        const glowAlpha = Math.sin(time * 0.003 + node.phase) * 0.2 + 0.2;
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 30);
        gradient.addColorStop(0, `rgba(59, 130, 246, ${glowAlpha * 0.5})`);
        gradient.addColorStop(1, "rgba(59, 130, 246, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 30, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${0.25 + glowAlpha})`;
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

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0, opacity: 0.35 }}
    />
  );
}
