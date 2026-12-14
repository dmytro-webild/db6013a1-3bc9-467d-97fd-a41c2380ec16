"use client";

import BlogFluidRail from "@/components/sections/blog/BlogFluidRail";

type FieldItem = {
  title?: string;
  readout?: string;
  imageSrc: string;
  imageAlt?: string;
};

type GalleryFieldRailProps = {
  tag?: string;
  title?: string;
  items?: FieldItem[];
  className?: string;
};

export default function GalleryFieldRail({
  tag = "Property Showcase",
  title = "Residences Under Automated Management",
  items = [],
  className = "",
}: GalleryFieldRailProps) {
  const posts = items.map((item) => {
    const parts = (item.readout ?? "").split("•").map((s) => s.trim());
    const category = parts[0] || "24% Cut";
    const date = parts[1] || "100% Automated";

    return {
      title: item.title ?? "Luxury Property Residence",
      category,
      date,
      href: "#contact",
      imageSrc: item.imageSrc,
      imageAlt: item.imageAlt ?? item.title,
    };
  });

  return (
    <div aria-label={title} className={className}>
      <BlogFluidRail
        tag={tag}
        title={title}
        mutedTitle=""
        description="Every property in our portfolio receives 100% operational management, vetted local contractor routing, and real-time owner notifications."
        linkText="View Residence Details"
        items={posts}
        layout="rail"
      />
    </div>
  );
}
