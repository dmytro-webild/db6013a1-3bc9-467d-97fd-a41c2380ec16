"use client";

import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

type FooterLink = { text: string; href?: string };
type FooterColumn = { title?: string; links: FooterLink[] };

type FooterFieldWordmarkProps = {
  brand?: string;
  offices?: string[];
  columns?: FooterColumn[];
  copyright?: string;
  backToTop?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

export default function FooterFieldWordmark({
  brand = "HOSTLINE",
  offices = ["Short-Term Rental Operations", "Automated Local Dispatch"],
  columns = [
    {
      title: "Services",
      links: [
        { text: "Local Vendor Routing", href: "#services" },
        { text: "Smart Lock & Ring", href: "#services" },
        { text: "50-Point Turnover Clean", href: "#services" },
      ],
    },
    {
      title: "Model",
      links: [
        { text: "24% Cut Structure", href: "#pricing" },
        { text: "Owner Mobile Feed", href: "#live-demo" },
        { text: "Hands-Off Guarantee", href: "#pricing" },
      ],
    },
    {
      title: "Company",
      links: [
        { text: "Residences Portfolio", href: "#gallery" },
        { text: "How It Works", href: "#process" },
        { text: "Onboard Property", href: "#contact" },
      ],
    },
  ],
  copyright = "2026 HOSTLINE. All rights reserved.",
  ariaLabel,
  className = "",
}: FooterFieldWordmarkProps) {
  const mappedColumns = columns.map((col) => ({
    title: col.title ?? "Links",
    links: col.links.map((l) => ({ text: l.text, href: l.href ?? "#" })),
  }));

  const socials = offices.map((office) => ({ text: office, href: "#" }));

  return (
    <footer aria-label={ariaLabel ?? "Site footer"} className={className}>
      <FooterSubscribeWordmark
        brand={brand}
        description="Full-service property management routing for luxury short-term rental owners. We dispatch local cleaners and repair crews for a simple 24% revenue cut."
        subscribe={{ placeholder: "Enter your email for updates", button: "Subscribe" }}
        successText="Subscribed!"
        sendingText="Sending..."
        errorText="Try again"
        columns={mappedColumns}
        socials={socials}
        copyright={copyright}
      />
    </footer>
  );
}
