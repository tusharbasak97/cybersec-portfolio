"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import GlowCard from "../ui/GlowCard";
import Badge from "../ui/Badge";
import { blogData } from "@/lib/constants";
import { FiClock, FiArrowRight } from "react-icons/fi";

const categories = ["All", ...Array.from(new Set(blogData.map((p) => p.category)))];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? blogData
      : blogData.filter((p) => p.category === activeCategory);

  return (
    <section id="blog" className="relative bg-[#05070D] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="Intel"
          title="Security Blog"
          subtitle="Technical articles on cybersecurity, threat detection, and infrastructure hardening."
        />

        {/* Category filter */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#00FF9D]/10 text-[#00FF9D] border border-[#00FF9D]/20"
                  : "text-[#9CA3AF] hover:text-white border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <a
                href={post.url || "https://medium.com/@tusharbasak97/"}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full focus:outline-none"
              >
                <GlowCard className="group flex h-full flex-col p-6">
                  {/* Category & date */}
                  <div className="mb-3 flex items-center justify-between">
                    <Badge variant="info">{post.category}</Badge>
                    <span className="font-mono text-[10px] text-[#9CA3AF]/50">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <h3 className="mb-2 text-base font-bold text-white transition-colors group-hover:text-[#00FF9D]">
                    {post.title}
                  </h3>

                  <p className="mb-4 flex-1 text-sm text-[#9CA3AF] leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <div className="flex items-center gap-1.5 text-xs text-[#9CA3AF]/60">
                      <FiClock className="h-3 w-3" />
                      {post.readTime}
                    </div>
                    <span className="flex items-center gap-1 text-xs font-medium text-[#00FF9D] opacity-75 transition-opacity group-hover:opacity-100">
                      Read More
                      <FiArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </GlowCard>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
