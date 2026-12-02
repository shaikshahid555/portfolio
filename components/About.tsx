"use client";

import { motion } from "framer-motion";
import {
  Code,
  Layers,
  Trophy,
  Cpu,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData } from "@/data/portfolio";

export default function About() {
  const statIcons = [
    <Code key="code" className="w-5 h-5 text-indigo-400" />,
    <Layers key="layers" className="w-5 h-5 text-cyan-400" />,
    <Trophy key="trophy" className="w-5 h-5 text-amber-400" />,
    <Cpu key="cpu" className="w-5 h-5 text-emerald-400" />,
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="About Me"
          title="Curious Mind, Practical Builder"
          subtitle="A quick overview of my background, technical interests, and what drives my work."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Story Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              {portfolioData.personal.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Focus Areas */}
            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Core Focus Areas</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {portfolioData.personal.about.focusAreas.map((area, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 bg-white/[0.03] px-3 py-2 rounded-lg border border-white/[0.05]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {portfolioData.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] w-fit mb-4">
                  {statIcons[index % statIcons.length]}
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-200 mt-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {stat.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
