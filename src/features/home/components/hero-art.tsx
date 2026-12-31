"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroArt() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-[310px] items-center justify-center overflow-hidden border border-white/10 bg-[#0F1E2E] sm:min-h-[430px] lg:min-h-[510px]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute left-6 top-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:left-8 sm:top-8">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        Built for industry
      </div>
      <motion.div
        initial={false}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 80, ease: "linear", repeat: Infinity }}
        className="relative flex h-52 w-52 items-center justify-center rounded-full border border-primary/25 sm:h-72 sm:w-72"
      >
        <div className="absolute inset-5 rounded-full border border-dashed border-primary/20 sm:inset-7" />
        <div className="absolute inset-12 rounded-full border border-primary/30 sm:inset-16" />
        <div className="absolute -left-1 h-2 w-2 rounded-full bg-primary" />
        <div className="absolute -right-1 h-2 w-2 rounded-full bg-primary" />
      </motion.div>
      <div className="absolute text-center">
        <span className="block font-serif text-6xl italic text-primary sm:text-8xl">
          S
        </span>
        <span className="mt-1 block text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
          Continental
        </span>
      </div>
      <div className="absolute bottom-6 left-6 right-6 flex justify-between border-t border-white/10 pt-4 text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:bottom-8 sm:left-8 sm:right-8">
        <span>Energy &amp; technology</span>
        <span>Lagos, Nigeria</span>
      </div>
    </div>
  );
}
