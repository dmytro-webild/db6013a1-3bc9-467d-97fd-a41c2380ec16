"use client";

import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";

type Plan = {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features?: string[];
  button?: { text: string; href: string };
};

type PricingReadoutPlansProps = {
  tag?: string;
  title?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

export default function PricingReadoutPlans({
  tag = "Management Model",
  title = "Transparent 24% Cut. Zero Overhead For Owners.",
  items = [],
  ariaLabel,
  className = "",
}: PricingReadoutPlansProps) {
  return (
    <div aria-label={ariaLabel ?? title} className={className}>
      <PricingFluidPlans
        label={tag}
        title={title}
        mutedTitle=""
        description="We take a flat 24% management cut of rental income paid by the home owner. We handle 100% of the work so you get completely passive returns."
        items={items}
      />
    </div>
  );
}
