import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Sparkle } from "lucide-react";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Post = { title: string; category: string; date: string; href?: string; imageSrc: string; imageAlt?: string };

type BlogFluidRailProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  linkText?: string;
  items?: Post[];
  layout?: "rail" | "grid";
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Post[] = [];

const TRAVEL = 0.1;
const SHIFT = (TRAVEL / (1 + 2 * TRAVEL)) * 100;
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

type CardProps = { item: Post; linkText: string; drift?: MotionValue<string>; eager?: boolean; grid?: boolean };

const PostCard = ({ item, linkText, drift, eager, grid }: CardProps) => (
  <article className={grid ? "kit-card flex h-full w-full flex-col p-3" : "kit-card flex h-full w-[80vw] flex-col p-3 lg:w-[26rem]"}>
    <div className={grid ? "relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[var(--radius-image)]" : "relative h-[clamp(9rem,calc(100svh-34rem),19.5rem)] w-full shrink-0 overflow-hidden rounded-[var(--radius-image)]"}>
      <MotionMedia
        src={item.imageSrc}
        alt={item.imageAlt ?? item.title}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={drift ? { x: drift, left: `${-TRAVEL * 100}%`, width: `${(1 + 2 * TRAVEL) * 100}%` } : undefined}
        className="absolute inset-y-0 left-0 h-full w-full max-w-none object-cover saturate-[0.9] will-change-transform"
      />
    </div>
    <div className="flex flex-1 flex-col px-3 pb-4 pt-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="whitespace-nowrap rounded-lg border border-border px-2 py-1 text-[length:var(--text-label)] leading-none text-foreground/85">{item.category}</p>
        <p className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground tabular-nums">{item.date}</p>
      </div>
      <h3 className="mt-4 line-clamp-2 min-h-[2.4em] text-balance text-[length:var(--text-h3)] font-medium leading-[1.2] tracking-[-0.02em] [overflow-wrap:anywhere]">{item.title}</h3>
      <a href={item.href ?? "#"} className="btn-link mt-auto self-start pt-5 text-foreground">
        {linkText}
      </a>
    </div>
  </article>
);

const BlogFluidRail = ({
  tag = "",
  title = "",
  mutedTitle = "",
  description = "",
  linkText = "",
  items = DEFAULT_ITEMS,
  layout = "rail",
  ariaLabel,
  className,
}: BlogFluidRailProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const reduce = Boolean(useReducedMotion());
  const { ease, base } = useKitMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, (p) => `${-SHIFT + clamp01(p) * 2 * SHIFT}%`);

  const header = (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
      <div>
        <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-foreground/85">
          <Sparkle size={12} fill="currentColor" aria-hidden="true" />
          <p className="text-[length:var(--text-small)] leading-none">{tag}</p>
        </div>
        <MutedAccentTitle text={title} muted={mutedTitle} as="h2" className="mt-5 max-w-[18ch] text-[length:var(--text-h1)] [overflow-wrap:anywhere]" />
      </div>
      {description && (
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: base, ease, delay: 0.2 }}
          className="text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
        >
          {description}
        </motion.p>
      )}
    </div>
  );

  if (layout === "grid") {
    return (
      <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
        <div className="mx-auto w-[var(--container)]">
          {header}
          <ul className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "" }}
                transition={{ duration: base, ease, delay: (index % 3) * 0.08 }}
                className="min-w-0"
              >
                <PostCard item={item} linkText={linkText} drift={reduce ? undefined : drift} eager={index < 3} grid />
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} data-scene aria-label={ariaLabel ?? title} className={cn("relative overflow-x-clip text-foreground", className)}>
      <HorizontalScrollSection
        compact
        progress={false}
        header={header}
        headerClassName="mx-auto w-[var(--container)] max-w-none px-0"
        trackClassName="items-stretch gap-[var(--gap)] px-[calc((100vw-min(100vw-2*var(--gutter),var(--max-w)))/2)] pb-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <PostCard key={index} item={item} linkText={linkText} drift={reduce ? undefined : drift} eager={index < 2} />
        ))}
      </HorizontalScrollSection>
    </section>
  );
};

export default BlogFluidRail;
