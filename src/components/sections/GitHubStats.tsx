"use client";

import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import GlowCard from "../ui/GlowCard";
import { githubStatsData } from "@/lib/constants";
import { FiGithub, FiStar, FiGitCommit, FiUsers, FiBookOpen, FiGitBranch } from "react-icons/fi";

function ContributionGraph() {
  const { contributionData } = githubStatsData;
  const maxVal = Math.max(...contributionData);
  const cols = 13;
  const rows = 4;

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-[3px]">
        {Array.from({ length: cols }).map((_, col) => (
          <div key={col} className="flex flex-col gap-[3px]">
            {Array.from({ length: rows }).map((_, row) => {
              const idx = col * rows + row;
              const val = contributionData[idx] ?? 0;
              const intensity = maxVal > 0 ? val / maxVal : 0;
              let bg = "bg-white/[0.03]";
              if (intensity > 0 && intensity <= 0.25) bg = "bg-[#00FF9D]/20";
              else if (intensity > 0.25 && intensity <= 0.5) bg = "bg-[#00FF9D]/40";
              else if (intensity > 0.5 && intensity <= 0.75) bg = "bg-[#00FF9D]/60";
              else if (intensity > 0.75) bg = "bg-[#00FF9D]/90";

              return (
                <div
                  key={row}
                  className={`h-3 w-3 rounded-[2px] ${bg} transition-colors duration-200`}
                  title={`${val} contributions`}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GitHubStats() {
  const stats = githubStatsData;

  return (
    <section className="relative bg-[#0B1120] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="Open Source"
          title="GitHub Activity"
          subtitle="Repositories, contributions, and open-source security projects."
        />

        {/* Stats overview */}
        <div className="mb-8 grid gap-4 grid-cols-2 sm:grid-cols-4">
          {[
            { label: "Repositories", value: stats.totalRepos, icon: <FiBookOpen className="h-5 w-5" />, color: "var(--accent-green)" },
            { label: "Stars Earned", value: stats.totalStars, icon: <FiStar className="h-5 w-5" />, color: "var(--warning)" },
            { label: "Total Commits", value: stats.totalCommits.toLocaleString(), icon: <FiGitCommit className="h-5 w-5" />, color: "var(--accent-cyan)" },
            { label: "Followers", value: stats.followers, icon: <FiUsers className="h-5 w-5" />, color: "var(--accent-purple)" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <GlowCard glowColor={`color-mix(in srgb, ${stat.color} 8%, transparent)`} className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">{stat.label}</span>
                  <span style={{ color: stat.color }}>{stat.icon}</span>
                </div>
                <p className="text-2xl font-bold font-mono" style={{ color: stat.color }}>
                  {stat.value}
                </p>
              </GlowCard>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Contribution graph + languages */}
          <div className="space-y-6 lg:col-span-2">
            {/* Contribution Graph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <GlowCard className="p-5">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
                  <FiGitCommit className="h-4 w-4 text-[var(--accent-green)]" />
                  Contribution Graph
                </h3>
                <ContributionGraph />
                <p className="mt-3 text-[10px] text-[var(--text-secondary)]/50 font-mono">
                  Last 52 weeks
                </p>
              </GlowCard>
            </motion.div>

            {/* Language Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <GlowCard className="p-5">
                <h3 className="mb-4 text-sm font-semibold text-white">Languages</h3>

                {/* Bar */}
                <div className="mb-4 flex h-2 overflow-hidden rounded-full">
                  {stats.languages.map((lang) => (
                    <motion.div
                      key={lang.name}
                      className="h-full"
                      style={{ backgroundColor: lang.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  ))}
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-2">
                  {stats.languages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-xs text-[#9CA3AF]">
                        {lang.name}{" "}
                        <span className="font-mono text-[#9CA3AF]/60">{lang.percentage}%</span>
                      </span>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          </div>

          {/* Pinned repos */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {stats.pinnedRepos.map((repo, i) => (
              <motion.div
                key={repo.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <GlowCard className="group flex h-full flex-col p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <FiBookOpen className="h-3.5 w-3.5 text-[#9CA3AF]" />
                    <h4 className="text-sm font-bold text-[#00D4FF] group-hover:text-[#00FF9D] transition-colors">
                      {repo.name}
                    </h4>
                  </div>
                  <p className="mb-4 flex-1 text-xs text-[#9CA3AF] leading-relaxed">
                    {repo.description}
                  </p>
                  <div className="flex items-center gap-4 border-t border-white/[0.06] pt-3">
                    <span className="flex items-center gap-1">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: repo.languageColor }}
                      />
                      <span className="text-[10px] text-[#9CA3AF]">{repo.language}</span>
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-[#9CA3AF]">
                      <FiStar className="h-3 w-3" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-[#9CA3AF]">
                      <FiGitBranch className="h-3 w-3" />
                      {repo.forks}
                    </span>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* GitHub link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <a
            href={`https://github.com/${stats.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-[#00FF9D]/20 hover:text-[#00FF9D]"
          >
            <FiGithub className="h-4 w-4" />
            View Full Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
