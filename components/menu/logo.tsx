"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

/** Full Meba logo (burger mark + "መባ በርገር" + "JUICE AND BURGER"), transparent PNG. */
export const LOGO = { src: "/brand/logo.png", width: 1200, height: 758 }
/** Burger mark only (bun, rays and stylised "መባ"). */
export const LOGO_MARK = { src: "/brand/logo-mark.png", width: 800, height: 328 }

const ALT = "መባ በርገር — Meba Juice and Burger"

export function Logo({
  className,
  preload,
  sizes = "(min-width: 640px) 384px, 75vw",
}: {
  className?: string
  preload?: boolean
  sizes?: string
}) {
  return (
    <Image
      src={LOGO.src}
      width={LOGO.width}
      height={LOGO.height}
      alt={ALT}
      preload={preload}
      sizes={sizes}
      className={cn("h-auto select-none", className)}
      draggable={false}
    />
  )
}

export function LogoMark({ className, sizes = "160px" }: { className?: string; sizes?: string }) {
  return (
    <Image
      src={LOGO_MARK.src}
      width={LOGO_MARK.width}
      height={LOGO_MARK.height}
      alt={ALT}
      sizes={sizes}
      className={cn("h-auto select-none", className)}
      draggable={false}
    />
  )
}

/** Hero logo with a gentle floating animation and a warm glow behind it. */
export function AnimatedLogo({ className }: { className?: string }) {
  return (
    <div className={cn("relative isolate", className)}>
      <motion.div
        aria-hidden
        className="absolute inset-x-[15%] top-[10%] bottom-[30%] -z-10 rounded-full bg-brand/30 blur-3xl"
        animate={{ opacity: [0.5, 0.9, 0.5], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, -1.2, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <Logo preload className="w-full drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]" />
      </motion.div>
    </div>
  )
}
