"use client";

import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";
import GlowCard from "../ui/GlowCard";
import { aboutData } from "@/lib/constants";
import { FiTarget, FiEye } from "react-icons/fi";

export default function About() {
  return (
    <section id="about" className="relative bg-[#05070D] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="About Me"
          title="The Operator Behind the Terminal"
          subtitle="Passionate about defending digital infrastructure through proactive security, continuous monitoring, and knowledge sharing."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Bio */}
          <ScrollReveal direction="left">
            <div className="space-y-4">
              {aboutData.bio.map((paragraph, i) => (
                <p key={i} className="text-[#9CA3AF] leading-relaxed">
                  {paragraph}
                </p>
              ))}

              {/* Mission & Vision */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <GlowCard className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00FF9D]/10">
                      <FiTarget className="h-4 w-4 text-[#00FF9D]" />
                    </div>
                    <h3 className="text-sm font-semibold text-white">Mission</h3>
                  </div>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {aboutData.mission}
                  </p>
                </GlowCard>
                <GlowCard className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00D4FF]/10">
                      <FiEye className="h-4 w-4 text-[#00D4FF]" />
                    </div>
                    <h3 className="text-sm font-semibold text-white">Vision</h3>
                  </div>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {aboutData.vision}
                  </p>
                </GlowCard>
              </div>
            </div>
          </ScrollReveal>

          {/* Timeline */}
          <ScrollReveal direction="right">
            <div className="relative pl-8">
              {/* Vertical line */}
              <div className="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-[#00FF9D]/50 via-[#00D4FF]/30 to-transparent" />

              <div className="space-y-8">
                {aboutData.timeline.map((item, i) => (
                  <div key={item.year} className="relative">
                    {/* Dot */}
                    <div
                      className="absolute -left-5 top-1 flex h-4 w-4 items-center justify-center"
                    >
                      <span className="h-2.5 w-2.5 rounded-full border-2 border-[#00FF9D] bg-[#05070D]" />
                      {i === aboutData.timeline.length - 1 && (
                        <span className="absolute h-4 w-4 animate-ping rounded-full bg-[#00FF9D]/20" />
                      )}
                    </div>

                    <div>
                      <span className="font-mono text-xs text-[#00FF9D]">
                        {item.year}
                      </span>
                      <h3 className="mt-1 text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#9CA3AF]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
