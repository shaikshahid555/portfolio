"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, ExternalLink, Sparkles, Cpu, Calendar } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData, ProjectItem } from "@/data/portfolio";

type ProjectFilter = "All" | "Web & AI" | "Systems" | "Hardware & IoT";

const filters: ProjectFilter[] = [
  "All",
  "Web & AI",
  "Systems",
  "Hardware & IoT",
];

function matchesFilter(project: ProjectItem, filter: ProjectFilter): boolean {
  if (filter === "All") return true;
  if (filter === "Web & AI") {
    return (
      project.category === "Full Stack & AI" ||
      project.category === "Full Stack" ||
      project.category === "Hackathon & AI"
    );
  }
  return project.category === filter;
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");

  const filteredProjects = portfolioData.projects.filter((project) =>
    matchesFilter(project, activeFilter)
  );

  const isEditorialGrid =
    activeFilter === "All" && filteredProjects.length === 5;

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="Portfolio"
          title="Featured Projects"
          subtitle="Real-world full-stack applications, interactive OS simulations, hackathon prototypes, and embedded hardware systems."
        />

        {/* Category Filter Tabs */}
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

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${
            isEditorialGrid
              ? "lg:grid-cols-6"
              : filteredProjects.length === 1
                ? "lg:grid-cols-1 max-w-xl mx-auto"
                : filteredProjects.length === 2
                  ? "lg:grid-cols-2"
                  : "lg:grid-cols-3"
          }`}
        >
          {filteredProjects.map((project: ProjectItem, index: number) => {
            const spanClass = isEditorialGrid
              ? index < 2
                ? "lg:col-span-3"
                : "lg:col-span-2"
              : "";

            const isHardware = project.category === "Hardware & IoT";

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`group glass-card rounded-2xl overflow-hidden flex flex-col justify-between border border-white/[0.08] hover:border-indigo-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1.5 ${spanClass}`}
              >
                <div>
                  {/* Thumbnail Container with Zoom Effect */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#0c0e18] border-b border-white/[0.06] ${
                      isEditorialGrid && index < 2 ? "h-56 sm:h-64" : "h-52"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={800}
                      height={480}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d101a] via-transparent to-transparent opacity-80" />

                    {/* Category & Year Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#0a0c16]/85 backdrop-blur-md text-indigo-300 border border-white/[0.1]">
                        {isHardware ? (
                          <Cpu className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Sparkles className="w-3 h-3 text-cyan-400" />
                        )}
                        {project.category}
                      </span>

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[#0a0c16]/85 backdrop-blur-md text-slate-300 border border-white/[0.1]">
                        <Calendar className="w-3 h-3 text-indigo-400" />
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs text-indigo-400 font-medium mt-1">
                      {project.tagline}
                    </p>

                    <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5 mt-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/[0.04] text-slate-300 border border-white/[0.06]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons Footer */}
                <div className="px-6 pb-6 pt-3 flex items-center gap-3 border-t border-white/[0.05] mt-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] hover:text-white border border-white/[0.08] transition-all active:scale-95"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Code</span>
                  </a>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600/90 hover:bg-indigo-500 border border-indigo-400/30 transition-all active:scale-95 shadow-sm shadow-indigo-600/20"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-300/80 px-3 py-2 rounded-xl bg-emerald-500/5 border border-emerald-500/15">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>Hardware IoT</span>
                    </span>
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
