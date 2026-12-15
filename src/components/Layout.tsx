import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
      <LoaderSignalDot brand="HOSTLINE" readout="Luxury Hospitality" introDelay={1.4} />
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="HOSTLINE"
          navItems={[
            {
              name: "About Founder",
              href: "/#about"
            },
            {
              name: "Services",
              href: "/#services"
            },
            {
              name: "24% Model & Demo",
              href: "/management"
            },
            {
              name: "Founding Residences",
              href: "/#gallery"
            },
            {
              name: "24% Fee & Pricing",
              href: "/#pricing"
            },
            {
              name: "Launch Steps",
              href: "/#process"
            }
          ]}
          primaryButton={{
            text: "Get Started",
            href: "/#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterFieldWordmark
          brand="HOSTLINE"
          offices={[
            "Lake Geneva, Wisconsin"
          ]}
          columns={[
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "/#about"
                },
                {
                  text: "Services",
                  href: "/#services"
                },
                {
                  text: "Residences",
                  href: "/#gallery"
                }
              ]
            },
            {
              title: "Management",
              links: [
                {
                  text: "24% Model & Demo",
                  href: "/management"
                },
                {
                  text: "Property Oversight",
                  href: "/#services"
                },
                {
                  text: "Fee Structure",
                  href: "/#pricing"
                },
                {
                  text: "Launch Timeline",
                  href: "/#process"
                }
              ]
            },
            {
              title: "Owners",
              links: [
                {
                  text: "24% Calculator",
                  href: "/#pricing"
                },
                {
                  text: "Direct Consultation",
                  href: "/#contact"
                }
              ]
            },
            {
              title: "Social",
              links: [
                {
                  text: "LinkedIn",
                  href: "#"
                },
                {
                  text: "Instagram",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="2026 HOSTLINE Management. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/view-luxurious-villa-with-modern-architectural-design_23-2151694153.jpg?_wi=2"
          imageAlt="Luxurious modern waterfront estate managed by HOSTLINE"
          ariaLabel="Site footer"
        />
      </footer>
    </div>
  );
}
