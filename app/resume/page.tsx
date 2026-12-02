"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Printer,
  FileDown,
  Mail,
  MapPin,
  Github,
  Linkedin,
  Code2,
  Globe,
  ExternalLink,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function ResumePage() {
  const {
    personal,
    education,
    projects,
    skillCategories,
    experiences,
    achievements,
  } = portfolioData;

  return (
    <div className="min-h-screen bg-[#07080e] text-slate-100 py-8 px-4 sm:px-6 print:bg-white print:text-slate-900 print:py-0 print:px-0">
      {/* Top Action Bar (Hidden when printing) */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-sm font-medium text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <a
            href={personal.resumeUrl}
            download="Shaik_Mohammed_Shahid_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-sm font-semibold text-slate-100 transition-colors"
          >
            <FileDown className="w-4 h-4 text-indigo-400" />
            <span>Download PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/25 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* ATS-Friendly Resume Sheet */}
      <article className="max-w-4xl mx-auto rounded-2xl bg-[#0e111b] border border-white/[0.1] p-6 sm:p-10 shadow-2xl print:shadow-none print:border-0 print:rounded-none print:bg-white print:text-slate-900 print:p-0 print:max-w-none">
        {/* Header */}
        <header className="border-b border-white/[0.1] pb-5 mb-5 print:border-slate-300 print:pb-4 print:mb-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white print:text-slate-950 print:text-3xl">
            {personal.name}
          </h1>
          <p className="text-base font-medium text-indigo-400 mt-1 print:text-indigo-700 print:text-sm">
            {personal.role}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3.5 text-xs sm:text-sm text-slate-300 print:text-slate-700 print:text-xs">
            <a
              href={`mailto:${personal.contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white print:hover:text-black"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-400 print:text-indigo-700" />
              <span>{personal.contact.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-indigo-400 print:text-indigo-700" />
              <span>{personal.contact.location}</span>
            </span>
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white print:hover:text-black"
            >
              <Github className="w-3.5 h-3.5 text-indigo-400 print:text-indigo-700" />
              <span>github.com/shaikshahid555</span>
            </a>
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white print:hover:text-black"
            >
              <Linkedin className="w-3.5 h-3.5 text-indigo-400 print:text-indigo-700" />
              <span>linkedin.com/in/shaik-shahid-3824a338b</span>
            </a>
            {personal.socials.leetcode && (
              <a
                href={personal.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white print:hover:text-black"
              >
                <Code2 className="w-3.5 h-3.5 text-indigo-400 print:text-indigo-700" />
                <span>leetcode.com/u/shaikshahid555</span>
              </a>
            )}
          </div>
        </header>

        {/* Summary */}
        <section className="mb-5 print:mb-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-1.5 print:text-indigo-800">
            Summary
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed print:text-slate-800 print:text-xs">
            {personal.about.paragraphs[0]} {personal.about.paragraphs[1]}
          </p>
        </section>

        {/* My Portfolio Section */}
        <section className="mb-5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] print:bg-slate-50 print:border-slate-300 print:p-3 print:mb-4 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2 print:text-indigo-800">
            My Portfolio
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed print:text-slate-800 print:text-xs mb-2.5">
            Explore my complete developer portfolio showcasing live interactive projects, technical architecture, DevOps workflows, hackathon prototypes, and coding profiles:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <a
              href={personal.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-indigo-300 hover:text-indigo-200 underline underline-offset-2 print:text-indigo-700"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>Portfolio Website: {personal.portfolioUrl.replace(/^https?:\/\//, "")}</span>
            </a>
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-indigo-300 hover:text-indigo-200 underline underline-offset-2 print:text-indigo-700"
            >
              <Github className="w-3.5 h-3.5 shrink-0" />
              <span>GitHub Repositories: github.com/shaikshahid555</span>
            </a>
            {personal.socials.leetcode && (
              <a
                href={personal.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-indigo-300 hover:text-indigo-200 underline underline-offset-2 print:text-indigo-700"
              >
                <Code2 className="w-3.5 h-3.5 shrink-0" />
                <span>LeetCode (200+ Solved): leetcode.com/u/shaikshahid555</span>
              </a>
            )}
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-indigo-300 hover:text-indigo-200 underline underline-offset-2 print:text-indigo-700"
            >
              <Linkedin className="w-3.5 h-3.5 shrink-0" />
              <span>LinkedIn: linkedin.com/in/shaik-shahid-3824a338b</span>
            </a>
          </div>
        </section>

        {/* Education */}
        <section className="mb-5 print:mb-4 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2 print:text-indigo-800">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.institution} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-white print:text-slate-950 print:text-sm">
                  {edu.institution}
                </h3>
                <span className="text-xs font-medium text-slate-400 print:text-slate-600">
                  {edu.period}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-300 print:text-slate-800 print:text-xs">
                <span>{edu.degree}</span>
                {edu.cgpa && <span className="font-semibold">CGPA: {edu.cgpa}</span>}
              </div>
              <p className="text-xs text-slate-400 print:text-slate-700 pt-0.5">
                <strong className="text-slate-300 print:text-slate-900">
                  Relevant Coursework:
                </strong>{" "}
                {edu.coursework.join(", ")}
              </p>
            </div>
          ))}
        </section>

        {/* Technical Skills */}
        <section className="mb-5 print:mb-4 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2 print:text-indigo-800">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm print:text-xs">
            {skillCategories.map((cat) => (
              <div key={cat.category} className="text-slate-300 print:text-slate-800">
                <span className="font-semibold text-white print:text-slate-950">
                  {cat.category}:{" "}
                </span>
                <span>{cat.skills.map((s) => s.name).join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Projects with Explicit Links */}
        <section className="mb-5 print:mb-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2.5 print:text-indigo-800">
            Projects
          </h2>
          <div className="space-y-3.5 print:space-y-2.5">
            {projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-white print:text-slate-950 print:text-sm">
                    {proj.title}{" "}
                    <span className="font-normal text-xs text-slate-400 print:text-slate-600">
                      — {proj.tagline} ({proj.year})
                    </span>
                  </h3>
                  <span className="text-[11px] font-medium text-indigo-400 print:text-indigo-700">
                    {proj.technologies.join(" • ")}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed print:text-slate-800 print:text-xs">
                  {proj.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 underline underline-offset-2 print:text-indigo-700"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Live: {proj.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                    </a>
                  )}
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-indigo-300 hover:text-indigo-200 underline underline-offset-2 print:text-indigo-700"
                  >
                    <Github className="w-3 h-3" />
                    <span>GitHub: {proj.githubUrl.replace(/^https?:\/\//, "")}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hackathons & Experience */}
        <section className="mb-5 print:mb-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2.5 print:text-indigo-800">
            Hackathons &amp; Project Experience
          </h2>
          <div className="space-y-3 print:space-y-2">
            {experiences.map((exp) => (
              <div
                key={`${exp.title}-${exp.organization}`}
                className="break-inside-avoid"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-white print:text-slate-950 print:text-xs">
                    {exp.organization} — {exp.title}
                  </h3>
                  <span className="text-xs text-slate-400 print:text-slate-600">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5 print:text-slate-800">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications & Achievements */}
        <section className="break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2 print:text-indigo-800">
            Certifications &amp; Achievements
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-300 print:text-slate-800">
            {achievements.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-indigo-400 print:text-indigo-700">•</span>
                <span>
                  <strong className="text-white print:text-slate-950">
                    {item.title}
                  </strong>{" "}
                  ({item.issuer})
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
