import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ProcessStep = { title: string };

type ProcessGrowStepsProps = {
  title?: string;
  items?: ProcessStep[];
  className?: string;
};

const defaultItems: ProcessStep[] = [
  { title: "Place calibrated sensors across every plot" },
  { title: "Stream soil, air and flux readings in real time" },
  { title: "Check each reading against satellite imagery" },
  { title: "Deliver audit-ready reports your buyers can trust" },
];

const ProcessGrowSteps = ({
  title = "We Do Not Estimate the Land. We Measure It.",
  items = defaultItems,
  className,
}: ProcessGrowStepsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section aria-label={title || "How we work"} className={cn("relative z-[1] overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        <motion.div initial={reduce ? "show" : "hide"} whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }}>
          <h2 className="mx-auto max-w-[17em] text-balance text-center text-[length:var(--text-h1)] [overflow-wrap:anywhere]">
            <p className="sr-only">{title}</p>
            <div aria-hidden="true">
              {words.map((word, index) => (
                <div key={index} className="-mb-[0.15em] mr-[0.24em] inline-flex overflow-hidden pb-[0.15em] last:mr-0">
                  <motion.div variants={{ hide: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: kit.slow, ease: kit.ease, delay: index * 0.03 }}>
                    {word}
                  </motion.div>
                </div>
              ))}
            </div>
          </h2>
        </motion.div>

        <ol className="mt-[clamp(1.5rem,3vw,3rem)] grid w-full max-w-[72rem] grid-cols-1 gap-[var(--gap)] lg:grid-cols-2">
          {items.map((item, index) => (
            <motion.li
              key={index}
              initial={reduce ? "show" : "hide"}
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={{ hide: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: kit.base, ease: kit.ease, delay: (index % 2) * 0.08 }}
              className="kit-card flex min-w-0 items-center gap-[clamp(1rem,2.2vw,2rem)] p-[clamp(0.875rem,1.4vw,1.25rem)]"
            >
              <motion.div
                variants={{ hide: { scale: 0 }, show: { scale: 1 } }}
                transition={{ duration: 0.4, ease: kit.ease, delay: 0.15 + (index % 2) * 0.08 }}
                className="grid size-[clamp(2.75rem,3.9vw,3.5rem)] shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"
              >
                <p aria-hidden="true" className="font-mono text-[length:var(--text-label)] leading-none">{String(index + 1).padStart(2, "0")}</p>
              </motion.div>
              <p className="min-w-0 text-balance text-[length:var(--text-body)] leading-[1.1] tracking-[-0.04em] [overflow-wrap:anywhere]">{item.title}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessGrowSteps;
