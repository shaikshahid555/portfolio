"use client";

import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Floating Orb 1 (Indigo top-left / center) */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.08, 0.95, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[15%] left-[10%] w-[500px] h-[500px] md:w-[650px] md:h-[650px] rounded-full bg-indigo-600/10 blur-[130px]"
      />

      {/* Floating Orb 2 (Cyan middle-right) */}
      <motion.div
        animate={{
          x: [0, -35, 25, 0],
          y: [0, 40, -30, 0],
          scale: [1, 0.92, 1.05, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[35%] -right-[5%] w-[450px] h-[450px] md:w-[600px] md:h-[600px] rounded-full bg-cyan-600/10 blur-[140px]"
      />

      {/* Floating Orb 3 (Deep violet bottom-left) */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -30, 25, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[75%] left-[5%] w-[400px] h-[400px] md:w-[550px] md:h-[550px] rounded-full bg-violet-600/10 blur-[130px]"
      />

      {/* Top subtle highlight shimmer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
    </div>
  );
}
