"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <motion.div
      className={`mb-16 flex flex-col gap-4 ${alignClass}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#00FF9D]/20 bg-[#00FF9D]/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#00FF9D]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00FF9D] animate-pulse" />
          {badge}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-base text-[#9CA3AF] sm:text-lg">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-2 h-px ${
          align === "center" ? "w-24" : "w-16"
        } bg-gradient-to-r from-transparent via-[#00FF9D]/50 to-transparent`}
      />
    </motion.div>
  );
}
