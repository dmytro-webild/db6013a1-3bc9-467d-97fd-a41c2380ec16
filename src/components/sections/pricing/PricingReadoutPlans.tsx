"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Plan = {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features?: string[];
  featured?: boolean;
  badge?: string;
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

const DEFAULT_ITEMS: Plan[] = [
  {
    name: "Standard Property",
    price: "24%",
    period: "cut of rental earnings",
    description: "Home owners pay a simple 24% fee for full-service vendor routing and operation management.",
    features: [
      "Local cleaning & turnover dispatch",
      "Contractor repair routing (plumbers, handymen)",
      "Live phone notifications for all events",
      "Ring doorbell & smart entry integration",
      "24/7 guest communications & pricing"
    ],
    button: {
      text: "Get Started",
      href: "#contact"
    }
  },
  {
    name: "Luxury Estate",
    price: "24%",
    period: "cut of rental earnings",
    description: "Tailored management routing for high-value luxury residences and multi-home portfolios.",
    featured: true,
    badge: "Full Portfolio",
    features: [
      "Bespoke vendor SLA & priority dispatch",
      "Dedicated account manager",
      "Custom owner portal & financial reports",
      "Full operational coverage & ring monitoring"
    ],
    button: {
      text: "Request Consultation",
      href: "#contact"
    }
  }
];

const columns = (count: number) => {
  if (count <= 1) return "grid-cols-1 max-w-[28rem]";
  if (count === 2) return "grid-cols-1 lg:grid-cols-2 max-w-[56rem]";
  if (count === 3) return "grid-cols-1 lg:grid-cols-3";
  return "grid-cols-1 lg:grid-cols-2 xl:grid-cols-4";
};

export default function PricingReadoutPlans({
  tag = "Management Model",
  title = "Transparent 24% Cut. Zero Overhead For Owners.",
  description = "We take a flat 24% management cut of rental income paid by the home owner. We handle 100% of the work so you get completely passive returns.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className = "",
}: PricingReadoutPlansProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const list = items.slice(0, 4);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-[clamp(1rem,2vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <div>
            {tag && <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] opacity-60 mb-2">{tag}</p>}
            <JetexTitle heavy={title} />
          </div>
          {description && <p className="max-w-[24rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{description}</p>}
        </div>

        <ul className={cn("grid gap-[var(--gap)] mx-auto", columns(list.length))}>
          {list.map((tier, index) => (
            <li key={index} className="min-w-0">
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-current"
                delay={index * 0.1}
                className="h-full rounded-[var(--radius-card)]"
                contentClassName="kit-card flex h-full flex-col gap-[clamp(1.25rem,2vw,1.75rem)] overflow-hidden p-[clamp(1.25rem,2.5vw,2.25rem)] [container-type:inline-size]"
              >
                <motion.div
                  aria-hidden="true"
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: kit.slow, ease: kit.easeInOut, delay: index * 0.1 }}
                  className={cn("absolute inset-x-0 top-0 origin-left bg-current", tier.featured ? "h-[2px] opacity-90 text-accent" : "h-px opacity-25")}
                />
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-70 font-mono">{tier.name}</p>
                  {tier.badge && <p className="font-serif text-[length:var(--text-body)] italic leading-none opacity-80 text-accent">{tier.badge}</p>}
                </div>
                <div className="flex flex-col gap-1">
                  <JetexTitle as="p" heavy={tier.price} delay={0.15 + index * 0.1} className="whitespace-nowrap text-[length:clamp(2.5rem,1.8rem+2.6vw,4.25rem)] font-extrabold uppercase tracking-[var(--heading-tracking)] text-accent" />
                  {tier.period && <p className="text-[length:var(--text-small)] font-mono opacity-60">{tier.period}</p>}
                </div>
                {tier.description && <p className="font-serif text-[length:var(--text-body-lg)] leading-[1.3] opacity-85">{tier.description}</p>}
                {tier.features && tier.features.length > 0 && (
                  <ul className="flex flex-col mt-2">
                    {tier.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={reduce ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.8 }}
                        transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 + index * 0.1 + featureIndex * 0.04 }}
                        className="border-t border-current/10 py-3 flex items-start gap-2"
                      >
                        <span className="size-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        <p className="text-[length:var(--text-body)] leading-[1.4] [overflow-wrap:anywhere]">{feature}</p>
                      </motion.li>
                    ))}
                  </ul>
                )}
                {tier.button && (
                  <div className="mt-auto pt-4">
                    <CharacterStaggerButton unstyled text={tier.button.text} href={tier.button.href} className={cn("w-full min-h-[3rem]", tier.featured ? "btn-primary" : "btn-secondary")} />
                  </div>
                )}
              </ColorBlockReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
