"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ServiceItem = {
  label?: string;
  title: string;
  imageSrc: string;
  imageAlt?: string;
  description?: string;
  href?: string;
  linkText?: string;
};

type ServicesFieldCardsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: ServiceItem[];
  coverImageSrc?: string;
  coverImageAlt?: string;
  caption?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: ServiceItem[] = [
  {
    label: "Vendor Dispatch",
    title: "Local Repairs & Maintenance Routing",
    imageSrc: "https://img.b2bpic.net/free-photo/outdoor-swimming-pool-with-umbrella-chair-lounge-around-there-leisure-travel_74190-7876.jpg?_wi=1",
    imageAlt: "Luxury home outdoor swimming pool and patio area needing regular maintenance",
    description: "We don't use slow internal crews — we dispatch top licensed local plumbers, electricians, and handymen the moment an issue arises, with live repair notifications sent to your phone."
  },
  {
    label: "Housekeeping",
    title: "Vetted Professional Cleaning Teams",
    imageSrc: "https://img.b2bpic.net/free-photo/bedroom-space-apartment-with-grey-wall-two-lamps-cabinets_1262-12240.jpg",
    imageAlt: "Immaculate luxury bedroom suite after turnover cleaning",
    description: "Turnover housekeeping is routed to verified local cleaning companies with strict 50-point quality inspections verified before every guest check-in."
  },
  {
    label: "Smart Alerts",
    title: "Ring Doorbell & Phone Notifications",
    imageSrc: "https://img.b2bpic.net/free-photo/smiling-girl-talking-phone-touching-screen-tablet_1157-1988.jpg",
    imageAlt: "Homeowner receiving live smartphone notifications about property events",
    description: "Get real-time mobile push notifications when the doorbell rings, smart locks unlock, turnover cleaning finishes, or a leaky pipe gets repaired."
  },
  {
    label: "Fee Structure",
    title: "Transparent 24% Revenue Cut",
    imageSrc: "https://img.b2bpic.net/free-photo/businessman-showing-stock-demand-surge-large-display_482257-116045.jpg",
    imageAlt: "Revenue growth graph displaying property owner returns",
    description: "Home owners pay us a simple 24% cut of rental earnings for complete operational management, vendor routing, guest support, and owner app tracking."
  }
];

const columns = (count: number) => {
  if (count <= 1) return "lg:grid-cols-1";
  if (count === 2) return "lg:grid-cols-2";
  if (count === 3) return "lg:grid-cols-3";
  return "lg:grid-cols-4";
};

export default function ServicesFieldCards({
  tag = "Full-Service Routing",
  title = "We Handle The Work. You Get Live Alerts.",
  description = "Hostline routes every task to top-rated local cleaners, licensed contractors, and repair specialists. You sit back while our system keeps your property operating smoothly.",
  items = DEFAULT_ITEMS,
  coverImageSrc = "https://img.b2bpic.net/free-photo/view-hotel-pool_23-2150683435.jpg",
  coverImageAlt = "Luxury estate grounds",
  caption = "Automated 24/7 Operations",
  ariaLabel,
  className = "",
}: ServicesFieldCardsProps) {
  const coverRef = useRef<HTMLDivElement>(null);
  const splitRef = useRef<HTMLDivElement>(null);
  const [splitH, setSplitH] = useState(0);

  useEffect(() => {
    const node = splitRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setSplitH(node.offsetHeight));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const offers = items.slice(0, 4);
  const count = offers.length;

  const { scrollYProgress: enter } = useScroll({ target: coverRef, offset: ["start end", "end end"] });
  const { scrollYProgress: leave } = useScroll({ target: coverRef, offset: ["end end", "end start"] });
  const imageY = useTransform(enter, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "0%"]);
  const depth = useTransform(leave, [0, 1], reduce ? [60, 60] : [40, 80]);
  const bowHeight = useTransform(depth, (d) => `calc(${d}px * var(--bow-k))`);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-secondary text-secondary-foreground", className)}>
      <div
        ref={splitRef}
        style={{ top: `min(0px, 100svh - ${splitH}px)` }}
        className="sticky z-0 flex min-h-svh flex-col overflow-hidden bg-secondary text-secondary-foreground py-[var(--section-space)]"
      >
        <div className="relative mx-auto w-[var(--container)] my-auto">
          {(tag || title || description) && (
            <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-4">
              {tag && <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-60">{tag}</p>}
              <JetexTitle heavy={title} />
              {description && <p className="max-w-[32rem] text-[length:var(--text-body)] opacity-75">{description}</p>}
            </div>
          )}

          <ul className={cn("grid grid-cols-1 gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-[clamp(3rem,8vw,4rem)]", count > 2 && "sm:grid-cols-2", columns(count), count > 1 && "lg:divide-x lg:divide-current/15")}>
            {offers.map((offer, i) => (
              <li key={i} className={cn("flex min-w-0 flex-col items-start gap-[clamp(1.5rem,3vw,2.5rem)] text-left", count === 2 && "lg:flex-row lg:items-end", count === 2 && i === 0 && "lg:pr-[clamp(2rem,5vw,4.5rem)]")}>
                {offer.imageSrc && (
                  <ColorBlockReveal
                    src={offer.imageSrc}
                    alt={offer.imageAlt ?? offer.title}
                    direction="right"
                    colorClassName="bg-current"
                    delay={i * 0.12}
                    contentClassName="object-top"
                    className={cn("aspect-[4/5] w-[min(15rem,100%)] shrink-0 [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%,0_14.4%)]", count === 2 && "lg:w-[clamp(11rem,18vw,17rem)]", count > 2 && "lg:w-[min(15rem,80%)]")}
                  />
                )}
                <div className="flex w-full min-w-0 flex-1 flex-col items-start [container-type:inline-size]">
                  {offer.label && (
                    <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-60 mb-2">
                      {String(i + 1).padStart(2, "0")} · {offer.label}
                    </p>
                  )}
                  <JetexTitle
                    as="h3"
                    heavy={offer.title}
                    delay={0.2 + i * 0.12}
                    className="text-[length:min(var(--text-h2),24cqi)]"
                  />
                  {offer.description && (
                    <motion.p
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: kit.base, ease: kit.ease, delay: 0.4 + i * 0.12 }}
                      className="mt-4 max-w-[19em] text-pretty text-[length:var(--text-body)] leading-[1.45] opacity-75 [overflow-wrap:anywhere]"
                    >
                      {offer.description}
                    </motion.p>
                  )}
                  {offer.href && (
                    <a href={offer.href} className="btn-link mt-6">
                      {offer.linkText ?? "Learn More"}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {coverImageSrc && (
        <div ref={coverRef} className="relative z-10 h-svh [--bow-k:1.4] lg:[--bow-k:1]">
          <motion.div
            style={
              {
                "--bow": bowHeight,
                height: "calc(100% + var(--bow))",
                maskImage: "linear-gradient(#000, #000), radial-gradient(50% var(--bow) at 50% calc(100% - var(--bow)), #000 98%, transparent 100%)",
                maskSize: "100% calc(100% - var(--bow) + 1px), 100% 100%",
                maskRepeat: "no-repeat",
              } as unknown as MotionStyle
            }
            className="absolute inset-x-0 top-0 overflow-hidden"
          >
            <motion.div style={{ y: imageY }} className="absolute inset-x-0 top-0 h-[120%]">
              <Media src={coverImageSrc} alt={coverImageAlt} loading="lazy" decoding="async" className="size-full object-cover" />
            </motion.div>
            {caption && <div aria-hidden="true" className="absolute inset-0 bg-black/35" />}
          </motion.div>
          {caption && (
            <p className="absolute left-[var(--gutter)] top-[clamp(1.5rem,4vw,3rem)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-white">
              {caption}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
