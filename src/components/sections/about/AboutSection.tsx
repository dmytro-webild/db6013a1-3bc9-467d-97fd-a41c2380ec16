import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Phone, MapPin, ShieldCheck, Award, User } from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutSectionProps = {
  tag?: string;
  title?: string;
  founderName?: string;
  founderTitle?: string;
  phone?: string;
  location?: string;
  bio?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function AboutSection({
  tag = "Trust & Leadership",
  title = "Nationwide Property Care. Uncompromising Standards.",
  founderName = "William Basedow",
  founderTitle = "Founder & Managing Director",
  phone = "",
  location = "United States",
  bio = "Handing over a multi-million dollar luxury residence requires absolute confidence. At Hostline, we aren't a distant tech company — we provide premium luxury property management nationwide across the United States. I personally oversee every property partnership, ensuring white-glove housekeeping, 24/7 guest care, and total peace of mind for our home owners.",
  imageSrc = "",
  imageAlt = "Founder William Basedow - Photo unuploaded",
  className,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -10% 0px" });
  const words = title ? title.split(/\s+/).filter(Boolean) : [];

  const hasImage = Boolean(imageSrc && imageSrc !== "unuploaded");

  return (
    <section
      ref={sectionRef}
      aria-label="About Hostline"
      className={cn("relative z-[1] bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 items-center gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-12">
          
          {/* Left Column: Founder Photo Placeholder */}
          <div className="relative p-[0.5rem] lg:col-span-5">
            <CornerTicks show={inView || Boolean(reduce)} />
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-image)] border border-border bg-card flex flex-col justify-between p-6"
            >
              {hasImage ? (
                <>
                  <Media
                    src={imageSrc}
                    alt={imageAlt}
                    className="absolute inset-0 size-full object-cover"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 p-4 border border-dashed border-border/60 rounded-[var(--radius-card)] bg-background/50 my-auto">
                  <div className="grid size-14 place-items-center rounded-full bg-accent/10 border border-accent/20 text-accent">
                    <User className="size-6" />
                  </div>
                  <div className="space-y-1">
                    <span className="inline-block font-mono text-[length:var(--text-label)] uppercase font-semibold text-accent px-2.5 py-1 rounded bg-accent/10 border border-accent/20">
                      Photo Unuploaded
                    </span>
                    <p className="font-mono text-[length:var(--text-small)] text-muted-foreground mt-1">
                      Needs photo
                    </p>
                  </div>
                </div>
              )}
              
              <div className={cn("relative z-[1] pt-4 text-left", hasImage ? "text-white" : "text-foreground")}>
                <p className="font-mono text-[length:var(--text-label)] uppercase text-accent font-semibold tracking-wider">
                  {founderTitle}
                </p>
                <h3 className="text-[length:var(--text-h3)] font-semibold leading-tight mt-0.5">
                  {founderName}
                </h3>
                <p className={cn("flex items-center gap-1.5 font-mono text-[length:var(--text-small)] mt-1.5", hasImage ? "text-white/80" : "text-muted-foreground")}>
                  <MapPin className="size-3.5 text-accent shrink-0" />
                  <span>{location}</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Content */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {tag && (
              <motion.div
                initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
                animate={inView || reduce ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
                transition={{ duration: 0.4, ease: kit.ease }}
                className="w-fit rounded-[var(--radius)] bg-accent px-1.5 py-1"
              >
                <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">
                  {tag}
                </p>
              </motion.div>
            )}

            {title && (
              <h2 className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                <span className="sr-only">{title}</span>
                <span aria-hidden="true" className="contents">
                  {words.map((word, i) => (
                    <span key={i} className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom mr-[0.24em] last:mr-0">
                      <motion.span
                        initial={reduce ? false : { y: "110%" }}
                        animate={inView || reduce ? { y: "0%" } : undefined}
                        transition={{ duration: kit.slow, ease: kit.ease, delay: 0.15 + i * 0.03 }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </h2>
            )}

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
              className="text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground"
            >
              {bio}
            </motion.p>

            {/* Direct Contact & Trust Badges */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
            >
              {phone ? (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="flex items-center gap-3.5 p-4 rounded-[var(--radius-card)] bg-card border border-border hover:border-accent transition-colors group"
                >
                  <div className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground group-hover:scale-105 transition-transform">
                    <Phone className="size-4" />
                  </div>
                  <div>
                    <span className="block font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Direct Owner Line</span>
                    <span className="font-mono text-[length:var(--text-body)] font-bold text-foreground">{phone}</span>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-3.5 p-4 rounded-[var(--radius-card)] bg-card border border-border">
                  <div className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <MapPin className="size-4" />
                  </div>
                  <div>
                    <span className="block font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">Primary Market</span>
                    <span className="font-mono text-[length:var(--text-body)] font-bold text-foreground">{location}</span>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3.5 p-4 rounded-[var(--radius-card)] bg-card border border-border">
                <div className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/20 text-accent">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <span className="block font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">24% Simple Fee</span>
                  <span className="font-mono text-[length:var(--text-body)] font-bold text-foreground">No Setup Fees</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={inView || reduce ? { opacity: 1 } : undefined}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.5 }}
              className="flex flex-wrap items-center gap-3 pt-4 border-t border-border font-mono text-[length:var(--text-label)] uppercase text-muted-foreground"
            >
              <span className="flex items-center gap-1.5 text-accent font-semibold">
                <Award className="size-4" />
                <span>Founding Portfolio Openings</span>
              </span>
              <span>•</span>
              <span>United States</span>
              <span>•</span>
              <span>100% Hands-Off Operations</span>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
