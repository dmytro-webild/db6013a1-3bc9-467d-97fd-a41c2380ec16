"use client";

import { motion, useReducedMotion } from "motion/react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

type Button = { text: string; href: string };

type CtaParticleRockProps = {
  label?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function CtaParticleRock({
  label = "Ready For Automated Management?",
  title = "Route Your Property. Enjoy Passive Returns.",
  description = "We route cleaning, maintenance, repairs, and check-ins. For a 24% cut, you get completely hands-off income with real-time phone alerts.",
  primaryButton = { text: "Contact Our Team", href: "#contact" },
  secondaryButton = { text: "Explore Live Demo", href: "#live-demo" },
  ariaLabel,
  className = "",
}: CtaParticleRockProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={`relative z-[1] flex min-h-[70svh] items-center bg-deep text-deep-foreground py-[var(--section-space)] ${className}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && (
          <div className="flex items-center gap-[0.625rem] mb-3">
            <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-deep-foreground/80">
              {label}
            </p>
          </div>
        )}

        <TerminalTitleSweep
          text={title}
          final="var(--deep-foreground)"
          className="max-w-[18ch] text-balance text-[length:min(var(--text-display),8vw)] leading-[0.98] tracking-[-0.04em] font-heading font-normal"
        />

        {description && (
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[36rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.45] text-deep-foreground/75">
            {description}
          </p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.2 }}
            className="mt-[clamp(2.5rem,5vw,4rem)] flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center"
          >
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary min-h-[3.6875rem] px-[clamp(2rem,4vw,3.5rem)] tracking-[0.12375rem]">
                <p className="btn-label">{primaryButton.text}</p>
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary min-h-[3.6875rem] bg-background/10 border border-deep-foreground/15 text-deep-foreground hover:text-accent px-[clamp(2rem,4vw,3.5rem)] tracking-[0.12375rem]">
                <p className="btn-label">{secondaryButton.text}</p>
              </a>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
