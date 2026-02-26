"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

const loadingPhases = [
  "Initializing environment...",
  "Loading projects & experience...",
  "Compiling skills & achievements...",
  "Ready to launch!"
]

const codeLines = [
  { line: `import { Developer } from './SadhuBhanu'`, color: "text-blue-400" },
  { line: `const skills   = await loadSkills()`, color: "text-purple-300" },
  { line: `const projects = await fetchProjects()`, color: "text-cyan-300" },
  { line: `return <Portfolio owner="Bhanu" ready={true} />`, color: "text-emerald-300" },
]

export default function PremiumLoader({ onFinish }: { onFinish?: () => void } = {}) {
  const [progress, setProgress] = useState(0)
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          if (onFinish) setTimeout(() => onFinish(), 800)
          return 100
        }
        return prev + 1
      })
    }, 30)
    return () => clearInterval(interval)
  }, [onFinish])

  useEffect(() => {
    const next = Math.min(
      Math.ceil((progress / 100) * codeLines.length),
      codeLines.length
    )
    setVisibleLines(next)
  }, [progress])

  const phase = Math.min(
    Math.floor((progress / 100) * loadingPhases.length),
    loadingPhases.length - 1
  )

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a0a1a]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Radial ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Card */}
      <motion.div
        className="relative w-[90%] max-w-[480px]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* ── Header ── */}
        <div className="mb-7 text-center">
          {/* Status pill */}
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/25 bg-blue-500/10 text-blue-400 text-xs font-mono mb-5"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            loading portfolio
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-[2rem] md:text-[2.4rem] font-bold text-white tracking-tight leading-tight"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            Sadhu{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Bhanu Prasad
            </span>
          </motion.h1>

          {/* Sub-title */}
          <motion.p
            className="mt-2 text-gray-500 text-[0.78rem] font-mono tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            Full Stack Developer &nbsp;·&nbsp; AI/ML &nbsp;·&nbsp; Cloud Engineer
          </motion.p>
        </div>

        {/* ── Terminal window ── */}
        <motion.div
          className="mb-6 rounded-xl border border-white/[0.08] overflow-hidden"
          style={{ background: "rgba(255,255,255,0.025)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          {/* Title bar */}
          <div
            className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/[0.06]"
            style={{ background: "rgba(255,255,255,0.02)" }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            <span className="ml-3 text-[0.68rem] text-gray-600 font-mono tracking-wide">
              ~/portfolio/src/app/page.tsx
            </span>
          </div>

          {/* Code body */}
          <div className="px-5 py-4 font-mono text-[0.8rem] space-y-2 min-h-[110px]">
            {codeLines.slice(0, visibleLines).map((entry, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
              >
                <span className="text-gray-700 select-none w-4 text-right shrink-0">
                  {i + 1}
                </span>
                <span className={`${entry.color} whitespace-pre`}>
                  {entry.line}
                  {i === visibleLines - 1 && progress < 100 && (
                    <motion.span
                      className="inline-block w-[7px] h-[0.85em] bg-blue-400 ml-0.5 align-middle rounded-[1px]"
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.55, repeat: Infinity }}
                    />
                  )}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Progress section ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          {/* Status row */}
          <div className="flex items-center justify-between mb-2.5">
            <AnimatePresence mode="wait">
              <motion.p
                key={phase}
                className="flex items-center gap-2 text-[0.72rem] text-gray-500 font-mono"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shrink-0" />
                {loadingPhases[phase]}
              </motion.p>
            </AnimatePresence>
            <span className="text-[0.72rem] font-mono text-blue-400 tabular-nums">
              {progress}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-[3px] rounded-full bg-white/[0.08] overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4)",
                boxShadow: "0 0 10px rgba(59,130,246,0.55)",
              }}
            />
          </div>

          {/* Completion flash */}
          <AnimatePresence>
            {progress === 100 && (
              <motion.p
                className="mt-4 text-center text-xs font-mono tracking-widest"
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                WELCOME
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}