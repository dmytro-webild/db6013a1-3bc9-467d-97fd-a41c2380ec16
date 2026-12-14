"use client";

import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";

type ServiceItem = {
  label?: string;
  title: string;
  imageSrc: string;
  imageAlt?: string;
  description?: string;
};

type ServicesFieldCardsProps = {
  tag?: string;
  title?: string;
  items?: ServiceItem[];
  className?: string;
};

const defaultPanels = [
  {
    variant: "status" as const,
    icon: "tasks",
    title: "Vendor Routing Center",
    meta: "Active",
    rows: [
      { name: "Apex Plumbing (Local Handyman)", status: "Dispatched", tone: "done" as const },
      { name: "Volt Electrical Crew", status: "Verified Partner", tone: "done" as const },
      { name: "HVAC Emergency Response", status: "On Call 24/7", tone: "pending" as const },
    ],
    note: "All local contractors strictly vetted with $2M liability coverage.",
  },
  {
    variant: "status" as const,
    icon: "file",
    title: "50-Point Turnover Inspection",
    meta: "100% Passed",
    rows: [
      { name: "Luxury Linens & Towels", status: "Fresh Stocked", tone: "done" as const },
      { name: "Kitchen & Amenities Restock", status: "Complete", tone: "done" as const },
      { name: "Sanitization Audit", status: "Verified", tone: "done" as const },
    ],
    note: "Housekeeping routed to top local cleaning companies before guest entry.",
  },
  {
    variant: "timeline" as const,
    icon: "chat",
    title: "Live Smartphone Push Alerts",
    meta: "Synced",
    steps: [
      { name: "Front Ring Doorbell Rung (Guest Arrived)", time: "2m ago", done: true },
      { name: "Plumber Dave Replaced Supply Line Gasket", time: "14m ago", done: true },
      { name: "Turnover Housecleaning Passed Audit", time: "48m ago", done: true },
    ],
    note: "Real-time updates delivered instantly to owner smartphone.",
  },
  {
    variant: "metrics" as const,
    icon: "wallet",
    title: "Transparent Owner Split",
    meta: "24% Cut",
    stats: [
      { label: "Gross Rental Earnings", value: "$1,850.00" },
      { label: "Hostline 24% Management Cut", value: "$444.00" },
    ],
    note: "Net payout of $1,406 deposited directly to owner bank account.",
  },
];

export default function ServicesFieldCards({
  tag = "Full-Service Routing",
  title = "We Handle The Work. You Get Live Alerts.",
  items = [],
  className = "",
}: ServicesFieldCardsProps) {
  const mappedItems = items.map((item, index) => {
    const panel = defaultPanels[index % defaultPanels.length];
    return {
      title: item.title,
      heading: item.label ?? `Feature 0${index + 1}`,
      description: item.description,
      imageSrc: item.imageSrc,
      imageAlt: item.imageAlt,
      points: [
        "100% operational routing for complete peace of mind",
        "Live smartphone notifications for doorbells, repairs & turnovers",
        "Simple, transparent 24% revenue cut with zero hidden fees",
      ],
      panel,
    };
  });

  return (
    <div aria-label={title} className={className}>
      <FeaturesFluidUseCases
        label={tag}
        title={title}
        mutedTitle=""
        description="Hostline routes every task to top-rated local cleaners, licensed contractors, and repair specialists. You sit back while our system keeps your property operating smoothly."
        items={mappedItems}
        variant="status"
      />
    </div>
  );
}
