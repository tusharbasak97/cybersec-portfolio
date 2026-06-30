"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import GlowCard from "../ui/GlowCard";
import { skillsData } from "@/lib/constants";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillsData[0].category);

  const activeSkills = skillsData.find(
    (c) => c.category === activeCategory
  )?.skills ?? [];

  return (
    <section id="skills" className="relative bg-[#0B1120] py-24 sm:py-32">
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.015]" style={{ backgroundImage: "radial-gradient(circle, #00FF9D 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="Arsenal"
          title="Technical Skills"
          subtitle="A comprehensive toolkit for defending, monitoring, and securing digital infrastructure."
        />

        {/* Category tabs */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
          {skillsData.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              className={`relative rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                activeCategory === cat.category
                  ? "text-[#00FF9D]"
                  : "text-[#9CA3AF] hover:text-white"
              }`}
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>{cat.icon}</span>
                {cat.category}
              </span>
              {activeCategory === cat.category && (
                <motion.div
                  layoutId="skillTab"
                  className="absolute inset-0 rounded-lg border border-[#00FF9D]/20 bg-[#00FF9D]/5"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {activeSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <GlowCard className="group p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">
                      {skill.name}
                    </h3>
                    <span className="rounded-md bg-[#00FF9D]/10 px-2 py-0.5 font-mono text-xs text-[#00FF9D]">
                      {skill.proficiency}%
                    </span>
                  </div>

                  {/* Proficiency bar */}
                  <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#00FF9D] to-[#00D4FF]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#9CA3AF]">{skill.level}</span>
                    <span className="text-[#9CA3AF]/60">
                      {skill.projects} projects
                    </span>
                  </div>

                  {/* Tooltip on hover */}
                  <div className="mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-20 group-hover:opacity-100">
                    <p className="border-t border-white/[0.06] pt-3 text-xs text-[#9CA3AF]/80">
                      {skill.description}
                    </p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
