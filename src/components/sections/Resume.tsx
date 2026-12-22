"use client";

import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import MagneticButton from "../ui/MagneticButton";
import { FiDownload, FiFileText } from "react-icons/fi";

export default function Resume() {
  return (
    <section id="resume" className="relative bg-[#0B1120] py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <SectionHeader
          badge="Document"
          title="Resume"
          subtitle="Download my professional resume for a comprehensive overview of my experience and qualifications."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-md"
        >
          {/* Resume preview card */}
          <div className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#111827]/80 p-8 backdrop-blur-sm">
            {/* Paper icon */}
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/[0.06] bg-gradient-to-br from-[#00FF9D]/10 to-[#00D4FF]/10">
              <FiFileText className="h-10 w-10 text-[#00FF9D]" />
            </div>

            <h3 className="mb-2 text-lg font-bold text-white">
              Tushar Basak — Resume
            </h3>
            <p className="mb-6 text-sm text-[#9CA3AF]">
              Cybersecurity Analyst · IT Support Engineer · Full-Stack Builder
            </p>

            <div className="mb-6 grid grid-cols-3 gap-3 text-center">
              {[
                { label: "Experience", value: "3+ yrs" },
                { label: "Certified", value: "1 Active" },
                { label: "Projects", value: "22+" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3"
                >
                  <p className="font-mono text-sm font-bold text-[#00FF9D]">
                    {item.value}
                  </p>
                  <p className="text-[10px] text-[#9CA3AF]">{item.label}</p>
                </div>
              ))}
            </div>

            <MagneticButton
              href="/resume.pdf"
              className="w-full gap-2 bg-[#00FF9D] px-6 py-3 text-sm font-semibold text-[#05070D] hover:bg-[#00FF9D]/90"
            >
              <FiDownload className="h-4 w-4" />
              Download Resume (PDF)
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
