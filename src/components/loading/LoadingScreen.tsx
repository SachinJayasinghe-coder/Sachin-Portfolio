
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // Reliable progress animation
  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 99) {
          window.clearInterval(interval);
          return 100;
        }

        return current + 1;
      });
    }, 35);

    return () => window.clearInterval(interval);
  }, []);

  // Hide screen after reaching 100%
  useEffect(() => {
    if (progress !== 100) return;

    const timeout = window.setTimeout(() => {
      setIsVisible(false);
    }, 700);

    return () => window.clearTimeout(timeout);
  }, [progress]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="portfolio-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.025,
            filter: "blur(12px)",
          }}
          transition={{
            duration: 0.85,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[99999] flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#070914] text-white"
        >
          {/* Background */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[130px]" />

            <div className="absolute -bottom-40 -right-20 h-[350px] w-[350px] rounded-full bg-purple-600/10 blur-[120px]" />

            <div
              className="absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(100,140,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(100,140,255,0.15) 1px, transparent 1px)",
                backgroundSize: "65px 65px",
              }}
            />
          </div>

          {/* Floating particles */}
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.div
              key={i}
              className="pointer-events-none absolute h-1 w-1 rounded-full bg-blue-300"
              style={{
                left: `${(i * 37 + 11) % 100}%`,
                top: `${(i * 23 + 9) % 100}%`,
              }}
              animate={{
                opacity: [0.15, 0.8, 0.15],
                scale: [0.7, 1.5, 0.7],
                y: [0, -25, 0],
              }}
              transition={{
                duration: 3 + (i % 4),
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}

          {/* Main content */}
          <div className="relative z-10 mx-auto w-full max-w-3xl px-7">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="mb-16 flex items-center justify-between"
            >
              <span className="text-xs font-semibold tracking-[0.35em] text-white/80">
                SACHIN JAYASINGHE
              </span>

              <span className="text-[10px] tracking-[0.25em] text-blue-300/70">
                PORTFOLIO / 2026
              </span>
            </motion.div>

            {/* Branding */}
            <div className="mb-16 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
                  <span className="bg-gradient-to-r from-white via-blue-200 to-purple-400 bg-clip-text text-transparent">
                    SACHIN
                  </span>
                </h1>

                <p className="mt-3 text-xs tracking-[0.65em] text-white/50 sm:text-sm">
                  JAYASINGHE
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="mt-8 text-[10px] font-medium uppercase tracking-[0.3em] text-blue-300/80 sm:text-xs"
              >
                INITIALIZING DIGITAL EXPERIENCE
              </motion.p>
            </div>

            {/* Progress section */}
            <div>
              <div className="mb-4 flex items-end justify-between">
                <span className="text-[10px] tracking-[0.25em] text-white/50">
                  LOADING EXPERIENCE
                </span>

                <span className="text-3xl font-light tabular-nums text-white">
                  {progress}
                  <span className="text-lg text-blue-400">%</span>
                </span>
              </div>

              {/* Horizontal progress line */}
              <div className="relative h-[3px] w-full overflow-visible rounded-full bg-white/10">
                <motion.div
                  className="relative h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-300 to-purple-500 shadow-[0_0_18px_rgba(59,130,246,0.9)]"
                  animate={{ width: `${progress}%` }}
                  transition={{
                    duration: 0.12,
                    ease: "linear",
                  }}
                >
                  <div className="absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white shadow-[0_0_15px_5px_rgba(96,165,250,0.7)]" />
                </motion.div>
              </div>

              {/* Footer labels */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[9px] tracking-[0.2em] text-white/40">
                  CRAFTING SOMETHING DIFFERENT
                </span>

                <span className="text-[9px] tracking-[0.2em] text-purple-300/70">
                  {progress === 100 ? "EXPERIENCE READY" : "PLEASE WAIT"}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom decorative line */}
          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
