"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import GlowCard from "../ui/GlowCard";
import { certificationsData } from "@/lib/constants";
import { FiAward, FiCheckCircle, FiClock, FiCalendar } from "react-icons/fi";

export default function Certifications() {
  const [flipped, setFlipped] = useState<string | null>(null);

  const statusIcon = {
    Completed: <FiCheckCircle className="h-3.5 w-3.5 text-[var(--success)]" />,
    "In Progress": <FiClock className="h-3.5 w-3.5 text-[var(--warning)]" />,
    Planned: <FiCalendar className="h-3.5 w-3.5 text-[var(--text-secondary)]" />,
  };

  const statusStyle = {
    Completed: "border-[var(--success)]/20 bg-[var(--success)]/5 text-[var(--success)]",
    "In Progress": "border-[var(--warning)]/20 bg-[var(--warning)]/5 text-[var(--warning)]",
    Planned: "border-white/10 bg-white/5 text-[var(--text-secondary)]",
  };

  return (
    <section id="certifications" className="relative bg-[var(--bg-primary)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="Credentials"
          title="Certifications"
          subtitle="Industry-recognized credentials validating expertise across security, networking, and cloud domains."
        />

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {certificationsData.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="perspective-1000 cursor-pointer focus:outline-none"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped(flipped === cert.name ? null : cert.name);
                }
              }}
              onClick={() =>
                setFlipped(flipped === cert.name ? null : cert.name)
              }
            >
              <motion.div
                className="relative h-44 w-full"
                animate={{ rotateY: flipped === cert.name ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 25 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front */}
                <GlowCard
                  className="absolute inset-0 flex flex-col justify-between p-5"
                  style={{ backfaceVisibility: "hidden" }}
                  glowColor={`color-mix(in srgb, ${cert.color} 15%, transparent)`}
                >
                  <div>
                    <div
                      className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{ backgroundColor: `color-mix(in srgb, ${cert.color} 15%, transparent)` }}
                    >
                      <FiAward className="h-5 w-5" style={{ color: cert.color }} />
                    </div>
                    <h3 className="text-sm font-bold text-white">{cert.name}</h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px] font-medium ${
                        statusStyle[cert.status]
                      }`}
                    >
                      {statusIcon[cert.status]}
                      {cert.status}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]/50">
                      {cert.date}
                    </span>
                  </div>
                </GlowCard>

                {/* Back */}
                <GlowCard
                  className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  glowColor={`color-mix(in srgb, ${cert.color} 15%, transparent)`}
                >
                  <FiAward
                    className="mb-3 h-8 w-8"
                    style={{ color: cert.color }}
                  />
                  <h3 className="text-sm font-bold text-white">{cert.name}</h3>
                  <p className="mt-1 text-xs text-[#9CA3AF]">
                    Issued by {cert.issuer}
                  </p>
                  <p className="mt-1 font-mono text-xs" style={{ color: cert.color }}>
                    {cert.date}
                  </p>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 text-xs text-[#00D4FF] underline"
                    >
                      Verify Credential
                    </a>
                  )}
                </GlowCard>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
