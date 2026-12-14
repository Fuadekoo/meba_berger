"use client"

import { motion } from "motion/react"
import { cn } from "@/lib/utils"

/** Yellow burger mark with "spark" rays, echoing the printed menu logo. */
export function BurgerMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={cn("text-brand", className)} aria-hidden>
      {/* rays */}
      <g stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <motion.line
          x1="18" y1="34" x2="6" y2="28"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <motion.line
          x1="22" y1="20" x2="14" y2="8"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <motion.line
          x1="98" y1="20" x2="108" y2="10"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: 0.3 }}
        />
        <motion.line
          x1="102" y1="34" x2="115" y2="30"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: 0.3 }}
        />
      </g>
      {/* top bun */}
      <path d="M24 52 C24 26 44 14 60 14 C76 14 96 26 96 52 Z" fill="currentColor" />
      {/* seeds */}
      <g fill="oklch(0.16 0 0)" opacity="0.55">
        <ellipse cx="48" cy="30" rx="3" ry="1.8" transform="rotate(-20 48 30)" />
        <ellipse cx="62" cy="24" rx="3" ry="1.8" />
        <ellipse cx="74" cy="32" rx="3" ry="1.8" transform="rotate(20 74 32)" />
        <ellipse cx="58" cy="38" rx="3" ry="1.8" />
      </g>
      {/* patty + bottom bun */}
      <rect x="22" y="56" width="76" height="8" rx="4" fill="currentColor" opacity="0.65" />
      <path d="M26 68 H94 C94 76 86 80 78 80 H42 C34 80 26 76 26 68 Z" fill="currentColor" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <BurgerMark className="h-20 w-28 drop-shadow-[0_6px_24px_oklch(0.86_0.17_91/0.45)]" />
      </motion.div>
      <span lang="am" className="font-amharic text-4xl font-black leading-tight text-white">
        መባ በርገር
      </span>
      <span className="mt-1 flex items-center gap-2 text-[11px] font-semibold tracking-[0.3em] text-white/80">
        <span className="h-px w-6 bg-brand" />
        JUICE AND BURGER
        <span className="h-px w-6 bg-brand" />
      </span>
    </div>
  )
}
