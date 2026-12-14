"use client";

import { motion, useReducedMotion } from "motion/react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

type Plan = {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features?: string[];
  button?: { text: string; href: string };
};

type PricingReadoutPlansProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");
const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function PricingReadoutPlans({
  tag = "Management Model",
  title = "Transparent 24% Cut. Zero Overhead For Owners.",
  description = "We take a flat 24% management cut of rental income paid by the home owner. We handle 100% of the work so you get completely passive returns.",
  items = [],
  ariaLabel,
  className = "",
}: PricingReadoutPlansProps) {
  const reduce = useReducedMotion();
  const count = items.length;
  const cols = count === 1 ? "lg:mx-auto lg:max-w-[36rem]" : count === 2 ? "lg:grid-cols-2 lg:max-w-[58rem] lg:mx-auto" : "lg:grid-cols-3";

  return (
    <section aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] bg-background text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          {tag && <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">{tag}</p>}
          <TerminalTitleSweep
            text={title}
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[18em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] font-heading font-normal"
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground">{description}</p>
          )}
        </div>

        <ul className={`mt-[clamp(3rem,6vw,5rem)] grid gap-[var(--gap)] ${cols}`}>
          {items.map((plan, index) => (
            <motion.li
              key={`${index}-${plan.name}`}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "" }}
              transition={{ duration: 0.8, ease: EXPO_OUT, delay: index * 0.1 }}
              className="min-w-0 flex"
            >
              <article className="kit-card flex h-full w-full flex-col p-[clamp(1.5rem,2.8vw,2.5rem)] bg-card border border-border rounded-[var(--radius-card)]">
                <div className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
                  <p aria-hidden="true" className="inline">{pad(index + 1)}</p>{" • "}
                  <p className="inline">{plan.name}</p>
                </div>

                <h3 className="mt-[clamp(1.25rem,2vw,1.75rem)] text-[length:var(--text-h3)] leading-[1.3] font-heading font-normal">
                  {plan.name}
                </h3>

                {plan.description && (
                  <p className="mt-[clamp(0.75rem,1.4vw,1.25rem)] text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground">
                    {plan.description}
                  </p>
                )}

                <div className="mt-[clamp(1.5rem,2.4vw,2.25rem)] flex min-w-0 flex-col gap-1 border-y border-border/60 py-4">
                  <p className="whitespace-nowrap text-[length:var(--text-h1)] leading-none tracking-[-0.04em] font-mono font-bold text-accent">
                    {plan.price}
                  </p>
                  {plan.period && (
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {plan.period}
                    </p>
                  )}
                </div>

                {plan.features && plan.features.length > 0 && (
                  <ul className="mt-[clamp(1.5rem,2.4vw,2.25rem)] flex flex-col gap-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={`${featureIndex}-${feature}`} className="flex items-baseline gap-3">
                        <div aria-hidden="true" className="size-[0.4rem] shrink-0 translate-y-[-0.1em] rounded-full bg-accent" />
                        <p className="min-w-0 text-[length:var(--text-body)] leading-[1.4] text-foreground">{feature}</p>
                      </li>
                    ))}
                  </ul>
                )}

                {plan.button && (
                  <div className="mt-auto pt-[clamp(1.75rem,2.4vw,2.5rem)]">
                    <a href={plan.button.href} className="btn-primary min-h-[3.5rem] w-full tracking-[0.12375rem]">
                      <p className="btn-label">{plan.button.text}</p>
                    </a>
                  </div>
                )}
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
