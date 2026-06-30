"use client";

import { motion } from "framer-motion";
import ParticleNetwork from "./ParticleNetwork";
import TypeWriter from "./TypeWriter";
import AnimatedCounter from "./AnimatedCounter";
import GradientText from "../ui/GradientText";
import MagneticButton from "../ui/MagneticButton";
import { heroData } from "@/lib/constants";
import {
  FiDownload,
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05070D]"
    >
      {/* Background layers */}
      <ParticleNetwork />

      {/* Gradient orbs */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#00FF9D]/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#2563EB]/8 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#8B5CF6]/5 blur-[100px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#00FF9D]/20 bg-[#00FF9D]/5 px-4 py-2 text-sm text-[#00FF9D] backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00FF9D] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00FF9D]" />
          </span>
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p className="mb-3 text-lg text-[#9CA3AF] font-mono">
            {heroData.greeting}
          </p>
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            <GradientText animate>{heroData.name}</GradientText>
          </h1>
        </motion.div>

        {/* Typing titles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-6 h-10"
        >
          <span className="font-mono text-xl text-[#00D4FF] sm:text-2xl">
            <span className="text-[#9CA3AF]">~/</span>{" "}
            <TypeWriter words={heroData.titles} />
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg"
        >
          {heroData.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mb-16 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href={heroData.resumeUrl}
            className="group gap-2 bg-[#00FF9D] px-6 py-3 text-sm font-semibold text-[#05070D] hover:bg-[#00FF9D]/90"
          >
            <FiDownload className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            Download Resume
          </MagneticButton>

          <MagneticButton
            href="#projects"
            className="group gap-2 border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:border-white/20 hover:bg-white/10"
          >
            View Projects
            <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </MagneticButton>

          <div className="flex items-center gap-2">
            <MagneticButton
              href={heroData.socialLinks.github}
              target="_blank"
              className="border border-white/10 bg-white/5 p-3 text-white hover:border-[#00FF9D]/30 hover:text-[#00FF9D]"
            >
              <FiGithub className="h-5 w-5" />
            </MagneticButton>
            <MagneticButton
              href={heroData.socialLinks.linkedin}
              target="_blank"
              className="border border-white/10 bg-white/5 p-3 text-white hover:border-[#00D4FF]/30 hover:text-[#00D4FF]"
            >
              <FiLinkedin className="h-5 w-5" />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="border border-white/10 bg-white/5 p-3 text-white hover:border-[#8B5CF6]/30 hover:text-[#8B5CF6]"
            >
              <FiMail className="h-5 w-5" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="grid grid-cols-3 gap-6 border-t border-white/5 pt-10 sm:grid-cols-6"
        >
          {heroData.stats.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <motion.div
            className="h-2 w-1 rounded-full bg-[#00FF9D]"
            animate={{ opacity: [1, 0], y: [0, 12] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
