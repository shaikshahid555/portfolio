"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  GitBranch,
  Wrench,
  Sparkles,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData, SkillCategory } from "@/data/portfolio";

const categoryIcons: Record<string, React.ReactNode> = {
  Programming: <Code2 className="w-5 h-5 text-indigo-400" />,
  Frontend: <Layout className="w-5 h-5 text-cyan-400" />,
  Backend: <Server className="w-5 h-5 text-emerald-400" />,
  Database: <Database className="w-5 h-5 text-amber-400" />,
  DevOps: <GitBranch className="w-5 h-5 text-rose-400" />,
  Tools: <Wrench className="w-5 h-5 text-purple-400" />,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="Tech Stack"
          title="Skills & Technologies"
          subtitle="A categorized overview of the languages, frameworks, and developer tools I actively build with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skillCategories.map((cat: SkillCategory, catIdx: number) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-white/[0.05] border border-white/[0.08]">
                      {categoryIcons[cat.category] || (
                        <Sparkles className="w-5 h-5 text-indigo-400" />
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-wide">
                      {cat.category}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">
                    {cat.skills.length} techs
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                  {cat.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-indigo-500/40 transition-colors cursor-default"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/70 group-hover:bg-cyan-400 transition-colors" />
                      <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bottom accent indicator */}
              <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-[11px] text-slate-500">
                <span>Verified in projects</span>
                <span className="text-indigo-400 font-mono">Ready</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
