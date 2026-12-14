"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import TerminalReveal from "@/components/kit/TerminalReveal";
import TerminalNotch from "@/components/kit/TerminalNotch";

type Button = { text: string; href: string };

type HeroParticleIslandProps = {
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  readoutValue?: number;
  readoutUnit?: string;
  readoutCaption?: string;
  scrollHint?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function HeroParticleIsland({
  title = "We Route The Work. You Enjoy The Returns.",
  description = "Hostline dispatches top-rated local cleaners and repair crews for your home. We manage 100% of operations for a simple 24% cut, keeping you informed with live phone alerts for doorbells, fixes, and turnovers.",
  primaryButton = { text: "See Live Phone Demo", href: "#live-demo" },
  secondaryButton = { text: "Explore Residences", href: "#gallery" },
  readoutValue = 24,
  readoutUnit = "%",
  readoutCaption = "Flat revenue cut paid by home owners for full operational handling",
  introDelay = 0.2,
  ariaLabel,
  className = "",
}: HeroParticleIslandProps) {
  const reduce = Boolean(useReducedMotion());
  const chars = useRef<(HTMLDivElement | null)[]>([]);
  const words = title.split(/\s+/).filter(Boolean);
  const total = words.join("").length;
  const after = introDelay + 0.2 + Math.min(0.045, 1.2 / Math.max(total, 1)) * total;

  useEffect(() => {
    const list = chars.current.filter((el): el is HTMLDivElement => !!el);
    if (!list.length || reduce) return;
    const probe = list[0];
    const prev = probe.style.color;
    probe.style.color = "var(--accent)";
    const accent = getComputedStyle(probe).color;
    probe.style.color = prev;
    const white = getComputedStyle(probe).color;
    const stagger = Math.min(0.045, 1.2 / list.length);
    const animations = list.map((el, i) =>
      el.animate(
        [
          { opacity: 0, color: accent },
          { opacity: 1, color: accent, offset: 0.4 },
          { opacity: 1, color: white },
        ],
        { duration: 800, delay: (introDelay + 0.2 + i * stagger) * 1000, easing: "cubic-bezier(0.45, 0, 0.55, 1)", fill: "backwards" },
      ),
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [title, introDelay, reduce]);

  let charIndex = 0;

  return (
    <section aria-label={ariaLabel ?? title} className={`relative z-[1] min-h-[90svh] bg-deep py-[var(--section-space)] text-deep-foreground pt-[clamp(7rem,12svh,9rem)] ${className}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-[clamp(2rem,4vw,4rem)]">
        <div className="flex flex-col items-start text-left lg:col-span-7">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay }}
            className="mb-[clamp(0.75rem,1.4vw,1.25rem)] flex items-center gap-[0.625rem]"
          >
            <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-deep-foreground/80">
              Full-Service Management
            </p>
          </motion.div>

          <h1 aria-label={title} className="max-w-[14em] text-[length:min(var(--text-display),9.5vw)] leading-[0.98] tracking-[-0.035em] text-balance font-heading font-normal">
            {words.map((word, w) => (
              <div key={w} aria-hidden="true" className="inline">
                {w > 0 && " "}
                <div className="inline-block whitespace-nowrap">
                  {Array.from(word).map((char) => {
                    const i = charIndex++;
                    return (
                      <div key={i} ref={(el) => void (chars.current[i] = el)} className="inline">
                        {char}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </h1>

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: after }}
              className="mt-[clamp(1rem,2vw,1.75rem)] max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-deep-foreground/75"
            >
              {description}
            </motion.p>
          )}

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EXPO_OUT, delay: after + 0.1 }}
            className="mt-[clamp(1.5rem,2.6vw,2.5rem)] flex w-full flex-col gap-[0.75rem] sm:w-auto sm:flex-row sm:items-center"
          >
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary min-h-[3.25rem] px-[clamp(1.5rem,3vw,2.5rem)] tracking-[0.12375rem]">
                <p className="btn-label">{primaryButton.text}</p>
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary min-h-[3.25rem] bg-background/10 border border-deep-foreground/15 px-[clamp(1.5rem,3vw,2.5rem)] tracking-[0.12375rem] text-deep-foreground hover:text-accent">
                <p className="btn-label">{secondaryButton.text}</p>
              </a>
            )}
          </motion.div>
        </div>

        <div className="mt-[clamp(2rem,4vw,3.5rem)] lg:col-span-5 lg:mt-0">
          <TerminalReveal delay={after + 0.15}>
            <TerminalNotch top={{ size: 0.6, from: 1, to: -1 }} depth={12} radius={10} cornerRadius={14} className="w-full">
              <div className="relative isolate flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-deep-foreground/5 border border-deep-foreground/15 p-[clamp(1.5rem,3vw,2.25rem)] backdrop-blur-md text-deep-foreground">
                <div className="flex items-center justify-between border-b border-deep-foreground/15 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-accent animate-pulse" />
                    <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                      Live Operations Dispatch
                    </span>
                  </div>
                  <span className="font-mono text-xs text-deep-foreground/50">HOSTLINE OS</span>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-deep-foreground/60 block mb-1">
                      Management Fee Model
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-[clamp(2.5rem,5vw,4rem)] font-mono font-bold leading-none text-accent">
                        {readoutValue}
                      </span>
                      <span className="text-2xl font-mono text-accent">{readoutUnit}</span>
                    </div>
                  </div>
                  <span className="rounded bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent uppercase font-semibold border border-accent/20">
                    Flat Cut
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-deep-foreground/70">
                  {readoutCaption}
                </p>

                <div className="mt-6 space-y-2.5 border-t border-deep-foreground/15 pt-5">
                  <div className="flex items-center justify-between font-mono text-xs bg-deep-foreground/5 p-2.5 rounded border border-deep-foreground/10">
                    <span className="text-deep-foreground/80 flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-accent" />
                      Front Doorbell Rung
                    </span>
                    <span className="text-accent font-semibold">Checked In (2m ago)</span>
                  </div>
                  <div className="flex items-center justify-between font-mono text-xs bg-deep-foreground/5 p-2.5 rounded border border-deep-foreground/10">
                    <span className="text-deep-foreground/80 flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-accent" />
                      Local Cleaning Dispatch
                    </span>
                    <span className="text-accent font-semibold">Verified (48m ago)</span>
                  </div>
                </div>
              </div>
            </TerminalNotch>
          </TerminalReveal>
        </div>
      </div>
    </section>
  );
}
