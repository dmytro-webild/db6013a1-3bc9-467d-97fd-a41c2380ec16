import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import CornerTicks from "@/components/kit/CornerTicks";
import ParticleBlock from "@/components/kit/ParticleBlock";
import { useKitMotion } from "@/components/kit/kitMotion";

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

const Chevron = ({ tone }: { tone: string }) => (
  <div aria-hidden="true" className={cn("grid size-[1.25rem] shrink-0 place-items-center rounded-[0.25rem]", tone)}>
    <svg viewBox="0 0 12 12" className="size-[0.625rem]" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  </div>
);

const CtaParticleRock = ({
  label,
  title = "Turn Field Data Into Land Decisions",
  description = "One site visit sets up the sensors. Your first report lands within a month.",
  primaryButton = { text: "Book a site visit", href: "#contact" },
  secondaryButton = { text: "See a sample report", href: "#" },
  ariaLabel,
  className,
}: CtaParticleRockProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const cardIn = useInView(cardRef, { once: true, amount: 0.15 });

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative z-[1] bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div ref={cardRef} className="relative p-[0.5rem]">
          <CornerTicks show={cardIn} />
          <motion.div
            initial={reduce ? false : { clipPath: "inset(12% 6% 12% 6% round var(--radius-card))" }}
            animate={cardIn || reduce ? { clipPath: "inset(0% 0% 0% 0% round var(--radius-card))" } : undefined}
            transition={{ duration: kit.slow, ease: kit.ease }}
            className="relative flex min-h-[36rem] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-[color-mix(in_oklab,var(--deep),black_60%)] text-deep-foreground [--foreground:var(--deep-foreground)] [--primary-foreground:var(--deep)] [--primary:var(--deep-foreground)] lg:min-h-[34rem]"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_70%_40%,color-mix(in_oklab,var(--deep),var(--accent)_8%)_0%,transparent_100%)]" />
            <ParticleBlock role="ambient" className="absolute inset-0" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--deep),black_60%)_0%,color-mix(in_oklab,color-mix(in_oklab,var(--deep),black_60%)_80%,transparent)_35%,transparent_75%)] lg:bg-[linear-gradient(to_right,color-mix(in_oklab,var(--deep),black_60%)_0%,color-mix(in_oklab,color-mix(in_oklab,var(--deep),black_60%)_80%,transparent)_30%,transparent_72%)]" />
            <div className="relative flex flex-col items-start justify-end px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(1.75rem,4vw,3.5rem)] lg:max-w-[44rem]">
              {label && (
                <motion.p
                  initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                  animate={cardIn || reduce ? { clipPath: "inset(0 0% 0 0)" } : undefined}
                  transition={{ duration: 0.4, ease: kit.ease, delay: 0.2 }}
                  className="mb-[1.25rem] rounded-[var(--radius)] bg-accent px-[0.5rem] py-[0.3125rem] font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground"
                >
                  {label}
                </motion.p>
              )}
              <div className="-mb-[0.15em] overflow-hidden pb-[0.15em]">
                <motion.h2
                  initial={reduce ? false : { y: "105%" }}
                  animate={cardIn || reduce ? { y: "0%" } : undefined}
                  transition={{ duration: kit.slow, ease: kit.ease, delay: 0.25 }}
                  className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]"
                >
                  {title}
                </motion.h2>
              </div>
              {description && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={cardIn || reduce ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
                  className="mt-[1.25rem] max-w-[30em] text-pretty text-[length:var(--text-body)] leading-[1.45] text-deep-foreground/70"
                >
                  {description}
                </motion.p>
              )}
              {(primaryButton || secondaryButton) && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={cardIn || reduce ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.35 }}
                  className="mt-[clamp(1.5rem,3vw,2.5rem)] flex w-full flex-col items-stretch gap-[0.75rem] sm:w-auto sm:flex-row sm:items-center"
                >
                  {primaryButton && (
                    <a href={primaryButton.href} className="btn-primary">
                      <p className="btn-label">{primaryButton.text}</p>
                      <Chevron tone="bg-deep text-deep-foreground" />
                    </a>
                  )}
                  {secondaryButton && (
                    <a href={secondaryButton.href} className="btn-secondary">
                      <p className="btn-label">{secondaryButton.text}</p>
                      <Chevron tone="bg-accent text-accent-foreground" />
                    </a>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CtaParticleRock;
