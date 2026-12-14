"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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

export default function CtaParticleRock({
  label = "Ready For Automated Management?",
  title = "Route Your Property. Enjoy Passive Returns.",
  description = "We route cleaning, maintenance, repairs, and check-ins. For a 24% cut, you get completely hands-off income with real-time phone alerts.",
  primaryButton = { text: "Contact Our Team", href: "#contact" },
  secondaryButton = { text: "Explore Live Demo", href: "#live-demo" },
  ariaLabel,
  className = "",
}: CtaParticleRockProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "end start"] });
  const depth = useTransform(scrollYProgress, [0, 1], reduce ? [60, 60] : [40, 80]);
  const bowHeight = useTransform(depth, (d) => `calc(${d}px * var(--bow-k))`);

  return (
    <section ref={ref} aria-label={ariaLabel ?? title} className={cn("relative", className)}>
      <div className="pt-[var(--section-space)] pb-[calc(var(--section-space)*0.6)] text-foreground bg-background">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: kit.slow, ease: kit.ease }}
          className="mx-auto flex w-[var(--container)] flex-col items-center text-center"
        >
          {label && (
            <p className="mb-4 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{label}</p>
          )}
          <h2 className="max-w-[20em] text-balance font-serif text-[length:var(--text-h1)] font-normal normal-case leading-[1.05] tracking-[-0.01em] [font-stretch:100%] [overflow-wrap:anywhere]">
            {title}
          </h2>
          {description && (
            <p className="mt-4 max-w-[32rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground">
              {description}
            </p>
          )}
          {(primaryButton || secondaryButton) && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {primaryButton && (
                <div className="flex">
                  <CharacterStaggerButton unstyled text={primaryButton.text} href={primaryButton.href} className="btn-primary min-h-[3.25rem] px-6" />
                </div>
              )}
              {secondaryButton && (
                <div className="flex">
                  <CharacterStaggerButton unstyled text={secondaryButton.text} href={secondaryButton.href} className="btn-secondary min-h-[3.25rem] px-6" />
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
      <div className="relative flex h-[calc(5rem*var(--bow-k))] flex-col [--bow-k:1.8] lg:[--bow-k:1]">
        <motion.svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{ height: bowHeight } as unknown as MotionStyle}
          className="block w-full shrink-0 fill-secondary"
        >
          <path d="M0,0 Q50,100 100,0 L100,100 L0,100 Z" />
        </motion.svg>
        <div className="-mt-px flex-1 bg-secondary" />
      </div>
    </section>
  );
}
