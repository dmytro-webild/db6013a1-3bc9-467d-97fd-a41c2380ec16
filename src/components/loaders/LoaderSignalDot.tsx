"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import CornerTicks from "@/components/kit/CornerTicks";
import { useKitMotion } from "@/components/kit/kitMotion";

type LoaderSignalDotProps = {
  readout?: string;
  brand?: string;
  introDelay?: number;
  onComplete?: () => void;
};

export default function LoaderSignalDot({
  readout = "Luxury Hospitality",
  brand = "HOSTLINE",
  introDelay = 1.4,
  onComplete,
}: LoaderSignalDotProps) {
  const reduce = useReducedMotion();
  const { ease } = useKitMotion();
  const [done, setDone] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reduce) {
      setDone(true);
      onComplete?.();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, (introDelay - 0.45) * 1000);

    const doneTimer = window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, introDelay * 1000);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [introDelay, reduce, onComplete]);

  if (reduce || done) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: "0%" }}
      animate={exiting ? { y: "-100%" } : { y: "0%" }}
      transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[color-mix(in_oklab,var(--deep),black_72%)] text-deep-foreground select-none pointer-events-none"
    >
      {/* Background radial highlight matching HeroParticleIsland */}
      <div
        className="absolute inset-0 pointer-events-none opacity-80"
        style={{
          background:
            "radial-gradient(90% 55% at 50% 50%, color-mix(in oklab, var(--deep), var(--accent) 12%) 0%, color-mix(in oklab, var(--deep), black 40%) 45%, color-mix(in oklab, var(--background), black 70%) 100%)",
        }}
      />

      {/* Decorative horizontal accent line */}
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[color-mix(in_srgb,var(--border)_40%,transparent)]" />

      {/* Intro Brand Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
        className="relative z-10 flex flex-col items-center text-center px-8 py-10"
      >
        <CornerTicks show delay={0.1} size="1rem" />

        {/* Signal Dot and Location Tag */}
        <div className="relative mb-5 flex items-center gap-3">
          <div className="relative flex h-3 w-3 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
          </div>
          <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.2em] text-accent">
            {readout}
          </span>
        </div>

        {/* Brand Name Title */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="font-[family-name:var(--font-heading)] text-[clamp(2.75rem,8vw,6rem)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-foreground"
        >
          {brand}
        </motion.h1>

        {/* Subtitle Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-3 font-mono text-[length:var(--text-label)] tracking-[0.25em] uppercase text-muted-foreground"
        >
          Luxury Hospitality Management
        </motion.p>

        {/* Loading Progress Sweep Line */}
        <div className="relative mt-8 h-[2px] w-48 overflow-hidden rounded-[var(--radius)] bg-[color-mix(in_srgb,var(--border)_70%,transparent)]">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: introDelay - 0.45, ease: "easeInOut" }}
            className="h-full w-full bg-accent"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
