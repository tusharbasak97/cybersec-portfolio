"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import { homelabData, homelabConnections } from "@/lib/constants";

const typeColors: Record<string, string> = {
  router: "oklch(75% 0.16 75)",      // Warning
  firewall: "oklch(60% 0.20 25)",    // Red
  switch: "oklch(75% 0.15 235)",     // Cyan
  server: "oklch(50% 0.20 260)",     // Blue
  vm: "oklch(65% 0.20 290)",         // Purple
  monitoring: "oklch(85% 0.18 155)", // Accent Green
  cloud: "oklch(72% 0.17 145)",      // Green
};

export default function HomeLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; node: typeof homelabData[0] } | null>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const hoveredNodeRef = useRef<string | null>(null);

  useEffect(() => {
    hoveredNodeRef.current = hoveredNode;
  }, [hoveredNode]);

  const draw = useCallback(function drawFrame() {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    timeRef.current += 0.02;
    const t = timeRef.current;

    const getPos = (node: typeof homelabData[0]) => ({
      x: (node.x / 100) * w,
      y: (node.y / 100) * h,
    });

    // Draw connections
    for (const [fromId, toId] of homelabConnections) {
      const from = homelabData.find((n) => n.id === fromId);
      const to = homelabData.find((n) => n.id === toId);
      if (!from || !to) continue;

      const p1 = getPos(from);
      const p2 = getPos(to);

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = "rgba(0, 212, 255, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Animated packet
      const packetProgress = ((t * 0.3 + homelabConnections.indexOf([fromId, toId]) * 0.2) % 1);
      const px = p1.x + (p2.x - p1.x) * ((Math.sin(t + fromId.length) + 1) / 2);
      const py = p1.y + (p2.y - p1.y) * ((Math.sin(t + fromId.length) + 1) / 2);

      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 255, 157, ${0.3 + Math.sin(t * 2 + packetProgress) * 0.2})`;
      ctx.fill();
    }

    // Draw nodes
    for (const node of homelabData) {
      const pos = getPos(node);
      const color = typeColors[node.type] || "#FFFFFF";
      const isHovered = hoveredNodeRef.current === node.id;
      const radius = isHovered ? 18 : 14;

      // Glow
      const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, radius * 2.5);
      gradient.addColorStop(0, `color-mix(in srgb, ${color} ${isHovered ? "20%" : "8%"}, transparent)`);
      gradient.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Node circle
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `color-mix(in srgb, ${color} 12%, transparent)`;
      ctx.fill();
      ctx.strokeStyle = `color-mix(in srgb, ${color} ${isHovered ? "80%" : "40%"}, transparent)`;
      ctx.lineWidth = isHovered ? 2 : 1.5;
      ctx.stroke();

      // Inner dot
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // Label
      ctx.font = `${isHovered ? "bold " : ""}10px 'JetBrains Mono', monospace`;
      ctx.fillStyle = isHovered ? "#FFFFFF" : "#9CA3AF";
      ctx.textAlign = "center";
      ctx.fillText(node.label, pos.x, pos.y + radius + 14);
    }

    animRef.current = requestAnimationFrame(drawFrame);
  }, []);

  useEffect(() => {
    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [draw]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const w = rect.width;
    const h = rect.height;

    let found: typeof homelabData[0] | null = null;
    for (const node of homelabData) {
      const nx = (node.x / 100) * w;
      const ny = (node.y / 100) * h;
      const dist = Math.sqrt((mx - nx) ** 2 + (my - ny) ** 2);
      if (dist < 25) {
        found = node;
        break;
      }
    }

    if (found) {
      setHoveredNode(found.id);
      setTooltip({ x: e.clientX - rect.left, y: e.clientY - rect.top - 40, node: found });
    } else {
      setHoveredNode(null);
      setTooltip(null);
    }
  };

  return (
    <section id="homelab" className="relative bg-[#0B1120] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="Infrastructure"
          title="Home Lab"
          subtitle="Enterprise-grade home lab with full network segmentation, monitoring, and security stack."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { setHoveredNode(null); setTooltip(null); }}
            className="relative h-[500px] w-full rounded-xl border border-white/[0.08] bg-[#05070D]/80 sm:h-[600px]"
          >
            <canvas ref={canvasRef} className="absolute inset-0" />

            {/* Tooltip */}
            {tooltip && (
              <div
                className="pointer-events-none absolute z-20 rounded-lg border border-white/10 bg-[#111827]/95 px-4 py-3 backdrop-blur-sm"
                style={{
                  left: tooltip.x,
                  top: tooltip.y,
                  transform: "translate(-50%, -100%)",
                }}
              >
                <p className="text-xs font-bold text-white">{tooltip.node.label}</p>
                <p className="mt-0.5 text-[10px] text-[#9CA3AF]">{tooltip.node.description}</p>
                {tooltip.node.specs && (
                  <p className="mt-0.5 font-mono text-[10px] text-[#00FF9D]">{tooltip.node.specs}</p>
                )}
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            {Object.entries(typeColors).map(([type, color]) => (
              <div key={type} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-xs capitalize text-[#9CA3AF]">{type}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
