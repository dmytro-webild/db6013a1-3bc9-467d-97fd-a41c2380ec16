"use client";

import { motion, useReducedMotion } from "motion/react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

type ProcessStep = { title: string };

type ProcessGrowStepsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: ProcessStep[];
  ariaLabel?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProcessGrowSteps({
  tag = "Simple 4-Step Process",
  title = "How We Do All The Work For You",
  description = "From onboarding to live notification dispatch, Hostline manages every operational detail so home owners receive passive income.",
  items = [],
  ariaLabel,
  className = "",
}: ProcessGrowStepsProps) {
  const reduce = useReducedMotion();
  const total = items.length;

  const parsedItems = items.map((item) => {
    const raw = item.title;
    const parts = raw.split(":");
    const headline = parts.length > 1 ? parts[0].trim() : raw;
    const desc = parts.length > 1 ? parts.slice(1).join(":").trim() : "";
    return { title: headline, description: desc };
  });

  return (
    <section aria-label={ariaLabel ?? title} className={`relative z-[1] overflow-clip py-[var(--section-space)] bg-deep text-deep-foreground ${className}`}>
      <div className="relative mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[56rem] flex-col items-center text-center">
          {tag && (
            <div className="flex items-center gap-[0.625rem] mb-2">
              <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-deep-foreground/80">
                {tag}
              </p>
            </div>
          )}
          <TerminalTitleSweep
            text={title}
            final="var(--deep-foreground)"
            className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] font-heading font-normal"
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-deep-foreground/75">
              {description}
            </p>
          )}
        </div>

        <ol className="mt-[clamp(3rem,6vw,4.5rem)] grid gap-[var(--gap)] grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {parsedItems.map((step, index) => (
            <motion.li
              key={`${index}-${step.title}`}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="flex flex-col border-t border-deep-foreground/20 pt-[1.5rem] p-4 bg-deep-foreground/5 rounded-b-xl"
            >
              <div className="flex items-center gap-[0.75rem]">
                <p aria-hidden="true" className="rounded-[0.25rem] bg-accent px-[0.4375rem] py-[0.3125rem] font-mono text-[length:var(--text-label)] font-semibold leading-none tracking-[0.08em] text-accent-foreground">
                  {pad(index + 1)}
                </p>
                <p aria-hidden="true" className="font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-deep-foreground/60">
                  / {pad(total)}
                </p>
              </div>
              <h3 className="mt-[1.25rem] text-balance text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.02em] font-heading font-normal text-deep-foreground">
                {step.title}
              </h3>
              {step.description && (
                <p className="mt-[0.75rem] max-w-[30rem] text-pretty text-[length:var(--text-body)] leading-[1.45] text-deep-foreground/75">
                  {step.description}
                </p>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
