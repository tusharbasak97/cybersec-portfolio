"use client";

import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import { certTimelineData } from "@/lib/constants";
import { FiCheckCircle, FiClock, FiCalendar } from "react-icons/fi";
import GlowCard from "../ui/GlowCard";

export default function CertTimeline() {
  const statusIcon = {
    Completed: <FiCheckCircle className="h-4 w-4 text-[var(--success)]" />,
    "In Progress": <FiClock className="h-4 w-4 text-[var(--warning)]" />,
    Planned: <FiCalendar className="h-4 w-4 text-[var(--text-secondary)]" />,
  };

  const statusGlow = {
    Completed: "var(--success)",
    "In Progress": "var(--warning)",
    Planned: "var(--text-secondary)",
  };

  // Group by year
  const years = Array.from(new Set(certTimelineData.map((c) => c.year)));

  return (
    <section className="relative bg-[var(--bg-secondary)] py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          badge="Roadmap"
          title="Certification Journey"
          subtitle="A progressive roadmap of industry credentials — completed, in progress, and planned."
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-[var(--success)]/50 via-[var(--warning)]/30 to-[var(--text-secondary)]/20 md:block" />

          <div className="space-y-10">
            {years.map((year, yi) => {
              const certs = certTimelineData.filter((c) => c.year === year);
              return (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: yi * 0.1 }}
                >
                  {/* Year marker */}
                  <div className="mb-4 flex items-center gap-4 md:pl-16">
                    <div className="absolute left-3.5 hidden h-6 w-6 items-center justify-center rounded-full border border-[var(--accent-green)]/30 bg-[var(--bg-secondary)] md:flex">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent-green)]" />
                    </div>
                    <span className="rounded-md bg-[var(--accent-green)]/10 px-3 py-1 font-mono text-sm font-bold text-[var(--accent-green)]">
                      {year}
                    </span>
                  </div>

                  {/* Certs for this year */}
                  <div className="grid gap-3 md:pl-16 sm:grid-cols-2 lg:grid-cols-3">
                    {certs.map((cert, ci) => (
                      <motion.div
                        key={cert.name}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: yi * 0.1 + ci * 0.05 }}
                      >
                        <GlowCard className="group relative" glowColor={`color-mix(in srgb, ${cert.color} 15%, transparent)`}>
                          {/* Top glow accent */}
                        <div
                          className="absolute left-0 top-0 h-0.5 w-full"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`,
                            opacity: 0.4,
                          }}
                        />

                        <div className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className="flex h-8 w-8 items-center justify-center rounded-lg"
                              style={{ backgroundColor: `color-mix(in srgb, ${statusGlow[cert.status]} 15%, transparent)` }}
                            >
                              {statusIcon[cert.status]}
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-white">
                                {cert.name}
                              </h4>
                              <span
                                className="text-[10px] font-medium uppercase tracking-wider"
                                style={{ color: statusGlow[cert.status] }}
                              >
                                {cert.status}
                              </span>
                            </div>
                          </div>
                        </div>
                        </GlowCard>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Progress summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6"
          >
            {[
              { label: "Completed", count: certTimelineData.filter((c) => c.status === "Completed").length, color: "#22C55E" },
              { label: "In Progress", count: certTimelineData.filter((c) => c.status === "In Progress").length, color: "#F59E0B" },
              { label: "Planned", count: certTimelineData.filter((c) => c.status === "Planned").length, color: "#9CA3AF" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: stat.color }}
                />
                <span className="text-xs text-[#9CA3AF]">
                  {stat.label}:{" "}
                  <span className="font-mono font-bold" style={{ color: stat.color }}>
                    {stat.count}
                  </span>
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
