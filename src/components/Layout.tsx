import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="contour">
      <div className="kit-pattern" aria-hidden="true">
        <ContourLinesBackground className="text-foreground/8" />
      </div>
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="HOSTLINE"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Live Feed Demo",
              href: "#live-demo"
            },
            {
              name: "How It Works",
              href: "#process"
            },
            {
              name: "24% Cut & Model",
              href: "#pricing"
            },
            {
              name: "Residences",
              href: "#gallery"
            }
          ]}
          primaryButton={{
            text: "Get Started",
            href: "#contact"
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
            "Miami, Florida",
            "Aspen, Colorado",
            "Lake Geneva, Wisconsin"
          ]}
          columns={[
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#hero"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Portfolio",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Management",
              links: [
                {
                  text: "Property Oversight",
                  href: "#services"
                },
                {
                  text: "Revenue Strategy",
                  href: "#pricing"
                },
                {
                  text: "Launch Timeline",
                  href: "#process"
                }
              ]
            },
            {
              title: "Owners",
              links: [
                {
                  text: "Revenue Estimator",
                  href: "#pricing"
                },
                {
                  text: "Private Consultation",
                  href: "#contact"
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
          copyright="© 2026 HOSTLINE Management. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/view-luxurious-villa-with-modern-architectural-design_23-2151694153.jpg?_wi=2"
          imageAlt="Luxurious modern waterfront estate managed by HOSTLINE"
          ariaLabel="Site footer"
        />
      </footer>
    </div>
  );
}
