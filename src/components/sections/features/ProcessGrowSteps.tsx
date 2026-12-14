"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Step = { title: string; description?: string };

type ProcessGrowStepsProps = {
  tag?: string;
  title?: string;
  serifTitle?: string;
  description?: string;
  items?: Step[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Step[] = [
  {
    title: "01 Onboard & Inspect: We audit your property and connect it to our automated vendor routing network."
  },
  {
    title: "02 Dispatch Local Teams: We route housecleaning and repairs to top-rated local cleaners and licensed contractors."
  },
  {
    title: "03 Live Phone Notifications: Track your property on your phone when doorbells ring, repairs finish, or guests check in."
  },
  {
    title: "04 Effortless Earnings: Enjoy passive rental income. We take our 24% cut and deposit your revenue stress-free."
  }
];

const FLIGHT_PATH = "M20 380 C140 360 200 250 300 230 C420 206 430 330 540 300 C660 268 640 120 760 96 C860 76 930 130 980 40";

export default function ProcessGrowSteps({
  tag = "Simple 4-Step Process",
  title = "How We Do All The Work For You",
  serifTitle,
  description = "From onboarding to live notification dispatch, Hostline manages every operational detail so home owners receive passive income.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className = "",
}: ProcessGrowStepsProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const steps = items.slice(0, 8).map((item) => {
    const raw = item.title;
    const parts = raw.split(":");
    const headline = parts.length > 1 ? parts[0].trim() : raw;
    const desc = parts.length > 1 ? parts.slice(1).join(":").trim() : item.description ?? "";
    return { title: headline, description: desc };
  });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const draw = useTransform(scrollYProgress, [0.1, 0.75], reduce ? [1, 1] : [0, 1]);

  return (
    <section ref={ref} aria-label={ariaLabel ?? title} className={cn("relative bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 420"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-[12%] h-[76%] w-full stroke-accent opacity-[0.2]"
      >
        <motion.path d={FLIGHT_PATH} strokeWidth={14} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: draw }} />
      </svg>
      <div className="relative mx-auto w-[var(--container)]">
        {(title || serifTitle || description) && (
          <div className="mb-[clamp(3rem,7vw,6rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              {tag && <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] opacity-60 mb-2">{tag}</p>}
              <JetexTitle heavy={title} serif={serifTitle} />
            </div>
            {description && (
              <p className="max-w-[24em] text-pretty text-[length:var(--text-body)] leading-[1.45] opacity-75 [overflow-wrap:anywhere]">{description}</p>
            )}
          </div>
        )}
        <ol className="flex flex-col">
          {steps.map((step, i) => (
            <li key={i} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-[var(--gap)] gap-y-3 py-[clamp(1.5rem,3vw,2.25rem)] lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)_minmax(0,4fr)] lg:items-baseline">
              <motion.div
                aria-hidden="true"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: kit.slow, ease: kit.easeInOut, delay: i * 0.08 }}
                className="absolute inset-x-0 top-0 h-px origin-left bg-current opacity-25"
              />
              <p aria-hidden="true" className="font-serif text-[length:var(--text-h3)] italic leading-none text-accent">{String(i + 1).padStart(2, "0")}</p>
              <JetexTitle as="h3" heavy={step.title} delay={0.1 + i * 0.08} className="text-[length:var(--text-h2)]" />
              {step.description && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 + i * 0.08 }}
                  className="col-start-2 max-w-[26em] text-pretty text-[length:var(--text-body)] leading-[1.45] opacity-75 [overflow-wrap:anywhere] lg:col-start-3"
                >
                  {step.description}
                </motion.p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
