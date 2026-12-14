"use client";

import CtaFluidBand from "@/components/sections/statement/CtaFluidBand";

type Button = { text: string; href: string };

type CtaParticleRockProps = {
  label?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  ariaLabel?: string;
  className?: string;
};

export default function CtaParticleRock({
  label = "Ready For Automated Management?",
  title = "Route Your Property. Enjoy Passive Returns.",
  description = "We route cleaning, maintenance, repairs, and check-ins. For a 24% cut, you get completely hands-off income with real-time phone alerts.",
  primaryButton = { text: "Contact Our Team", href: "#contact" },
  secondaryButton = { text: "Explore Live Demo", href: "#live-demo" },
  ariaLabel,
  className = "",
}: CtaParticleRockProps) {
  return (
    <div aria-label={ariaLabel ?? title} className={className}>
      <CtaFluidBand
        tag={label}
        title={title}
        mutedTitle=""
        description={description}
        primaryButton={primaryButton}
        secondaryButton={secondaryButton}
      />
    </div>
  );
}
