"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import GlowCard from "../ui/GlowCard";
import Badge from "../ui/Badge";
import { projectsData } from "@/lib/constants";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const allTags = ["All", ...Array.from(new Set(projectsData.flatMap((p) => p.tags)))];

const difficultyColors: Record<string, string> = {
  Beginner: "success",
  Intermediate: "warning",
  Advanced: "info",
  Expert: "purple",
};

const impactColors: Record<string, string> = {
  Low: "default",
  Medium: "warning",
  High: "danger",
  Critical: "danger",
};

export default function Projects() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered =
    activeTag === "All"
      ? projectsData
      : projectsData.filter((p) => p.tags.includes(activeTag));

  return (
    <section id="projects" className="relative bg-[#0B1120] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="Operations"
          title="Featured Projects"
          subtitle="Real-world security projects spanning SIEM, automation, threat detection, and infrastructure."
        />

        {/* Filter tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                activeTag === tag
                  ? "bg-[#00FF9D]/10 text-[#00FF9D] border border-[#00FF9D]/20"
                  : "text-[#9CA3AF] hover:text-white border border-transparent"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTag}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <GlowCard className="group flex h-full flex-col p-6">
                  {/* Header */}
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex gap-2">
                      <Badge variant={difficultyColors[project.difficulty] as "success" | "warning" | "info" | "purple"}>
                        {project.difficulty}
                      </Badge>
                      <Badge variant={impactColors[project.securityImpact] as "default" | "warning" | "danger"}>
                        {project.securityImpact} Impact
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#9CA3AF] transition-colors hover:text-[#00FF9D]"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <FiGithub className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#9CA3AF] transition-colors hover:text-[#00D4FF]"
                          aria-label={`${project.title} live demo`}
                        >
                          <FiExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mb-2 text-lg font-bold text-white group-hover:text-[#00FF9D] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mb-4 flex-1 text-sm text-[#9CA3AF] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#9CA3AF]"
                      >
                        {tech}
                      </span>
                    ))}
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
