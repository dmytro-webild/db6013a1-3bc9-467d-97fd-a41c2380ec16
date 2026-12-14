"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import TerminalNotch from "@/components/kit/TerminalNotch";

type FooterLink = { text: string; href?: string };
type FooterColumn = { title?: string; links: FooterLink[] };

type FooterFieldWordmarkProps = {
  brand?: string;
  offices?: string[];
  columns?: FooterColumn[];
  copyright?: string;
  backToTop?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

export default function FooterFieldWordmark({
  brand = "HOSTLINE",
  offices = ["Miami, Florida", "Aspen, Colorado", "Lake Geneva, Wisconsin"],
  columns = [
    {
      title: "Services",
      links: [
        { text: "Local Vendor Routing", href: "#services" },
        { text: "Smart Lock & Ring", href: "#live-demo" },
        { text: "50-Point Turnover Clean", href: "#services" },
      ],
    },
    {
      title: "Model",
      links: [
        { text: "24% Cut Structure", href: "#pricing" },
        { text: "Owner Mobile Feed", href: "#live-demo" },
        { text: "Hands-Off Guarantee", href: "#pricing" },
      ],
    },
    {
      title: "Company",
      links: [
        { text: "Residences Portfolio", href: "#gallery" },
        { text: "How It Works", href: "#process" },
        { text: "Onboard Property", href: "#contact" },
      ],
    },
  ],
  copyright = "© 2026 HOSTLINE Management. All rights reserved.",
  ariaLabel,
  className = "",
}: FooterFieldWordmarkProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);

  const mappedColumns = columns.map((col) => ({
    title: col.title ?? "Links",
    links: col.links.map((l) => ({ text: l.text, href: l.href ?? "#" })),
  }));

  const socials = offices.map((office) => ({ text: office, href: "#" }));

  return (
    <footer ref={ref} aria-label={ariaLabel ?? `${brand} footer`} className={`relative z-[2] -mt-[1.25rem] text-deep-foreground lg:-mt-[2.5rem] ${className}`}>
      <TerminalNotch top={{ from: 1, to: -1 }} className="overflow-hidden bg-deep">
        <motion.div style={reduce ? undefined : ({ y } as MotionStyle)} className="mx-auto w-[var(--container)] pb-[clamp(1.5rem,3vw,2.5rem)] pt-[calc(var(--section-space)+2.5rem)]">
          <div className="grid gap-[clamp(3rem,6vw,4rem)] lg:grid-cols-12 lg:gap-x-[var(--gap)]">
            <div className="flex min-w-0 flex-col items-start gap-[clamp(1.5rem,3vw,2.5rem)] lg:col-span-4">
              <a href="#" className="block max-w-full">
                <p className="text-[length:var(--text-h3)] font-mono font-semibold leading-none tracking-[-0.03em] text-deep-foreground">{brand}</p>
              </a>
              <p className="max-w-[20rem] text-pretty text-[length:var(--text-small)] leading-[1.45] text-deep-foreground/70">
                Full-service property management routing for luxury short-term rental owners. We dispatch local cleaners and repair crews for a simple 24% revenue cut.
              </p>
            </div>

            {(mappedColumns.length > 0 || socials.length > 0) && (
              <div className="grid min-w-0 grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2.5rem,5vw,3rem)] sm:grid-cols-3 lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-6">
                {mappedColumns.map((column, i) => (
                  <nav key={`${i}-${column.title}`} aria-label={column.title} className="min-w-0">
                    <p className="font-mono text-[0.6875rem] font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-deep-foreground/60">{column.title}</p>
                    <ul className="mt-[clamp(1.5rem,3vw,2.25rem)] flex flex-col gap-[0.6rem]">
                      {column.links.map((link, j) => (
                        <li key={`${j}-${link.text}`}>
                          <a href={link.href} className="text-[length:var(--text-body-lg)] leading-[1.3] [overflow-wrap:anywhere] transition-colors duration-300 text-deep-foreground hover:text-accent">
                            {link.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ))}
                {socials.length > 0 && (
                  <nav aria-label="Locations & Operations" className="col-span-2 min-w-0 sm:col-span-1">
                    <p className="font-mono text-[0.6875rem] font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-deep-foreground/60 mb-[clamp(1.5rem,3vw,2.25rem)]">Markets</p>
                    <ul className="flex flex-wrap gap-x-[1.25rem] gap-y-[0.75rem] sm:flex-col">
                      {socials.map((social, i) => (
                        <li key={`${i}-${social.text}`}>
                          <span className="font-mono text-[length:var(--text-small)] text-deep-foreground/80">
                            {social.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </div>
            )}
          </div>

          {copyright && (
            <div className="mt-[clamp(4rem,9vw,7rem)] flex flex-col gap-[0.5rem] sm:flex-row sm:items-end sm:justify-between sm:gap-[var(--gap)] border-t border-deep-foreground/15 pt-6">
              <p className="font-mono text-[length:var(--text-small)] leading-[1.6] text-deep-foreground/60">{copyright}</p>
              <a href="#hero" className="btn-link text-deep-foreground hover:text-accent">
                Back to top ↑
              </a>
            </div>
          )}
        </motion.div>
      </TerminalNotch>
    </footer>
  );
}
