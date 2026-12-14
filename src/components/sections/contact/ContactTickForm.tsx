"use client";

import { useId } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  required?: boolean;
};

type ContactTickFormProps = {
  tag?: string;
  title?: string;
  description?: string;
  labels?: { name?: string; email?: string; company?: string; message?: string };
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  readout?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultLabels = {
  name: "Full Name",
  email: "Email Address",
  company: "Property Location & Type",
  message: "Square Footage & Property Details",
};

export default function ContactTickForm({
  tag = "Onboard Your Property",
  title = "Automate Your Property Today",
  description = "Connect your luxury residence to Hostline's 100% operational routing network for a simple 24% cut.",
  labels,
  submitText = "Book Consultation",
  successText = "Thank you. Our luxury property management team will contact you shortly.",
  sendingText = "Sending...",
  errorText = "Submission failed. Please try again.",
  readout = "24% Flat Cut",
  imageSrc = "https://img.b2bpic.net/free-photo/view-luxurious-villa-with-modern-architectural-design_23-2151694153.jpg?_wi=2",
  imageAlt = "Luxury residence managed by HOSTLINE",
  ariaLabel,
  className = "",
}: ContactTickFormProps) {
  const form = useSiteForm();
  const formId = useId();

  const text = { ...defaultLabels, ...labels };

  const fields: Field[] = [
    { name: "name", label: text.name, required: true },
    { name: "email", label: text.email, type: "email", required: true },
    { name: "company", label: text.company },
    { name: "message", label: text.message, type: "textarea", required: true },
  ];

  return (
    <section
      id="contact"
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-secondary pb-[var(--section-space)] pt-[calc(var(--section-space)+var(--bow))] text-secondary-foreground [--bow:clamp(2rem,5vw,4.5rem)]", className)}
      style={{
        maskImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0 0Q50 200 100 0V100H0Z'/%3E%3C/svg%3E\"), linear-gradient(#000, #000)",
        maskSize: "100% var(--bow), 100% calc(100% - var(--bow) + 1px)",
        maskPosition: "top, bottom",
        maskRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-2 lg:items-stretch">
        <div className="flex min-w-0 flex-col gap-[clamp(1.25rem,2.4vw,2rem)]">
          <div>
            {tag && <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] opacity-60 mb-2">{tag}</p>}
            <JetexTitle heavy={title} />
          </div>
          {description && <p className="max-w-[30rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-secondary-foreground/70">{description}</p>}
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} className="mt-[clamp(0.5rem,1.5vw,1rem)] rounded-[var(--radius-card)]" contentClassName="rounded-[var(--radius-card)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_18%,transparent)]">
            <form onSubmit={form.onSubmit} className="flex flex-col p-[clamp(1.25rem,3vw,2.5rem)] gap-[clamp(1.25rem,2.2vw,1.75rem)]">
              {form.honeypot}
              {fields.map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                  <label htmlFor={`${formId}-${field.name}`} className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-secondary-foreground/60">{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      required={field.required}
                      rows={3}
                      className="w-full resize-none border-0 border-b border-secondary-foreground/25 bg-transparent pb-2 text-[length:var(--text-body-lg)] text-secondary-foreground outline-none transition-colors duration-[var(--dur-fast)] focus:border-secondary-foreground"
                    />
                  ) : (
                    <input
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      type={field.type ?? "text"}
                      required={field.required}
                      className="w-full border-0 border-b border-secondary-foreground/25 bg-transparent pb-2 text-[length:var(--text-body-lg)] text-secondary-foreground outline-none transition-colors duration-[var(--dur-fast)] focus:border-secondary-foreground"
                    />
                  )}
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary min-h-[3rem]">
                  {form.sending ? sendingText : form.failed ? errorText : submitText}
                </button>
                {form.sent && (
                  <p role="status" className="text-[length:var(--text-small)] text-accent font-mono">
                    {successText}
                  </p>
                )}
              </div>
            </form>
          </ColorBlockReveal>
        </div>
        <div className="relative aspect-[4/5] min-h-0 overflow-hidden [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%,0_11.2%)] lg:aspect-auto lg:min-h-[32rem]">
          <ColorBlockReveal src={imageSrc} alt={imageAlt} direction="right" colorClassName="bg-current" className="absolute inset-0" />
          {readout && (
            <div className="absolute bottom-0 right-0 flex max-w-[85%] flex-col items-end gap-0.5 rounded-tl-[var(--radius-image)] bg-deep text-deep-foreground px-[clamp(0.75rem,1.4vw,1.125rem)] py-[clamp(0.5rem,1vw,0.75rem)] text-right border-t border-l border-deep-foreground/15">
              <p className="text-[length:var(--text-small)] font-extrabold uppercase leading-[1.1] text-accent [font-stretch:80%]">{readout}</p>
              <p className="text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)] text-deep-foreground/60">Full Operational Routing</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
