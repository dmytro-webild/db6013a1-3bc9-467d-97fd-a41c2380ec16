import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import CornerTicks from "@/components/kit/CornerTicks";
import NickhoOdometer from "@/components/kit/NickhoOdometer";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Plan[] = [
  { name: "Field", price: "$480", period: "/ month", description: "For one farm or woodlot up to 200 acres.", features: ["Two sensor masts", "Soil and air readings", "Monthly carbon report"], button: { text: "Start with Field", href: "#contact" } },
  { name: "Estate", price: "$1,250", period: "/ month", description: "For larger holdings with mixed land use.", features: ["Up to eight masts", "30 minute data updates", "Verifier ready reports", "Named field scientist"], button: { text: "Choose Estate", href: "#contact" } },
  { name: "Region", price: "$3,400", period: "/ month", description: "For land trusts and groups of growers.", features: ["Unlimited sites", "Shared regional dashboard", "Credit issuance support", "Quarterly site visits"], button: { text: "Talk to us", href: "#contact" } },
];

const columns = (count: number) => {
  if (count <= 1) return "lg:max-w-[36rem]";
  if (count === 2) return "lg:grid-cols-2";
  if (count === 4) return "lg:grid-cols-2 xl:grid-cols-4";
  return "lg:grid-cols-3";
};

const splitPrice = (price: string) => {
  const match = price.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  return Number.isFinite(Number(match[2].replace(/,/g, ""))) ? { prefix: match[1], value: match[2], suffix: match[3] } : null;
};

const Chevron = () => (
  <svg aria-hidden="true" viewBox="0 0 12 12" className="size-[0.625rem]" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const PricingReadoutPlans = ({ tag = "Plans", title = "Monitoring That Scales With Your Land", items = defaultItems, ariaLabel, className }: PricingReadoutPlansProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const play = useInView(listRef, { once: true, margin: "0px 0px -10% 0px" });
  const words = title ? title.split(/\s+/) : [];
  const list = items.slice(0, 12);

  if (!list.length) return null;

  return (
    <section aria-label={ariaLabel ?? title ?? tag ?? "Plans"} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-[1.25rem]">
          {tag && (
            <motion.p
              initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: kit.ease }}
              className="w-fit whitespace-nowrap rounded-[calc(var(--radius)*0.5)] bg-accent px-[0.375rem] py-[0.25rem] font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground"
            >
              {tag}
            </motion.p>
          )}
          {title && (
            <h2 className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
              <div className="sr-only">{title}</div>
              <div aria-hidden="true" className="contents">
                {words.map((word, i) => (
                  <Fragment key={i}>
                    <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                      <motion.div
                        initial={reduce ? false : { y: "110%" }}
                        whileInView={{ y: "0%" }}
                        viewport={{ once: true }}
                        transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 + i * 0.03 }}
                        className="inline-block"
                      >
                        {word}
                      </motion.div>
                    </div>
                    {i < words.length - 1 && " "}
                  </Fragment>
                ))}
              </div>
            </h2>
          )}
        </div>

        <ul ref={listRef} className={cn("mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-[1.25rem]", columns(list.length))}>
          {list.map((plan, index) => {
            const parts = splitPrice(plan.price);
            const delay = index * 0.08;
            return (
              <li key={index} className="relative flex min-w-0">
                <CornerTicks show={play} delay={delay} className="-m-[0.625rem]" />
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={play || reduce ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.25 + delay }}
                  className="kit-card flex w-full flex-col p-[clamp(1.25rem,2vw,2rem)] [container-type:inline-size]"
                >
                  <p className="w-fit whitespace-nowrap rounded-[calc(var(--radius)*0.5)] bg-accent px-[0.375rem] py-[0.25rem] font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">{plan.name}</p>
                  <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-wrap items-end gap-x-[0.625rem] gap-y-[0.25rem]">
                    {parts ? (
                      <NickhoOdometer
                        value={parts.value}
                        prefix={parts.prefix}
                        suffix={parts.suffix}
                        play={play}
                        duration={0.9}
                        delay={0.35 + delay}
                        className="text-[length:min(var(--text-h1),18cqi)] font-medium tracking-[-0.04em] [font-variant-numeric:tabular-nums]"
                      />
                    ) : (
                      <p className="whitespace-nowrap text-[length:min(var(--text-h1),18cqi)] font-medium leading-[1.1] tracking-[-0.04em]">{plan.price}</p>
                    )}
                    {plan.period && (
                      <motion.p
                        initial={reduce ? false : { opacity: 0 }}
                        animate={play || reduce ? { opacity: 1 } : undefined}
                        transition={{ duration: kit.fast, delay: 0.3 + delay }}
                        className="whitespace-nowrap pb-[0.4em] font-mono text-[length:var(--text-label)] uppercase leading-none text-muted-foreground"
                      >
                        {plan.period}
                      </motion.p>
                    )}
                  </div>
                  {plan.description && <p className="mt-[0.75rem] text-balance text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">{plan.description}</p>}
                  {plan.features && plan.features.length > 0 && (
                    <ol className="mt-[clamp(1.5rem,2.5vw,2rem)] flex flex-col">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="relative flex items-center gap-[1rem] py-[0.75rem]">
                          <motion.div
                            aria-hidden="true"
                            initial={reduce ? false : { scaleX: 0 }}
                            animate={play || reduce ? { scaleX: 1 } : undefined}
                            transition={{ duration: kit.slow, ease: kit.ease, delay: 0.4 + delay + i * 0.08 }}
                            className="absolute inset-x-0 top-0 h-px origin-left bg-border"
                          />
                          <p aria-hidden="true" className="grid size-[2.25rem] shrink-0 place-items-center rounded-full bg-accent text-[length:var(--text-small)] leading-none text-accent-foreground [font-variant-numeric:tabular-nums]">{String(i + 1).padStart(2, "0")}</p>
                          <p className="min-w-0 font-mono text-[length:var(--text-label)] uppercase leading-[1.3] [overflow-wrap:anywhere]">{feature}</p>
                        </li>
                      ))}
                    </ol>
                  )}
                  {plan.button && (
                    <div className="mt-auto pt-[clamp(1.5rem,2.5vw,2rem)]">
                      <a href={plan.button.href} className="btn-secondary w-full justify-between">
                        <p className="btn-label">{plan.button.text}</p>
                        <div aria-hidden="true" className="grid size-[1.25rem] shrink-0 place-items-center rounded-[calc(var(--radius)*0.5)] bg-accent text-accent-foreground">
                          <Chevron />
                        </div>
                      </a>
                    </div>
                  )}
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default PricingReadoutPlans;
