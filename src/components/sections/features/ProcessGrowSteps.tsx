"use client";

import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";

type ProcessStep = { title: string };

type ProcessGrowStepsProps = {
  title?: string;
  items?: ProcessStep[];
  className?: string;
};

const defaultUis = [
  {
    kind: "connect" as const,
    variant: "hub" as const,
    title: "Property Onboarding",
    sources: [
      { label: "50-Point Audit", icon: "file" },
      { label: "Vendor Network", icon: "users" },
      { label: "Smart Entry Locks", icon: "bell" },
      { label: "Owner App Sync", icon: "link" },
    ],
  },
  {
    kind: "ranked" as const,
    variant: "list" as const,
    title: "Vetted Local Dispatch",
    badge: "5-Star Rated",
    rows: [
      { label: "Sparkle Clean Co. (Housekeeping)", value: 0.98 },
      { label: "Apex Plumbing (Local Handyman)", value: 0.92 },
      { label: "Volt Electrical Crew", value: 0.86 },
    ],
  },
  {
    kind: "approve" as const,
    variant: "checklist" as const,
    title: "Live Smartphone Feed",
    badge: "Synced",
    tasks: [
      "Front Doorbell Rung & Guest Verified",
      "Bathroom Leaky Pipe Repair Complete",
      "Turnover Housecleaning Passed Inspection",
    ],
    primary: "Notification Delivered",
  },
  {
    kind: "approve" as const,
    variant: "card" as const,
    title: "Effortless Payout & 24% Split",
    badge: "Monthly Net",
    lines: 3,
    primary: "Deposit Revenue",
    secondary: "24% Cut",
  },
];

export default function ProcessGrowSteps({
  title = "How We Do All The Work For You",
  items = [],
  className = "",
}: ProcessGrowStepsProps) {
  const steps = items.map((item, index) => {
    const raw = item.title;
    const parts = raw.split(":");
    const headline = parts.length > 1 ? parts[0].trim() : raw;
    const desc = parts.length > 1 ? parts.slice(1).join(":").trim() : "";

    return {
      title: headline,
      description: desc,
      ui: defaultUis[index % defaultUis.length],
    };
  });

  return (
    <div aria-label={title} className={className}>
      <ProcessFluidSteps
        tag="Simple 4-Step Process"
        title={title}
        mutedTitle=""
        description="From onboarding to live notification dispatch, Hostline manages every operational detail so home owners receive passive income."
        items={steps}
      />
    </div>
  );
}
