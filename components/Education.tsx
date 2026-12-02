"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, BookOpen, Users2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData, EducationItem } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="Academic Background"
          title="Education"
          subtitle="Foundational computer science theory, engineering principles, and academic involvement."
        />

        <div className="space-y-6">
          {portfolioData.education.map((edu: EducationItem, index: number) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6 md:p-8"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div className="flex items-start gap-3.5">
                  <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mt-1">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-base text-indigo-300 font-medium mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-start sm:items-end justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/[0.05] text-slate-300 border border-white/[0.08]">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{edu.period}</span>
                  </div>

                  {edu.cgpa && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      <Award className="w-3.5 h-3.5 text-emerald-400" />
                      <span>CGPA: {edu.cgpa}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm md:text-base text-slate-300 mt-6 leading-relaxed">
                {edu.description}
              </p>

              {/* Relevant Coursework */}
              <div className="mt-6 pt-5 border-t border-white/[0.05]">
                <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  <span>Relevant Coursework</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.03] text-slate-300 border border-white/[0.06]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Activities & Engagement */}
              {edu.activities && edu.activities.length > 0 && (
                <div className="mt-6 pt-5 border-t border-white/[0.05]">
                  <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider mb-3 flex items-center gap-1.5">
                    <Users2 className="w-4 h-4 text-cyan-400" />
                    <span>Involvement &amp; Activities</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.activities.map((activity) => (
                      <span
                        key={activity}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-500/5 text-indigo-200 border border-indigo-500/10"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
