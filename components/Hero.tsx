"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Terminal,
  CheckCircle2,
  Code2,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % portfolioData.personal.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const isPdfResume = portfolioData.personal.resumeUrl
    .toLowerCase()
    .endsWith(".pdf");

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Greeting badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-medium text-slate-300">
                {portfolioData.personal.contact.availability}
              </span>
            </motion.div>

            {/* Intro and Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-1"
            >
              <p className="text-base md:text-lg font-medium text-indigo-400 tracking-wide">
                {portfolioData.personal.greeting}
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  {portfolioData.personal.name}
                </span>
                <span className="text-indigo-500">.</span>
              </h1>
            </motion.div>

            {/* Animated Rotating Roles */}
            <div className="h-10 sm:h-12 my-3 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent"
                >
                  {portfolioData.personal.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Concise Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed mt-2"
            >
              {portfolioData.personal.bio}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center gap-4 mt-8 w-full sm:w-auto"
            >
              <Link
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/25 transition-all duration-300 active:scale-95 border border-indigo-400/20 group"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </Link>

              {isPdfResume ? (
                <a
                  href={portfolioData.personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Shaik_Mohammed_Shahid_Resume.pdf"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 hover:text-white text-sm font-semibold border border-white/[0.1] transition-all duration-300 active:scale-95 group"
                >
                  <FileDown className="w-4 h-4 text-indigo-400 group-hover:-translate-y-0.5 transition-transform" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <Link
                  href={portfolioData.personal.resumeUrl}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 hover:text-white text-sm font-semibold border border-white/[0.1] transition-all duration-300 active:scale-95 group"
                >
                  <FileDown className="w-4 h-4 text-indigo-400 group-hover:-translate-y-0.5 transition-transform" />
                  <span>View &amp; Save Resume</span>
                </Link>
              )}
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-3 mt-10 pt-6 border-t border-white/[0.08] w-full max-w-md"
            >
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold mr-2">
                Connect
              </span>

              <a
                href={portfolioData.personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-slate-400 hover:text-white border border-white/[0.07] transition-all duration-200"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={portfolioData.personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-slate-400 hover:text-white border border-white/[0.07] transition-all duration-200"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              {portfolioData.personal.socials.leetcode && (
                <a
                  href={portfolioData.personal.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-slate-400 hover:text-amber-300 border border-white/[0.07] transition-all duration-200"
                  aria-label="LeetCode Profile"
                  title="LeetCode"
                >
                  <Code2 className="w-4 h-4" />
                </a>
              )}

              <a
                href={portfolioData.personal.socials.email}
                className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-slate-400 hover:text-white border border-white/[0.07] transition-all duration-200"
                aria-label="Email Me"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive Modern Developer Code Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="relative group">
              {/* Subtle back illumination glow */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500/20 via-cyan-500/20 to-purple-500/20 blur-xl opacity-70 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />

              {/* Code Terminal Box */}
              <div className="relative rounded-2xl bg-[#0d101d]/90 backdrop-blur-xl border border-white/[0.1] shadow-2xl overflow-hidden font-mono text-xs">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#131728]/80 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 font-sans text-xs">
                    <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                    <span>developer.config.ts</span>
                  </div>
                  <div className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Live
                  </div>
                </div>

                {/* Terminal Code Body */}
                <div className="p-5 space-y-1.5 text-slate-300 leading-relaxed overflow-x-auto">
                  <p>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-cyan-300">developer</span>{" "}
                    <span className="text-purple-400">=</span> {"{"}
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">name:</span>{" "}
                    <span className="text-emerald-300">&apos;Shaik Mohammed Shahid&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">institution:</span>{" "}
                    <span className="text-emerald-300">&apos;CMR College of Engg &amp; Tech&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">degree:</span>{" "}
                    <span className="text-emerald-300">&apos;B.Tech CSE (3rd Year • 8.66 GPA)&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">coreStack:</span> [
                  </p>
                  <p className="pl-8 text-amber-300">
                    &apos;Java&apos;, &apos;Python&apos;, &apos;React&apos;, &apos;Next.js&apos;, &apos;Docker&apos;
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-slate-400">leetcode:</span>{" "}
                    <span className="text-emerald-300">&apos;200+ problems solved&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">hackathons:</span> [
                    <span className="text-amber-300">&apos;SIH&apos;, &apos;MRDU X&apos;, &apos;KLH&apos;</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">readyToBuild:</span>{" "}
                    <span className="text-cyan-300">true</span>
                  </p>
                  <p>{"};"}</p>

                  <div className="pt-3 mt-3 border-t border-white/[0.06] flex items-center justify-between text-slate-500 text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                      Compiled successfully
                    </span>
                    <span className="text-emerald-400 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> 0 errors
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
