"use client";

import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";

type Button = { text: string; href: string };

type HeroParticleIslandProps = {
  title?: string;
  description?: string;
  primaryButton?: Button;
  readoutValue?: number;
  readoutUnit?: string;
  readoutCaption?: string;
  scrollHint?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

export default function HeroParticleIsland({
  title = "We Route The Work. You Enjoy The Returns.",
  description = "Hostline dispatches top-rated local cleaners and repair crews for your home. We manage 100% of operations for a simple 24% cut, keeping you informed with live phone alerts for doorbells, fixes, and turnovers.",
  primaryButton = { text: "See Live Phone Demo", href: "#live-demo" },
  readoutValue = 24,
  readoutUnit = "%",
  readoutCaption = "Flat revenue cut paid by home owners for full operational handling",
  introDelay = 0.2,
  ariaLabel,
  className = "",
}: HeroParticleIslandProps) {
  return (
    <div aria-label={ariaLabel ?? title} className={className}>
      <HeroFluidDashboard
        tag="Full-Service Property Management"
        title={title}
        mutedTitle=""
        description={description}
        primaryButton={primaryButton}
        secondaryButton={{ text: "Explore Residences", href: "#gallery" }}
        variant="overview"
        dashboard={{
          appName: "HOSTLINE",
          menuLabel: "MANAGEMENT PORTAL",
          navItems: [
            { label: "Dashboard", icon: "overview" },
            { label: "Live Phone Alerts", icon: "bell" },
            { label: "Owner Earnings", icon: "wallet" },
            { label: "Vendor Dispatch", icon: "transfer" },
            { label: "Properties", icon: "folder" },
          ],
          activeIndex: 0,
          generalLabel: "ACCOUNT",
          generalItems: [
            { label: "24% Model Specs", icon: "file" },
            { label: "Support", icon: "help" },
          ],
          pageTitle: "Property Operations & Live Dispatch",
          greeting: "Welcome, Property Owner",
          subline: `${readoutValue}${readoutUnit} ${readoutCaption}`,
          stats: [
            { label: "Monthly Net Revenue", value: "$6,800.00", delta: "+14.2%", points: [5, 6, 6.5, 7, 7.2, 8.5, 9, 9.8] },
            { label: "Hostline Management Fee", value: "24.0%", delta: "Flat Cut", points: [4, 4, 4, 4, 4, 4, 4, 4] },
          ],
          chart: {
            title: "Owner Revenue & Routing History",
            legend: ["Net Owner Income", "24% Service Fee"],
            bars: [
              { label: "Jan", value: 5800, target: 7600 },
              { label: "Feb", value: 6200, target: 8100 },
              { label: "Mar", value: 6500, target: 8550 },
              { label: "Apr", value: 6800, target: 8950 },
              { label: "May", value: 7200, target: 9470 },
              { label: "Jun", value: 7900, target: 10400 },
            ],
          },
          table: {
            title: "Live Property Dispatches & Notifications",
            columns: ["Event / Dispatch", "Status"],
            rows: [
              { title: "Front Doorbell Rung", meta: "Ring Doorbell • Foyer", value: "Checked In (2m ago)" },
              { title: "Leaky Pipe Fixed", meta: "Apex Plumbing (Local)", value: "Resolved (14m ago)" },
              { title: "Turnover Housecleaning", meta: "Sparkle Clean Co.", value: "Verified (48m ago)" },
              { title: "Rental Payout Generated", meta: "Booking #HL-8942", value: "$1,406 Net Payout" },
            ],
          },
          promo: {
            title: "Operational Status",
            text: "100% Automated Vendor Dispatch & Ring Doorbell Mobile Sync active.",
            progress: 1.0,
            button: { text: "View Live Demo", href: "#live-demo" },
          },
        }}
        introDelay={introDelay}
      />
    </div>
  );
}
