"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import { networkVisNodes, networkVisConnections } from "@/lib/constants";

const typeColors: Record<string, string> = {
  endpoint: "oklch(70% 0.01 270)",   // #9CA3AF
  server: "oklch(50% 0.20 260)",     // #2563EB
  firewall: "oklch(60% 0.20 25)",    // #EF4444
  router: "oklch(75% 0.16 75)",      // #F59E0B
  cloud: "oklch(72% 0.17 145)",      // #22C55E
  attacker: "oklch(60% 0.20 25)",    // #EF4444
  soc: "oklch(85% 0.18 155)",        // #00FF9D
};

const typeLabels: Record<string, string> = {
  endpoint: "Endpoint",
  server: "Server",
  firewall: "Firewall",
  router: "Router/Switch",
  cloud: "Cloud",
  attacker: "Threat Actor",
  soc: "SOC/SIEM",
};

export default function NetworkVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const hoveredRef = useRef<string | null>(null);
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    label: string;
    type: string;
  } | null>(null);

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

    timeRef.current += 0.015;
    const t = timeRef.current;

    const getPos = (node: (typeof networkVisNodes)[0]) => ({
      x: (node.x / 100) * w,
      y: (node.y / 100) * h,
    });

    // Draw connections with animated packets
    for (let ci = 0; ci < networkVisConnections.length; ci++) {
      const [fromId, toId] = networkVisConnections[ci];
      const from = networkVisNodes.find((n) => n.id === fromId);
      const to = networkVisNodes.find((n) => n.id === toId);
      if (!from || !to) continue;

      const p1 = getPos(from);
      const p2 = getPos(to);

      // Connection line
      const isAttackerLine = fromId === "attacker" || toId === "attacker";
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = isAttackerLine
        ? `color-mix(in srgb, oklch(60% 0.20 25) ${(0.15 + Math.sin(t * 3) * 0.05) * 100}%, transparent)`
        : `color-mix(in srgb, oklch(75% 0.15 235) 10%, transparent)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Animated packet
      const speed = isAttackerLine ? 0.8 : 0.4;
      const progress = ((t * speed + ci * 0.3) % 1);
      const px = p1.x + (p2.x - p1.x) * progress;
      const py = p1.y + (p2.y - p1.y) * progress;

      ctx.beginPath();
      ctx.arc(px, py, isAttackerLine ? 3 : 2, 0, Math.PI * 2);
      ctx.fillStyle = isAttackerLine
        ? `color-mix(in srgb, oklch(60% 0.20 25) ${(0.5 + Math.sin(t * 4) * 0.3) * 100}%, transparent)`
        : `color-mix(in srgb, oklch(85% 0.18 155) ${(0.3 + Math.sin(t * 2 + ci) * 0.2) * 100}%, transparent)`;
      ctx.fill();
    }

    // Draw nodes
    for (const node of networkVisNodes) {
      const pos = getPos(node);
      const color = typeColors[node.type] || "#FFFFFF";
      const isHovered = hoveredRef.current === node.id;
      const isAttacker = node.type === "attacker";
      const radius = isHovered ? 18 : isAttacker ? 16 : 14;

      // Pulse for attacker
      if (isAttacker) {
        const pulseRadius = radius + 6 + Math.sin(t * 3) * 4;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, pulseRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `color-mix(in srgb, oklch(60% 0.20 25) ${(0.2 + Math.sin(t * 3) * 0.1) * 100}%, transparent)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Glow
      const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, radius * 2.5);
      gradient.addColorStop(0, `color-mix(in srgb, ${color} ${isHovered ? "15%" : "8%"}, transparent)`);
      gradient.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Node circle
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `color-mix(in srgb, ${color} 9%, transparent)`;
      ctx.fill();
      ctx.strokeStyle = `color-mix(in srgb, ${color} ${isHovered ? "80%" : "35%"}, transparent)`;
      ctx.lineWidth = isHovered ? 2 : 1.5;
      ctx.stroke();

      // Inner dot
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // Label
      ctx.font = `${isHovered ? "bold " : ""}10px 'JetBrains Mono', monospace`;
      ctx.fillStyle = isHovered ? "oklch(100% 0 0)" : "oklch(70% 0.01 270)";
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

    let found: (typeof networkVisNodes)[0] | null = null;
    for (const node of networkVisNodes) {
      const nx = (node.x / 100) * w;
      const ny = (node.y / 100) * h;
      const dist = Math.sqrt((mx - nx) ** 2 + (my - ny) ** 2);
      if (dist < 25) {
        found = node;
        break;
      }
    }

    if (found) {
      hoveredRef.current = found.id;
      setTooltip({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top - 40,
        label: found.label,
        type: found.type,
      });
    } else {
      hoveredRef.current = null;
      setTooltip(null);
    }
  };

  return (
    <section className="relative bg-[#05070D] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="Topology"
          title="Network Visualization"
          subtitle="Interactive enterprise network topology with live traffic simulation and threat modeling."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              hoveredRef.current = null;
              setTooltip(null);
            }}
            className="relative h-[450px] w-full rounded-xl border border-white/[0.08] bg-[#0B1120]/60 sm:h-[550px]"
          >
            <canvas ref={canvasRef} className="absolute inset-0" />

            {/* Tooltip */}
            {tooltip && (
              <div
                className="pointer-events-none absolute z-20 rounded-lg border border-white/10 bg-[#111827]/95 px-4 py-2.5 backdrop-blur-sm"
                style={{
                  left: tooltip.x,
                  top: tooltip.y,
                  transform: "translate(-50%, -100%)",
                }}
              >
                <p className="text-xs font-bold text-white">{tooltip.label}</p>
                <p
                  className="text-[10px] font-medium"
                  style={{ color: typeColors[tooltip.type] }}
                >
                  {typeLabels[tooltip.type]}
                </p>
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
                <span className="text-xs capitalize text-[#9CA3AF]">
                  {typeLabels[type] || type}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
