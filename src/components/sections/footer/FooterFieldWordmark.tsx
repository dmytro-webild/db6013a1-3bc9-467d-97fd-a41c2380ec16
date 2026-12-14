"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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

const SIGNATURE =
  "M8 86 C  S 30 96 44 88 S 78 20 92 14 S 70 92 84 86 S  S  S  S  S  S  S ";

export default function FooterFieldWordmark({
  brand = "HOSTLINE",
  offices = ["Miami, Florida", "Aspen, Colorado", "Lake Geneva, Wisconsin"],
  columns = [
    {
      title: "Company",
      links: [
        { text: "About Us", href: "#hero" },
        { text: "Services", href: "#services" },
        { text: "Portfolio", href: "#gallery" }
      ]
    },
    {
      title: "Management",
      links: [
        { text: "Property Oversight", href: "#services" },
        { text: "Revenue Strategy", href: "#pricing" },
        { text: "Launch Timeline", href: "#process" }
      ]
    },
    {
      title: "Owners",
      links: [
        { text: "Revenue Estimator", href: "#pricing" },
        { text: "Private Consultation", href: "#contact" }
      ]
    }
  ],
  copyright = "© 2026 HOSTLINE Management. All rights reserved.",
  backToTop = "Back to top",
  imageSrc = "https://img.b2bpic.net/free-photo/view-luxurious-villa-with-modern-architectural-design_23-2151694153.jpg?_wi=2",
  imageAlt = "Luxurious modern waterfront estate managed by HOSTLINE",
  ariaLabel,
  className = "",
}: FooterFieldWordmarkProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const allLinks = columns.flatMap((c) => c.links.map((l) => ({ label: l.text, href: l.href })));
  const pages = allLinks.slice(0, 4);
  const socials = offices.map((o) => ({ label: o, href: "#" }));

  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={cn("relative bg-secondary px-[0.8125rem] pb-[0.8125rem] pt-[clamp(1rem,3vw,2.5rem)] text-secondary-foreground", className)}>
      <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-deep text-foreground">
        <div aria-hidden="true" className="kit-pattern !absolute">
          <ContourLinesBackground className="text-foreground/10" />
        </div>
        <div className="relative overflow-hidden pb-[clamp(5rem,9vw,7rem)] text-foreground">
          <div className="relative mx-auto flex w-[var(--container)] flex-col items-center pt-[clamp(3.5rem,8vw,6.5rem)]">
            <div className="flex flex-col items-center">
              <JetexTitle heavy={brand} align="center" className="text-[length:var(--text-display)] text-accent" />
              <svg aria-hidden viewBox="0 0 300 100" className="pointer-events-none mt-[clamp(0.5rem,1.5vw,1rem)] w-[clamp(8rem,16vw,13rem)] text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <motion.path
                  d={SIGNATURE}
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.8, ease: kit.ease, delay: 0.3 }}
                />
              </svg>
            </div>

            <div className="relative mt-[clamp(1.5rem,4vw,2.5rem)] grid w-full grid-cols-1 items-end gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] sm:grid-cols-2 lg:grid-cols-[1fr_minmax(0,26rem)_1fr]">
              {pages.length > 0 && (
                <nav aria-label="Quick links" className="relative z-10 flex flex-col items-center gap-3 text-center lg:mb-[clamp(6rem,12vw,10rem)]">
                  <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">Navigation</p>
                  <ul className="flex flex-col items-center gap-2">
                    {pages.map((link, index) => (
                      <li key={index}>
                        <a href={link.href ?? "#"} className="block text-[length:var(--text-body-lg)] font-[number:var(--heading-weight)] uppercase leading-[1.1] transition-opacity duration-[var(--dur-fast)] hover:opacity-60 text-foreground">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {imageSrc && (
                <ColorBlockReveal
                  src={imageSrc}
                  alt={imageAlt}
                  direction="right"
                  colorClassName="bg-current"
                  contentClassName="object-top"
                  className="z-10 col-span-1 row-start-2 mx-auto aspect-[4/5] w-[min(100%,18rem)] [mask-image:radial-gradient(75%_85%_at_50%_45%,black_55%,transparent_100%)] lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:w-full"
                />
              )}

              {socials.length > 0 && (
                <nav aria-label="Markets" className="relative z-10 flex flex-col items-center gap-3 text-center lg:col-start-3 lg:row-start-1 lg:mb-[clamp(6rem,12vw,10rem)]">
                  <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">Markets</p>
                  <ul className="flex flex-col items-center gap-2">
                    {socials.map((social, index) => (
                      <li key={index}>
                        <span className="block text-[length:var(--text-body-lg)] uppercase font-mono leading-[1.1] text-accent">
                          {social.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-[clamp(1rem,2.6vw,2rem)] z-20 flex justify-center">
            <a href="#contact" className="btn-primary">
              <p className="btn-label">Book Consultation</p>
            </a>
          </div>
        </div>

        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 px-[clamp(1rem,2.5vw,2rem)] pb-[clamp(1rem,2.5vw,1.75rem)] border-t border-deep-foreground/15 pt-4">
          <p className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] opacity-60">
            {copyright}
          </p>
          <a href="#hero" className="btn-link text-[length:var(--text-label)] uppercase font-mono">
            {backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
