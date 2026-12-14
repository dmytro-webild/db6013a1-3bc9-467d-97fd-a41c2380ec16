"use client";

import { useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useSiteForm } from "@/components/kit/submitForm";

type ContactTickFormProps = {
  tag?: string;
  title?: string;
  description?: string;
  labels?: { name?: string; email?: string; company?: string; message?: string };
  placeholders?: { name?: string; email?: string; company?: string; message?: string };
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  readout?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultLabels = {
  name: "Full Name",
  email: "Email Address",
  company: "Property Location & Type",
  message: "Square Footage & Property Details",
};

const defaultPlaceholders = {
  name: "e.g. Sarah Jenkins",
  email: "",
  company: "e.g. Lake Geneva 4-Bedroom Estate",
  message: "Tell us about your property, guest capacity, and current setup...",
};

const fieldMotion = (reduce: boolean | null, index: number) => ({
  initial: reduce ? false : { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -15% 0px" },
  transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] as [number, number, number, number], delay: 0.2 + index * 0.06 },
});

export default function ContactTickForm({
  tag = "Onboard Your Property",
  title = "Automate Your Property Today",
  description = "Connect your luxury residence to Hostline's 100% operational routing network for a simple 24% cut.",
  labels,
  placeholders,
  submitText = "Book Consultation",
  successText = "Thank you. Our luxury property management team will contact you shortly.",
  sendingText = "Sending...",
  errorText = "Submission failed. Please try again.",
  readout = "24% Flat Cut",
  ariaLabel,
  className = "",
}: ContactTickFormProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const form = useSiteForm();

  const text = { ...defaultLabels, ...labels };
  const hint = { ...defaultPlaceholders, ...placeholders };

  const items = [
    "50-Point Property & Hospitality Inspection Audit",
    "Smart Keyless Entry & Ring Doorbell Integration",
    "Vetted Local Cleaner & Contractor SLA Network",
    "Real-Time Mobile Owner Notification Feed",
  ];

  return (
    <section ref={sectionRef} id="contact" aria-label={ariaLabel ?? title} className={`relative bg-background py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {tag && <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">{tag}</p>}
        <TerminalTitleSweep
          text={title}
          className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[18em] text-balance text-center text-[length:var(--text-h1)] leading-none tracking-[-0.04em] font-heading font-normal"
        />
        {description && (
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-center text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground">{description}</p>
        )}

        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid w-full grid-cols-1 gap-x-[clamp(2rem,6vw,7rem)] gap-y-[clamp(2rem,6vw,4rem)] lg:grid-cols-2">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-col justify-between gap-[clamp(1.75rem,4vw,3rem)] lg:pt-[1.75rem]"
          >
            <div className="flex flex-col gap-[1rem]">
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
                Onboarding Deliverables
              </p>
              <ol className="border-b border-border">
                {items.map((item, index) => (
                  <li key={index} className="flex items-baseline gap-[clamp(1rem,2.4vw,2rem)] border-t border-border py-[clamp(0.75rem,1.8vw,1.375rem)]">
                    <p aria-hidden="true" className="w-[2.5ch] shrink-0 font-mono text-[length:var(--text-label)] font-semibold leading-none tracking-[var(--label-tracking)] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="min-w-0 text-[length:var(--text-body-lg)] leading-[1.3] text-foreground">{item}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex items-center gap-[0.75rem] bg-card p-4 rounded-xl border border-border">
              <div aria-hidden="true" className="size-[0.5rem] shrink-0 animate-pulse rounded-full bg-accent" />
              <div className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
                <span className="text-foreground">{readout}</span> • Average Onboarding &lt; 48 Hours
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="relative mt-[0.875rem] min-w-0 rounded-[calc(var(--radius-card)*0.7)] bg-deep px-[clamp(1.25rem,3.4vw,3rem)] py-[clamp(1.75rem,3.4vw,3rem)] text-deep-foreground shadow-xl border border-deep-foreground/15"
          >
            <div aria-hidden="true" className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-deep [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]" />

            <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.25rem,2.6vw,2.25rem)]">
              {form.honeypot}

              <motion.div {...fieldMotion(reduce, 0)} className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-name`} className="text-[length:var(--text-body)] leading-[1.4]">
                  {text.name} *
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={hint.name}
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                />
              </motion.div>

              <motion.div {...fieldMotion(reduce, 1)} className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-email`} className="text-[length:var(--text-body)] leading-[1.4]">
                  {text.email} *
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={hint.email}
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                />
              </motion.div>

              <motion.div {...fieldMotion(reduce, 2)} className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-company`} className="text-[length:var(--text-body)] leading-[1.4]">
                  {text.company}
                </label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  type="text"
                  placeholder={hint.company}
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                />
              </motion.div>

              <motion.div {...fieldMotion(reduce, 3)} className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-message`} className="text-[length:var(--text-body)] leading-[1.4]">
                  {text.message}
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={3}
                  placeholder={hint.message}
                  disabled={form.sent}
                  className="w-full min-w-0 resize-none border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.4] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                />
              </motion.div>

              <motion.div {...fieldMotion(reduce, 4)} className="mt-[clamp(0.25rem,1vw,0.75rem)] flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-primary min-h-[3.6875rem] w-full tracking-[0.12375rem] before:bg-deep-foreground hover:text-deep focus-visible:text-deep disabled:cursor-default disabled:opacity-60"
                >
                  <p className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</p>
                </button>
                <AnimatePresence>
                  {form.sent && (
                    <motion.p
                      role="status"
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="text-center text-[length:var(--text-body)] leading-[1.4] text-accent font-mono"
                    >
                      {successText}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
