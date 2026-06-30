"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import GlowCard from "../ui/GlowCard";
import { FiShield, FiCpu, FiActivity, FiWifi, FiAlertTriangle, FiLock } from "react-icons/fi";

interface DashboardWidget {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  trend?: string;
}

function useAnimatedValue(target: number, duration = 2000) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start: number;
    let frame: number;

    const animate = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

function GaugeRing({ value, max, color, size = 80 }: { value: number; max: number; color: string; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (value / max) * circumference;

  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth={4}
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: circumference - progress }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeOut" }}
      />
    </svg>
  );
}

export default function SecurityDashboard() {
  const [time, setTime] = useState<Date | null>(null);
  const blockedAttacks = useAnimatedValue(14832);
  const packetsPerSec = useAnimatedValue(42069);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTime(new Date());
    }, 0);
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const widgets: DashboardWidget[] = [
    { label: "Threat Level", value: "LOW", icon: <FiShield className="h-5 w-5" />, color: "var(--success)", trend: "↓ 12%" },
    { label: "Blocked Attacks", value: blockedAttacks.toLocaleString(), icon: <FiAlertTriangle className="h-5 w-5" />, color: "var(--danger)", trend: "↑ 24h" },
    { label: "Firewall Status", value: "ACTIVE", icon: <FiLock className="h-5 w-5" />, color: "var(--accent-green)", trend: "100% uptime" },
    { label: "Network Traffic", value: `${packetsPerSec.toLocaleString()} pkt/s`, icon: <FiWifi className="h-5 w-5" />, color: "var(--accent-cyan)", trend: "~normal" },
  ];

  return (
    <section className="relative bg-[var(--bg-secondary)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="SOC Dashboard"
          title="Security Operations"
          subtitle="Real-time security monitoring and threat intelligence overview."
        />

        {/* System status bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-[var(--bg-card)]/50 px-6 py-3"
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
            </span>
            <span className="font-mono text-xs text-[var(--success)]">ALL SYSTEMS OPERATIONAL</span>
          </div>
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            {time ? time.toLocaleTimeString("en-US", { hour12: false }) : "--:--:--"} UTC
          </span>
        </motion.div>

        {/* Widget grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {widgets.map((widget, i) => (
            <motion.div
              key={widget.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlowCard glowColor={`color-mix(in srgb, ${widget.color} 8%, transparent)`} className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">
                    {widget.label}
                  </span>
                  <span style={{ color: widget.color }}>{widget.icon}</span>
                </div>
                <p className="text-2xl font-bold font-mono" style={{ color: widget.color }}>
                  {widget.value}
                </p>
                {widget.trend && (
                  <p className="mt-1 text-[10px] text-[var(--text-secondary)]">{widget.trend}</p>
                )}
              </GlowCard>
            </motion.div>
          ))}
        </div>

        {/* Gauges */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "CPU Usage", value: 23, max: 100, color: "var(--accent-green)", icon: <FiCpu /> },
            { label: "Memory", value: 47, max: 100, color: "var(--accent-cyan)", icon: <FiActivity /> },
            { label: "Network Load", value: 31, max: 100, color: "var(--accent-purple)", icon: <FiWifi /> },
          ].map((gauge, i) => (
            <motion.div
              key={gauge.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.4 }}
            >
              <GlowCard className="flex items-center gap-5 p-5">
                <div className="relative flex items-center justify-center">
                  <GaugeRing value={gauge.value} max={gauge.max} color={gauge.color} />
                  <span
                    className="absolute font-mono text-sm font-bold"
                    style={{ color: gauge.color }}
                  >
                    {gauge.value}%
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{gauge.label}</p>
                  <p className="text-xs text-[#9CA3AF]">Normal range</p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
