"use client";

import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import GlowCard from "../ui/GlowCard";
import { achievementsData } from "@/lib/constants";

export default function Achievements() {
  return (
    <section id="achievements" className="relative bg-[#05070D] py-24 sm:py-32">
      {/* Background accent */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(0,255,157,0.03) 50px, rgba(0,255,157,0.03) 51px)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="Hall of Fame"
          title="Achievements"
          subtitle="Milestones and recognitions earned through dedication to cybersecurity excellence."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievementsData.map((achievement, i) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <GlowCard
                glowColor={`color-mix(in srgb, ${achievement.color} 8%, transparent)`}
                className="group flex h-full flex-col p-6"
              >
                {/* Icon */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-2xl">{achievement.icon}</span>
                  <span
                    className="rounded-md px-2.5 py-1 font-mono text-xs font-bold"
                    style={{
                      color: achievement.color,
                      backgroundColor: `color-mix(in srgb, ${achievement.color} 10%, transparent)`,
                    }}
                  >
                    {achievement.metric}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mb-2 text-sm font-bold text-white transition-colors group-hover:text-[var(--accent-green)]">
                  {achievement.title}
                </h3>
                <p className="flex-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                  {achievement.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-4 h-0.5 w-full overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: achievement.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.06, ease: "easeOut" }}
                  />
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
