import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import LiveNotificationDemo from "@/components/sections/demo/LiveNotificationDemo";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import PricingReadoutPlans from "@/components/sections/pricing/PricingReadoutPlans";
import ProcessGrowSteps from "@/components/sections/features/ProcessGrowSteps";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="24% Management Cut"
        brand="HOSTLINE"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="We Route The Work. You Enjoy The Returns."
          description="Hostline dispatches top-rated local cleaners and repair crews for your home. We manage 100% of operations for a simple 24% cut, keeping you informed with live phone alerts for doorbells, fixes, and turnovers."
          primaryButton={{
            text: "See Live Phone Demo",
            href: "#live-demo"
          }}
          readoutValue={24}
          readoutUnit="%"
          readoutCaption="Flat revenue cut paid by home owners for full operational handling"
          scrollHint="Scroll to explore"
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Full-Service Routing"
          title="We Handle The Work. You Get Live Alerts."
          items={[
            {
              label: "Vendor Dispatch",
              title: "Local Repairs & Maintenance Routing",
              imageSrc: "https://img.b2bpic.net/free-photo/outdoor-swimming-pool-with-umbrella-chair-lounge-around-there-leisure-travel_74190-7876.jpg?_wi=1",
              imageAlt: "Luxury home outdoor swimming pool and patio area needing regular maintenance",
              description: "We don't use slow internal crews — we dispatch top licensed local plumbers, electricians, and handymen the moment an issue arises, with live repair notifications sent to your phone."
            },
            {
              label: "Housekeeping",
              title: "Vetted Professional Cleaning Teams",
              imageSrc: "https://img.b2bpic.net/free-photo/bedroom-space-apartment-with-grey-wall-two-lamps-cabinets_1262-12240.jpg",
              imageAlt: "Immaculate luxury bedroom suite after turnover cleaning",
              description: "Turnover housekeeping is routed to verified local cleaning companies with strict 50-point quality inspections verified before every guest check-in."
            },
            {
              label: "Smart Alerts",
              title: "Ring Doorbell & Phone Notifications",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-girl-talking-phone-touching-screen-tablet_1157-1988.jpg",
              imageAlt: "Homeowner receiving live smartphone notifications about property events",
              description: "Get real-time mobile push notifications when the doorbell rings, smart locks unlock, turnover cleaning finishes, or a leaky pipe gets repaired."
            },
            {
              label: "Fee Structure",
              title: "Transparent 24% Revenue Cut",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-showing-stock-demand-surge-large-display_482257-116045.jpg",
              imageAlt: "Revenue growth graph displaying property owner returns",
              description: "Home owners pay us a simple 24% cut of rental earnings for complete operational management, vendor routing, guest support, and owner app tracking."
            }
          ]}
        />
      </div>

      <div id="live-demo" data-webild-section="LiveNotificationDemo" data-webild-section-id="LiveNotificationDemo-1" data-section="live-demo">
        <LiveNotificationDemo />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Property Showcase"
          title="Residences Under Automated Management"
          items={[
            {
              title: "Lake Geneva Waterfront Estate",
              readout: "24% Cut • $6,800 Net/Mo",
              imageSrc: "https://img.b2bpic.net/free-photo/outdoor-swimming-pool-with-umbrella-chair-lounge-around-there-leisure-travel_74190-7876.jpg?_wi=2",
              imageAlt: "luxury waterfront lake house estate in lake geneva wisconsin"
            },
            {
              title: "Oceanfront Glass Estate",
              readout: "24% Cut • $5,200 Net/Mo",
              imageSrc: "https://img.b2bpic.net/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694087.jpg",
              imageAlt: "Luxurious villa with modern architectural design"
            },
            {
              title: "Skyline Penthouse Residence",
              readout: "24% Cut • 98% Occupancy",
              imageSrc: "https://img.b2bpic.net/free-photo/grey-concrete-building-daytime_250224-255.jpg",
              imageAlt: "modern office building exterior"
            },
            {
              title: "Highland Mountain Retreat",
              readout: "24% Cut • 4.99 Rating",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-armchairs-around-table-windows_181624-28629.jpg",
              imageAlt: "Vertical shot of armchairs around the table behind the windows"
            },
            {
              title: "Harbor View Villa",
              readout: "24% Cut • 95% Occupancy",
              imageSrc: "https://img.b2bpic.net/free-photo/view-hotel-pool_23-2150683435.jpg",
              imageAlt: "View of hotel pool"
            },
            {
              title: "Metropolitan Luxury Suite",
              readout: "24% Cut • 4.97 Rating",
              imageSrc: "https://img.b2bpic.net/free-photo/luxury-pool-villa-spectacular-contemporary-design-digital-art-real-estate-home-house-property-generative-ai-illustration_1258-151615.jpg",
              imageAlt: "Luxury pool villa spectacular contemporary design digital art real estate home house and property Generative AI illustration"
            },
            {
              title: "Coastal Hillside Estate",
              readout: "24% Cut • 100% Automated",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-senior-man-carrying-woman-indoors_23-2148268628.jpg",
              imageAlt: "Front view senior man carrying woman indoors"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingReadoutPlans" data-webild-section-id="PricingReadoutPlans-1" data-section="pricing">
        <PricingReadoutPlans
          tag="Management Model"
          title="Transparent 24% Cut. Zero Overhead For Owners."
          items={[
            {
              name: "Standard Property",
              price: "24%",
              period: "cut of rental earnings",
              description: "Home owners pay a simple 24% fee for full-service vendor routing and operation management.",
              features: [
                "Local cleaning & turnover dispatch",
                "Contractor repair routing (plumbers, handymen)",
                "Live phone notifications for all events",
                "Ring doorbell & smart entry integration",
                "24/7 guest communications & pricing"
              ],
              button: {
                text: "Get Started",
                href: "#contact"
              }
            },
            {
              name: "Luxury Estate",
              price: "24%",
              period: "cut of rental earnings",
              description: "Tailored management routing for high-value luxury residences and multi-home portfolios.",
              features: [
                "Bespoke vendor SLA & priority dispatch",
                "Dedicated account manager",
                "Custom owner portal & financial reports",
                "Full operational coverage & ring monitoring"
              ],
              button: {
                text: "Request Consultation",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessGrowSteps" data-webild-section-id="ProcessGrowSteps-1" data-section="process">
        <ProcessGrowSteps
          title="How We Do All The Work For You"
          items={[
            {
              title: "01 Onboard & Inspect: We audit your property and connect it to our automated vendor routing network."
            },
            {
              title: "02 Dispatch Local Teams: We route housecleaning and repairs to top-rated local cleaners and licensed contractors."
            },
            {
              title: "03 Live Phone Notifications: Track your property on your phone when doorbells ring, repairs finish, or guests check in."
            },
            {
              title: "04 Effortless Earnings: Enjoy passive rental income. We take our 24% cut and deposit your revenue stress-free."
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaParticleRock" data-webild-section-id="CtaParticleRock-1" data-section="cta">
        <CtaParticleRock
          title="Ready For Hands-Off Property Revenue?"
          description="Partner with Hostline for 100% operational routing, local cleaner dispatch, and live phone notifications for a simple 24% cut."
          primaryButton={{
            text: "Book Private Consultation",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Phone Demo",
            href: "#live-demo"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Automate Your Property Today"
          submitText="Book Consultation"
          successText="Thank you. Our luxury property management team will contact you shortly."
          readout="24% Flat Cut"
          sendingText="Sending..."
          errorText="Submission failed. Please try again."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Property Location & Type",
            message: "Square Footage & Property Details"
          }}
        />
      </div>
    </>
  );
}
