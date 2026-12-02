"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase, Trophy, ChevronRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData, ExperienceItem } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="Timeline"
          title="Experience & Hackathons"
          subtitle="A chronicle of technical initiatives, collaborative hackathons, and practical development milestones."
        />

        {/* Timeline Container */}
        <div className="relative pl-6 md:pl-10 border-l border-white/[0.1] space-y-12">
          {portfolioData.experiences.map((exp: ExperienceItem, index: number) => {
            const isHackathon = exp.type === "hackathon";
            return (
              <motion.div
                key={`${exp.title}-${exp.period}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Glowing Timeline Marker Node */}
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#07080e] border-2 border-indigo-500 group-hover:border-cyan-400 group-hover:scale-125 transition-all shadow-md shadow-indigo-500/30 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 group-hover:bg-cyan-300" />
                </div>

                {/* Experience Card */}
                <div className="glass-card glass-card-hover rounded-2xl p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08]">
                        {isHackathon ? (
                          <Trophy className="w-4 h-4 text-amber-400" />
                        ) : (
                          <Briefcase className="w-4 h-4 text-indigo-400" />
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {exp.title}
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-400 mb-4">
                    <span className="font-semibold text-slate-200">
                      {exp.organization}
                    </span>
                    {exp.location && (
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {/* Bullet Highlights */}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="space-y-2 pt-2 border-t border-white/[0.05]">
                      {exp.highlights.map((highlight, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-400"
                        >
                          <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
