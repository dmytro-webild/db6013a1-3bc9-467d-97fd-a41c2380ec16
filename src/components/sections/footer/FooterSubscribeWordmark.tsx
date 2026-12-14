import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

type Link = { text: string; href: string };
type Column = { title: string; links: Link[] };

type FooterSubscribeWordmarkProps = {
  brand?: string;
  description?: string;
  subscribe?: { placeholder?: string; button?: string };
  successText?: string;
  sendingText?: string;
  errorText?: string;
  columns?: Column[];
  socials?: Link[];
  copyright?: string;
  className?: string;
};

const DEFAULT_COLUMNS: Column[] = [];

export default function FooterSubscribeWordmark({
  brand = "",
  description = "",
  subscribe = { placeholder: "", button: "" },
  successText = "",
  sendingText = "",
  errorText = "",
  columns = DEFAULT_COLUMNS,
  socials = [],
  copyright = "",
  className = "",
}: FooterSubscribeWordmarkProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const ref = useRef<HTMLElement>(null);
  const form = useSiteForm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["30%", "22%"]);

  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay: i * 0.06 },
  });

  return (
    <section ref={ref} aria-label="Footer" className={`relative overflow-hidden pt-[var(--section-space)] ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
          <motion.div {...rise(0)} className="max-w-[26rem]">
            <a href="#" aria-label={brand} className="flex items-center gap-3 text-foreground">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-black">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 fill-current">
                  <circle cx="10" cy="4.5" r="2" />
                  <circle cx="10" cy="15.5" r="2" />
                  <circle cx="4.5" cy="10" r="2" />
                  <circle cx="15.5" cy="10" r="2" />
                  <circle cx="10" cy="10" r="1.6" />
                </svg>
              </div>
              <p className="text-[length:var(--text-h3)] font-medium leading-none tracking-[-0.03em]">{brand}</p>
            </a>
            {description && <p className="mt-5 text-balance text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">{description}</p>}
            <form onSubmit={form.onSubmit} className="mt-6 flex h-11 w-full max-w-[22rem] overflow-hidden rounded-lg border border-border bg-card">
              {form.honeypot}
              <input
                type="email"
                name=""
                required
                aria-label={subscribe.placeholder ?? "Email"}
                placeholder={subscribe.placeholder}
                className="min-w-0 flex-1 bg-transparent px-3 text-[length:var(--text-small)] text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="shrink-0 whitespace-nowrap bg-primary px-4 text-[length:var(--text-small)] font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : subscribe.button}
              </button>
            </form>
          </motion.div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((column, i) => (
              <motion.div key={`${column.title}-${i}`} {...rise(1 + i)}>
                <p className="text-[length:var(--text-small)] text-muted-foreground">{column.title}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link, j) => (
                    <li key={`${link.text}-${j}`}>
                      <a href={link.href} className="text-[length:var(--text-body)] text-foreground/90 transition-colors hover:text-foreground">
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: base, ease }}
          className="mt-[clamp(3rem,6vw,5rem)] h-px origin-left bg-border"
        />
        <motion.div {...rise(2)} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[length:var(--text-small)] text-muted-foreground">{copyright}</p>
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((social, i) => (
                <li key={`${social.text}-${i}`}>
                  <a href={social.href} className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground transition-colors hover:text-foreground">
                    {social.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>

      <div aria-hidden="true" className="relative mt-[clamp(1rem,3vw,3rem)] flex h-[18vw] justify-center overflow-hidden">
        <motion.p
          style={reduce ? { y: "22%" } : { y: wordY }}
          className="whitespace-nowrap text-[length:26vw] font-medium leading-[0.8] tracking-[-0.06em] text-foreground/[0.07] will-change-transform"
        >
          {brand}
        </motion.p>
      </div>
    </section>
  );
}
