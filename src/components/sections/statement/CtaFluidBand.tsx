import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowRight, Sparkle } from "lucide-react";
import FluidPanel from "@/components/kit/FluidPanel";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type CtaFluidBandProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const CtaFluidBand = ({
  tag = "",
  title = "",
  mutedTitle,
  description = "",
  primaryButton = { text: "", href: "#" },
  secondaryButton = { text: "", href: "#" },
  imageSrc,
  imageAlt,
  ariaLabel,
  className,
}: CtaFluidBandProps) => {
  const reduce = Boolean(useReducedMotion());
  const { ease, base } = useKitMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: base, ease, delay },
  });

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative w-full py-[var(--section-space)] text-white", className)}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 32, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "" }}
        transition={{ duration: 0.9, ease }}
        className="relative mx-auto w-[var(--container)] overflow-hidden rounded-[calc(var(--radius-card)*1.5)]"
      >
        <div className="absolute inset-0">
          <FluidPanel seed={130} lift={0} imageSrc={imageSrc} imageAlt={imageAlt} className="h-full w-full" />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(45%_55%_at_50%_50%,color-mix(in_srgb,black_30%,transparent)_0%,transparent_100%)]" />
        </div>
        <div className="relative mx-auto flex w-full max-w-[44rem] flex-col items-center px-6 py-[clamp(4rem,8vw,7rem)] text-center">
          <motion.div {...rise(0.15)} className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-accent/40 px-3 py-1.5">
            <Sparkle size={12} fill="currentColor" aria-hidden="true" />
            <p className="text-[length:var(--text-small)] leading-none">{tag}</p>
          </motion.div>
          <MutedAccentTitle
            text={title}
            muted={mutedTitle}
            as="h2"
            delay={0.38}
            className="mt-6 max-w-[14ch] text-[length:var(--text-display)] text-white [overflow-wrap:anywhere]"
          />
          {description && (
            <motion.p {...rise(0.28)} className="mt-5 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-white/80">
              {description}
            </motion.p>
          )}
          <motion.div {...rise(0.34)} className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary">
                {primaryButton.text}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className={imageSrc ? "btn-secondary" : "btn-secondary border-white/15 bg-accent text-accent-foreground hover:bg-accent/85 focus-visible:bg-accent/85"}>
                {secondaryButton.text}
              </a>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default CtaFluidBand;
