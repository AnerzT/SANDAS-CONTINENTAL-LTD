"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroArt() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        initial={false}
        animate={
          reduceMotion === false
            ? { opacity: [0.2, 0.38, 0.2] }
            : { opacity: 0.2 }
        }
        transition={
          reduceMotion === false
            ? { duration: 10, ease: "easeInOut", repeat: Infinity }
            : { duration: 0 }
        }
        className="absolute inset-y-0 right-0 w-4/5 bg-[radial-gradient(circle,rgba(79,193,148,0.65)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent)] sm:w-2/3"
      />
      <div className="absolute -right-56 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-primary/10 sm:-right-40 lg:right-[-5rem] lg:h-[42rem] lg:w-[42rem]" />
      <div className="absolute -right-40 top-1/2 h-[27rem] w-[27rem] -translate-y-1/2 rounded-full border border-primary/10 sm:-right-24 lg:right-[-1rem] lg:h-[34rem] lg:w-[34rem]" />
    </div>
  );
}
