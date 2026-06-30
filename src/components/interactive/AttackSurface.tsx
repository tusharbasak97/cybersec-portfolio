"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import { attackSurfaceLayers } from "@/lib/constants";

export default function AttackSurface() {
  const [hoveredLayer, setHoveredLayer] = useState<string | null>(null);

  const size = 420;
  const center = size / 2;

  return (
    <section className="relative bg-[var(--bg-secondary)] py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          badge="Defense in Depth"
          title="Attack Surface Visualization"
          subtitle="Concentric security layers forming a defense-in-depth architecture — from perimeter to core."
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-8 lg:flex-row lg:justify-center lg:gap-16"
        >
          {/* SVG rings */}
          <div className="relative flex-shrink-0">
            <svg
              width={size}
              height={size}
              viewBox={`0 0 ${size} ${size}`}
              className="max-w-full"
            >
              {/* Rings — outer to inner */}
              {attackSurfaceLayers.map((layer, i) => {
                const r = layer.radius * (size / 2 - 10);
                const isHovered = hoveredLayer === layer.name;
                const circumference = 2 * Math.PI * r;

                return (
                  <g key={layer.name}>
                    {/* Background ring */}
                    <circle
                      cx={center}
                      cy={center}
                      r={r}
                      fill="none"
                      stroke={`color-mix(in srgb, ${layer.color} 3%, transparent)`}
                      strokeWidth={isHovered ? 22 : 18}
                    />
                    {/* Animated ring */}
                    <motion.circle
                      cx={center}
                      cy={center}
                      r={r}
                      fill="none"
                      stroke={layer.color}
                      strokeWidth={isHovered ? 22 : 18}
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: circumference * 0.15 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: i * 0.12, ease: "easeOut" }}
                      opacity={isHovered ? 0.5 : 0.15}
                      className="cursor-pointer transition-opacity duration-300"
                      onMouseEnter={() => setHoveredLayer(layer.name)}
                      onMouseLeave={() => setHoveredLayer(null)}
                      style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}
                    />
                    {/* Glow */}
                    {isHovered && (
                      <circle
                        cx={center}
                        cy={center}
                        r={r}
                        fill="none"
                        stroke={layer.color}
                        strokeWidth={2}
                        opacity={0.3}
                        style={{ filter: "blur(4px)" }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Center shield */}
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
              >
                <circle cx={center} cy={center} r={28} fill="color-mix(in srgb, var(--accent-green) 8%, transparent)" stroke="color-mix(in srgb, var(--accent-green) 25%, transparent)" strokeWidth={1.5} />
                <text
                  x={center}
                  y={center + 1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="var(--accent-green)"
                  fontSize="20"
                >
                  🛡️
                </text>
              </motion.g>
            </svg>
          </div>

          {/* Layer legend */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 w-full lg:w-auto">
            {attackSurfaceLayers
              .slice()
              .reverse()
              .map((layer, i) => {
                const isHovered = hoveredLayer === layer.name;
                return (
                  <motion.div
                    key={layer.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition-all duration-200 cursor-pointer ${
                      isHovered
                        ? "border-white/20 bg-white/[0.04]"
                        : "border-white/[0.06] bg-white/[0.02]"
                    }`}
                    onMouseEnter={() => setHoveredLayer(layer.name)}
                    onMouseLeave={() => setHoveredLayer(null)}
                  >
                    <span
                      className="h-3 w-3 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: layer.color,
                        boxShadow: isHovered ? `0 0 8px color-mix(in srgb, ${layer.color} 38%, transparent)` : "none",
                      }}
                    />
                    <span
                      className={`text-sm font-medium transition-colors ${
                        isHovered ? "text-white" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {layer.name}
                    </span>
                    <span className="ml-auto font-mono text-[10px] text-[var(--text-secondary)]/40">
                      L{attackSurfaceLayers.length - i}
                    </span>
                  </motion.div>
                );
              })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
