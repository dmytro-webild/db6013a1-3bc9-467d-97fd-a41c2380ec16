"use client";

import { useEffect, useRef } from "react";
import { easeOut, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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
  imageSrc?: string;
  imageAlt?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const MarqueeRow = ({ text, serif, reverse, still }: { text: string; serif: boolean; reverse: boolean; still: boolean }) => (
  <motion.div
    animate={still ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
    transition={{ duration: 46, ease: "linear", repeat: Infinity }}
    className="flex w-max will-change-transform"
  >
    {Array.from({ length: 4 }, (_, i) => (
      <p
        key={i}
        className={cn(
          "shrink-0 whitespace-nowrap pr-[0.35em] uppercase leading-[0.92] tracking-[-0.01em]",
          serif ? "font-serif font-normal text-muted-foreground" : "font-sans font-[800] text-foreground [font-stretch:78%]",
        )}
      >
        {text} ·
      </p>
    ))}
  </motion.div>
);

export default function HeroParticleIsland({
  title = "We Route The Work. You Enjoy The Returns.",
  description = "Hostline dispatches top-rated local cleaners and repair crews for your home. We manage 100% of operations for a simple 24% cut, keeping you informed with live phone alerts for doorbells, fixes, and turnovers.",
  primaryButton = { text: "See Live Phone Demo", href: "#live-demo" },
  secondaryButton = { text: "Explore Residences", href: "#gallery" },
  readoutValue = 24,
  readoutUnit = "%",
  readoutCaption = "Flat revenue cut paid by home owners for full operational handling",
  imageSrc = "https://img.b2bpic.net/free-photo/serious-executive-female-secretary-talking-business-cafeteria_1262-12460.jpg",
  imageAlt = "Serious executive and female secretary talking in business cafeteria",
  introDelay = 0.2,
  ariaLabel,
  className = "",
}: HeroParticleIslandProps) {
  const reduce = useReducedMotion() ?? false;
  const track = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const still = useMotionValue(0);
  const progress = reduce ? still : scrollYProgress;
  const desktop = useMotionValue(1);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 880px)");
    const sync = () => desktop.set(mq.matches ? 1 : 0);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [desktop]);

  const shrink = useTransform(progress, (v) => easeOut(clamp01(v / 0.85)));
  const scale = useTransform([shrink, desktop], ([s, d]: number[]) => 1 - s * (d ? 0.66 : 0.28));
  const crop = useTransform([shrink, desktop], ([s, d]: number[]) => s * (d ? 0 : 26));
  const clip = useMotionTemplate`inset(${crop}% 0% ${crop}% 0%)`;
  const shade = useTransform(progress, (v) => 1 - clamp01(v / 0.4));
  const contentOpacity = useTransform(progress, (v) => 1 - clamp01(v / 0.18));
  const contentY = useTransform(progress, (v) => `${clamp01(v / 0.18) * -3}rem`);
  const contentEvents = useTransform(contentOpacity, (v) => (v < 0.05 ? "none" : "auto"));
  const rowsOpacity = useTransform(progress, (v) => clamp01((v - 0.08) / 0.3));
  const drift = useTransform(progress, [0, 1], ["0%", "-12%"]);
  const driftBack = useTransform(progress, [0, 1], ["-12%", "0%"]);

  const marqueeRows = ["HOSTLINE MANAGEMENT", `${readoutValue}${readoutUnit} REVENUE CUT`].filter(Boolean);

  return (
    <section ref={track} aria-label={ariaLabel ?? title} className={cn("relative text-foreground", reduce ? "h-svh" : "h-[170svh]", className)}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {marqueeRows.length > 0 && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: reduce ? 0 : rowsOpacity }}
            className="absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 flex-col gap-[0.12em] text-[length:min(calc(var(--text-display)*1.05),15svh)] lg:text-[length:min(calc(var(--text-display)*1.35),17svh)]"
          >
            <motion.div style={{ x: drift }}>
              <MarqueeRow text={marqueeRows[0]} serif reverse={false} still={reduce} />
            </motion.div>
            <motion.div style={{ x: driftBack }}>
              <MarqueeRow text={marqueeRows[1] ?? marqueeRows[0]} serif={false} reverse still={reduce} />
            </motion.div>
          </motion.div>
        )}

        <motion.div style={{ scale, clipPath: clip }} className="absolute inset-0 z-10 origin-center overflow-hidden will-change-transform">
          <MotionMedia
            src={imageSrc}
            alt={imageAlt}
            decoding="async"
            initial={reduce ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: EXPO_OUT, delay: introDelay }}
            className="absolute inset-0 size-full object-cover object-[50%_30%]"
          />
          <motion.div aria-hidden="true" style={{ opacity: shade }} className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
        </motion.div>

        <motion.div
          style={{ opacity: contentOpacity, y: contentY, pointerEvents: contentEvents }}
          className="absolute inset-x-0 bottom-0 z-20 pb-[clamp(2.5rem,6svh,4.5rem)] text-white"
        >
          <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,2.5rem)] lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 lg:max-w-[65%]">
              <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={introDelay + 0.1} inViewMargin="0px" className="mb-[clamp(0.75rem,1.5vw,1.25rem)] w-fit max-w-full">
                <p className="text-[length:var(--text-label)] font-medium uppercase leading-[1.2] tracking-[var(--label-tracking)] text-white/80">
                  {readoutValue}{readoutUnit} Flat Revenue Cut · {readoutCaption}
                </p>
              </ColorBlockReveal>

              <JetexTitle as="h1" heavy={title} delay={introDelay + 0.25} inViewMargin="0px" className="text-balance text-[length:calc(var(--text-display)*1.1)] leading-[0.88]" />

              {description && (
                <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={introDelay + 0.4} inViewMargin="0px" className="mt-[clamp(0.75rem,1.5vw,1.25rem)] w-fit max-w-full pb-[0.1em]">
                  <p className="text-balance font-serif text-[length:var(--text-body-lg)] font-normal italic leading-[1.3] text-white/90 max-w-[34rem]">
                    {description}
                  </p>
                </ColorBlockReveal>
              )}
            </div>

            {(primaryButton || secondaryButton) && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.5 }}
                className="flex flex-wrap items-center gap-3 lg:shrink-0 lg:pb-[0.4rem]"
              >
                {primaryButton && (
                  <div className="flex">
                    <CharacterStaggerButton unstyled text={primaryButton.text} href={primaryButton.href} className="btn-primary min-h-[3.25rem] px-6" />
                  </div>
                )}
                {secondaryButton && (
                  <div className="flex">
                    <CharacterStaggerButton unstyled text={secondaryButton.text} href={secondaryButton.href} className="btn-secondary min-h-[3.25rem] px-6 text-white border-white/30" />
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
