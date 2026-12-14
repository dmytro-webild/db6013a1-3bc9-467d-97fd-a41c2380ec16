"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import JetexTitle from "@/components/kit/JetexTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FieldItem = {
  title?: string;
  readout?: string;
  imageSrc: string;
  imageAlt?: string;
  caption?: string;
  orientation?: "portrait" | "landscape";
};

type GalleryFieldRailProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: FieldItem[];
  statement?: string;
  statementEmphasis?: string[];
  ariaLabel?: string;
  className?: string;
};

const TOPS = [24, 14, 40, 20, 46, 30, 16, 42, 26, 48, 18, 36, 28];
const LEAD = 58;
const GAP = 6;
const STATEMENT_W = 26;

const DEFAULT_ITEMS: FieldItem[] = [
  {
    title: "Lake Geneva Waterfront Estate",
    readout: "24% Cut • $6,800 Net/Mo",
    imageSrc: "https://img.b2bpic.net/free-photo/outdoor-swimming-pool-with-umbrella-chair-lounge-around-there-leisure-travel_74190-7876.jpg?_wi=2",
    imageAlt: "luxury waterfront lake house estate in lake geneva wisconsin"
  },
  {
    title: "Oceanfront Glass Estate",
    readout: "24% Cut • $5,200 Net/Mo",
    imageSrc: "https://img.b2bpic.net/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694087.jpg",
    imageAlt: "Luxurious villa with modern architectural design"
  },
  {
    title: "Skyline Penthouse Residence",
    readout: "24% Cut • 98% Occupancy",
    imageSrc: "https://img.b2bpic.net/free-photo/grey-concrete-building-daytime_250224-255.jpg",
    imageAlt: "modern office building exterior"
  },
  {
    title: "Highland Mountain Retreat",
    readout: "24% Cut • 4.99 Rating",
    imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-armchairs-around-table-windows_181624-28629.jpg",
    imageAlt: "Vertical shot of armchairs around the table behind the windows"
  },
  {
    title: "Harbor View Villa",
    readout: "24% Cut • 95% Occupancy",
    imageSrc: "https://img.b2bpic.net/free-photo/view-hotel-pool_23-2150683435.jpg",
    imageAlt: "View of hotel pool"
  },
  {
    title: "Metropolitan Luxury Suite",
    readout: "24% Cut • 4.97 Rating",
    imageSrc: "https://img.b2bpic.net/free-photo/luxury-pool-villa-spectacular-contemporary-design-digital-art-real-estate-home-house-property-generative-ai-illustration_1258-151615.jpg",
    imageAlt: "Luxury pool villa spectacular contemporary design digital art real estate home house and property Generative AI illustration"
  }
];

export default function GalleryFieldRail({
  tag = "Property Showcase",
  title = "Residences Under Automated Management",
  description,
  items = DEFAULT_ITEMS,
  statement = "Automated luxury property management with 24% revenue cut",
  statementEmphasis = ["Automated", "management"],
  ariaLabel,
  className = "",
}: GalleryFieldRailProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const list = items.slice(0, 12);
  const statementAt = Math.ceil(list.length / 2);

  let cursor = LEAD;
  const placed: { kind: "item" | "statement"; item?: FieldItem; left: number; width: number; top: number }[] = [];
  list.forEach((item, i) => {
    if (statement && i === statementAt) {
      placed.push({ kind: "statement", left: cursor, width: STATEMENT_W, top: 16 });
      cursor += STATEMENT_W + GAP;
    }
    const width = item.orientation === "portrait" ? 18 : i % 3 === 2 ? 34 : 28;
    placed.push({ kind: "item", item, left: cursor, width, top: TOPS[i % TOPS.length] });
    cursor += width + GAP;
  });
  if (statement && statementAt >= list.length) {
    placed.push({ kind: "statement", left: cursor, width: STATEMENT_W, top: 16 });
    cursor += STATEMENT_W + GAP;
  }
  const trackWidth = cursor;
  const run = Math.max(trackWidth - 100, 30);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${run}vw`]);
  const bgMix = useTransform(scrollYProgress, [0.3, 1], [0, 100]);
  const inkMix = useTransform(scrollYProgress, [0.5, 0.6], [0, 100]);
  usePreloadImages(ref);
  const background = useMotionTemplate`color-mix(in srgb, var(--secondary) ${bgMix}%, transparent)`;
  const color = useMotionTemplate`color-mix(in srgb, var(--secondary-foreground) ${inkMix}%, var(--foreground))`;
  const tone = (reduce ? undefined : { backgroundColor: background, color }) as unknown as MotionStyle;

  return (
    <motion.section
      ref={ref}
      aria-label={ariaLabel ?? title}
      data-scene
      style={tone}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)] mb-[clamp(2rem,4vw,3.5rem)]">
        {tag && <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] opacity-60 mb-2">{tag}</p>}
        <JetexTitle heavy={title} />
        {description && <p className="mt-3 max-w-[32rem] text-[length:var(--text-body)] opacity-75">{description}</p>}
      </div>

      {!reduce && (
        <div className="relative hidden lg:block" style={{ height: `calc(100svh + ${run}vw)` }}>
          <div className="sticky top-0 h-svh overflow-hidden">
            <motion.div className="relative h-full" style={{ x, width: `${trackWidth}vw` }}>
              {placed.map((entry, i) =>
                entry.kind === "statement" ? (
                  <div key={`s${i}`} className="absolute flex flex-col gap-2" style={{ left: `${entry.left}vw`, top: `${entry.top}%`, width: `${entry.width}vw` }}>
                    <p className="font-serif text-[length:var(--text-h3)] italic leading-tight text-accent">
                      {statement} {statementEmphasis.length > 0 && <span className="not-italic font-sans text-xs uppercase font-bold tracking-widest block mt-1 opacity-70">({statementEmphasis.join(" · ")})</span>}
                    </p>
                  </div>
                ) : (
                  <figure key={i} className="absolute m-0 flex flex-col gap-2" style={{ left: `${entry.left}vw`, top: `${entry.top}%`, width: `min(${entry.width}vw, ${entry.item?.orientation === "portrait" ? 34 : 62}svh)` }}>
                    <Media
                      src={entry.item?.imageSrc}
                      alt={entry.item?.imageAlt ?? entry.item?.title ?? ""}
                      loading="lazy"
                      decoding="async"
                      className={cn("block w-full rounded-[var(--radius-image)] object-cover shadow-lg", entry.item?.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]")}
                    />
                    {entry.item?.title && (
                      <figcaption className="text-[length:var(--text-small)] font-bold uppercase tracking-wide leading-tight">
                        {entry.item.title}
                        {entry.item.readout && <span className="block font-mono text-[11px] font-normal opacity-70 text-accent mt-0.5">{entry.item.readout}</span>}
                      </figcaption>
                    )}
                  </figure>
                ),
              )}
            </motion.div>
          </div>
        </div>
      )}

      <div className={cn("mx-auto w-[var(--container)]", !reduce && "lg:hidden")}>
        <ul className="grid gap-[clamp(2.5rem,6vw,4rem)] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((item, i) => (
            <motion.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: kit.distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex flex-col gap-3"
            >
              <Media
                src={item.imageSrc}
                alt={item.imageAlt ?? item.title ?? ""}
                loading="lazy"
                decoding="async"
                className="block w-full rounded-[var(--radius-image)] object-cover aspect-[4/3]"
              />
              <div>
                {item.title && <h3 className="text-[length:var(--text-h3)] font-heading font-normal uppercase leading-tight">{item.title}</h3>}
                {item.readout && <p className="font-mono text-[11px] uppercase tracking-wider text-accent mt-1">{item.readout}</p>}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
