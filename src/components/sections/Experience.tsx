"use client";

import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";
import GlowCard from "../ui/GlowCard";
import Badge from "../ui/Badge";
import { experienceData } from "@/lib/constants";
import { FiBriefcase } from "react-icons/fi";

export default function Experience() {
  return (
    <section id="experience" className="relative bg-[#05070D] py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader
          badge="Career"
          title="Professional Experience"
          subtitle="A track record of defending organizations against evolving cyber threats."
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-[#00FF9D]/40 via-[#00D4FF]/20 to-transparent md:block" />

          <div className="space-y-8">
            {experienceData.map((exp, i) => (
              <ScrollReveal key={exp.company} delay={i * 0.1}>
                <div className="relative md:pl-16">
                  {/* Timeline dot */}
                  <div className="absolute left-3 top-6 hidden h-5 w-5 items-center justify-center md:flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00FF9D]/20 bg-[#0B1120]">
                      <FiBriefcase className="h-4 w-4 text-[#00FF9D]" />
                    </div>
                  </div>

                  <GlowCard className="p-6">
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {exp.title}
                        </h3>
                        <p className="text-sm text-[#00D4FF]">{exp.company}</p>
                      </div>
                      <span className="rounded-md bg-white/5 px-3 py-1 font-mono text-xs text-[#9CA3AF]">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mb-4 text-sm text-[#9CA3AF]">
                      {exp.description}
                    </p>

                    <ul className="mb-4 space-y-2">
                      {exp.achievements.map((a) => (
                        <li
                          key={a}
                          className="flex items-start gap-2 text-sm text-[#9CA3AF]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#00FF9D]" />
                          {a}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="info">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </GlowCard>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
