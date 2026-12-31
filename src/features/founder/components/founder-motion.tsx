"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function motionAllowed() {
  return !window.matchMedia(motionQuery).matches;
}

function useMotionAllowed() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    motionAllowed,
    () => false,
  );
}

export function FounderReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const allowed = useMotionAllowed();

  if (!allowed) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={!inView ? { opacity: 0.85, y: 12 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FounderPortraitMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const allowed = useMotionAllowed();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <div ref={ref} className="overflow-hidden">
      {allowed ? <motion.div style={{ y }}>{children}</motion.div> : children}
    </div>
  );
}

export function FounderQuote({ quote }: { quote: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const allowed = useMotionAllowed();
  let wordIndex = 0;

  return (
    <blockquote ref={ref} className="font-serif text-section leading-tight">
      <span className="sr-only">{quote}</span>
      <span aria-hidden="true" className="whitespace-pre-wrap">
        {allowed
          ? quote.split(/(\s+)/).map((part, index) => {
              if (/^\s+$/.test(part)) return part;
              const delay = wordIndex++ * 0.035;
              return (
                <motion.span
                  key={index}
                  initial={false}
                  animate={{ opacity: !inView ? 0.6 : 1 }}
                  transition={{
                    duration: 0.35,
                    delay: inView ? delay : 0,
                  }}
                  className="inline-block"
                >
                  {part}
                </motion.span>
              );
            })
          : quote}
      </span>
    </blockquote>
  );
}

export function FounderBackgroundVideo({ src }: { src: string | null }) {
  const allowed = useMotionAllowed();

  if (!src || !allowed) return null;
  return <BackgroundVideo src={src} />;
}

function BackgroundVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggleVideo() {
    const video = ref.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    try {
      await video.play();
    } catch {
      setFailed(true);
    }
  }

  return (
    <>
      {!failed && (
        <video
          ref={ref}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
      )}
      <div className="absolute bottom-4 right-6 z-10">
        {failed ? (
          <p role="status" className="text-xs text-muted-foreground">
            Background video unavailable.
          </p>
        ) : (
          <button
            type="button"
            onClick={toggleVideo}
            className="border border-border bg-background px-3 py-2 text-xs text-foreground hover:border-primary"
          >
            {playing ? "Pause background video" : "Play background video"}
          </button>
        )}
      </div>
    </>
  );
}
