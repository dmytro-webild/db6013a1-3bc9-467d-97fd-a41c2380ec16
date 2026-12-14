"use client";

import { motion, useReducedMotion } from "motion/react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import TerminalReveal from "@/components/kit/TerminalReveal";
import TerminalNotch from "@/components/kit/TerminalNotch";
import Media from "@/components/kit/Media";

type FieldItem = {
  title?: string;
  readout?: string;
  imageSrc: string;
  imageAlt?: string;
};

type GalleryFieldRailProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: FieldItem[];
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function GalleryFieldRail({
  tag = "Property Showcase",
  title = "Residences Under Automated Management",
  description = "Every property in our portfolio receives 100% operational management, vetted local contractor routing, and real-time owner notifications.",
  items = [],
  ariaLabel,
  className = "",
}: GalleryFieldRailProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] bg-deep text-deep-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)] flex flex-col">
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
            className="max-w-[18em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] font-heading font-normal"
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-deep-foreground/75">
              {description}
            </p>
          )}
        </div>

        <ul className="mt-[clamp(3rem,6vw,5rem)] grid gap-[var(--gap)] grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.li
              key={`${index}-${item.title}`}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "" }}
              transition={{ duration: 0.8, ease: EXPO_OUT, delay: index * 0.08 }}
              className="min-w-0 flex flex-col"
            >
              <article className="kit-card flex h-full flex-col p-[clamp(1.25rem,2vw,1.75rem)] bg-deep-foreground/5 border border-deep-foreground/15 rounded-[var(--radius-card)]">
                <TerminalReveal delay={0.1 + index * 0.05} className="w-full">
                  <TerminalNotch top={{ size: 0.5, from: 1, to: -1 }} depth={12} radius={8} cornerRadius={12} className="aspect-[16/10] w-full">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.title ?? "Residence"}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </TerminalNotch>
                </TerminalReveal>

                <div className="mt-5 flex flex-col grow">
                  {item.readout && (
                    <div className="mb-2">
                      <span className="inline-block font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent bg-accent/15 px-2.5 py-0.5 rounded">
                        {item.readout}
                      </span>
                    </div>
                  )}
                  <h3 className="text-[length:var(--text-h3)] font-heading font-normal leading-[1.25] tracking-[-0.02em] text-deep-foreground">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-6 pt-4 border-t border-deep-foreground/15">
                  <a href="#contact" className="btn-secondary min-h-[2.75rem] w-full bg-background text-foreground hover:text-accent">
                    <p className="btn-label">Inquire Management</p>
                  </a>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
