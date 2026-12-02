"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Code2, Award, BookCheck, Calendar } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData, AchievementItem } from "@/data/portfolio";

type AchievementFilter = "All" | "Hackathons & Coding" | "Certifications";

const filters: AchievementFilter[] = [
  "All",
  "Hackathons & Coding",
  "Certifications",
];

const categoryBadges: Record<
  string,
  { icon: React.ReactNode; color: string; border: string }
> = {
  Hackathon: {
    icon: <Trophy className="w-4 h-4 text-amber-400" />,
    color: "bg-amber-500/10 text-amber-300",
    border: "border-amber-500/20",
  },
  Coding: {
    icon: <Code2 className="w-4 h-4 text-indigo-400" />,
    color: "bg-indigo-500/10 text-indigo-300",
    border: "border-indigo-500/20",
  },
  Certification: {
    icon: <Award className="w-4 h-4 text-cyan-400" />,
    color: "bg-cyan-500/10 text-cyan-300",
    border: "border-cyan-500/20",
  },
  Workshop: {
    icon: <BookCheck className="w-4 h-4 text-emerald-400" />,
    color: "bg-emerald-500/10 text-emerald-300",
    border: "border-emerald-500/20",
  },
};

export default function Achievements() {
  const [activeFilter, setActiveFilter] = useState<AchievementFilter>("All");

  const filteredItems = portfolioData.achievements.filter((item) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Hackathons & Coding") {
      return item.category === "Hackathon" || item.category === "Coding";
    }
    return item.category === "Certification" || item.category === "Workshop";
  });

  return (
    <section id="achievements" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="Milestones"
          title="Achievements & Certifications"
          subtitle="Hackathon qualifications, competitive programming progress, and industry certifications."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? "bg-indigo-600 text-white border-indigo-400/40 shadow-md shadow-indigo-600/20"
                    : "bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border-white/[0.08]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredItems.map((item: AchievementItem, index: number) => {
            const badgeStyle =
              categoryBadges[item.category] || categoryBadges.Certification;
            return (
              <motion.div
                key={`${item.title}-${index}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
                className="glass-card glass-card-hover rounded-2xl p-6 md:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badgeStyle.color} ${badgeStyle.border}`}
                    >
                      {badgeStyle.icon}
                      <span>{item.badgeText || item.category}</span>
                    </span>

                    <span className="flex items-center gap-1 text-xs text-slate-500 font-mono">
                      <Calendar className="w-3 h-3" />
                      {item.year}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-indigo-400 font-medium mt-1">
                    {item.issuer}
                  </p>

                  <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs text-slate-500">
                  <span>{item.category}</span>
                  <span className="text-slate-400 font-mono">#{index + 1}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
