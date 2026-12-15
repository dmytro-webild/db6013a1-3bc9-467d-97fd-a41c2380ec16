import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import AboutSection from "@/components/sections/about/AboutSection";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import PricingReadoutPlans from "@/components/sections/pricing/PricingReadoutPlans";
import ProcessGrowSteps from "@/components/sections/features/ProcessGrowSteps";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Your Property. Your Income. Our Expertise."
          description="Now accepting 5 founding luxury properties across the United States at a reduced fee. We handle 100% of guest care, cleaning, and maintenance for a flat 24% of booking revenue with zero setup fees."
          primaryButton={{
            text: "Explore Founding Offer",
            href: "#pricing"
          }}
          scrollHint="Scroll to explore"
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Our Expertise"
          title="Comprehensive Hospitality Management"
          items={[
            {
              label: "Property Oversight",
              title: "End-to-End Property Management",
              imageSrc: "https://img.b2bpic.net/free-photo/outdoor-swimming-pool-with-umbrella-chair-lounge-around-there-leisure-travel_74190-7876.jpg?_wi=1",
              imageAlt: "Outdoor luxury swimming pool lounge in Lake Geneva estate",
              description: "Complete property oversight, routine inspections, and preventive care for total peace of mind."
            },
            {
              label: "Housekeeping",
              title: "Five-Star Professional Cleaning",
              imageSrc: "https://img.b2bpic.net/free-photo/bedroom-space-apartment-with-grey-wall-two-lamps-cabinets_1262-12240.jpg",
              imageAlt: "Luxury master bedroom suite in Lake Geneva property",
              description: "Thorough turnaround cleaning by vetted local crews, premium linen service, and photo-verified inspections between stays."
            },
            {
              label: "Revenue Strategy",
              title: "Dynamic Revenue Optimization",
              imageSrc: "https://img.b2bpic.net/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694087.jpg?_wi=1",
              imageAlt: "Modern luxury Lake Geneva villa property patio",
              description: "Data-driven seasonal pricing models and local demand tuning to maximize your annual rental earnings."
            },
            {
              label: "Guest Hospitality",
              title: "24/7 Guest Communication",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-armchairs-around-table-windows_181624-28629.jpg?_wi=1",
              imageAlt: "Luxury home interior living room and dining room Lake Geneva",
              description: "Prompt reservation inquiries, digital keyless entry, and 24/7 guest support so you never deal with late calls."
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutSection" data-webild-section-id="AboutSection-1" data-section="about">
        <AboutSection />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Founding Opportunities"
          title="Luxury Residence Showcase"
          items={[
            {
              title: "Geneva Bay Lakefront Estate",
              readout: "Geneva Lake",
              imageSrc: "https://img.b2bpic.net/free-photo/outdoor-swimming-pool-with-umbrella-chair-lounge-around-there-leisure-travel_74190-7876.jpg?_wi=2",
              imageAlt: "Luxury lakefront estate in Lake Geneva Wisconsin"
            },
            {
              title: "Fontana Shoreline Villa",
              readout: "Fontana-on-Geneva-Lake",
              imageSrc: "https://img.b2bpic.net/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694087.jpg?_wi=2",
              imageAlt: "Luxurious villa in Fontana Lake Geneva"
            },
            {
              title: "Linn Township Waterfront Haven",
              readout: "Linn Township, WI",
              imageSrc: "https://img.b2bpic.net/free-photo/view-hotel-pool_23-2150683435.jpg",
              imageAlt: "Lake Geneva waterfront villa patio and pool"
            },
            {
              title: "Williams Bay Luxury Residence",
              readout: "Williams Bay, WI",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-armchairs-around-table-windows_181624-28629.jpg?_wi=2",
              imageAlt: "Williams Bay luxury residence interior"
            },
            {
              title: "Loramoor Estate Sanctuary",
              readout: "Lake Geneva, WI",
              imageSrc: "https://img.b2bpic.net/free-photo/luxury-pool-villa-spectacular-contemporary-design-digital-art-real-estate-home-house-property-generative-ai-illustration_1258-151615.jpg",
              imageAlt: "Loramoor Lake Geneva estate pool view"
            },
            {
              title: "Cedar Point Harbor House",
              readout: "Cedar Point, WI",
              imageSrc: "https://img.b2bpic.net/free-photo/view-luxurious-villa-with-modern-architectural-design_23-2151694153.jpg?_wi=2",
              imageAlt: "Cedar Point harbor lakefront villa"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingReadoutPlans" data-webild-section-id="PricingReadoutPlans-1" data-section="pricing">
        <PricingReadoutPlans
          tag="Fee Structure"
          title="Transparent 24% Cut. No Setup Fees."
          items={[
            {
              name: "Standard Model",
              price: "24%",
              period: "of booking revenue",
              description: "Complete full-service management with zero setup fees or monthly fixed costs.",
              features: [
                "Flat 24% booking revenue cut",
                "Zero setup or onboarding fees",
                "Local cleaning crew dispatch",
                "24/7 guest & maintenance care"
              ],
              button: {
                text: "Apply For Founding Spot",
                href: "#contact"
              }
            },
            {
              name: "Founding 5 Offer",
              price: "20%",
              period: "for year one",
              description: "Exclusive reduced rate for our first 5 founding luxury properties across the United States.",
              features: [
                "Reduced 20% management cut",
                "Priority onboarding & photography",
                "Direct founder account oversight",
                "Dynamic revenue optimization"
              ],
              button: {
                text: "Claim Founding Spot",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessGrowSteps" data-webild-section-id="ProcessGrowSteps-1" data-section="process">
        <ProcessGrowSteps
          title="Seamless Four-Step Launch"
          items={[
            {
              title: "01 Connect: Share your property details & schedule a direct consultation with William Basedow."
            },
            {
              title: "02 Onboard: We perform a white-glove inspection & set up smart locks and keyless entry."
            },
            {
              title: "03 Launch: Professional listings go live with dynamic pricing and top local cleaning crews ready."
            },
            {
              title: "04 Earn: Enjoy effortless monthly payouts while we handle 100% of guest hospitality."
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaParticleRock" data-webild-section-id="CtaParticleRock-1" data-section="cta">
        <CtaParticleRock
          title="Ready for Effortless 24% Property Management?"
          description="Partner with Hostline for premium luxury property management across the United States. We handle cleaning, repairs, guest support, and listings so you receive 76% net owner income."
          primaryButton={{
            text: "Request Direct Founder Proposal",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Interactive Demo",
            href: "/management"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Start Your Property Partnership"
          submitText="Book Direct Founder Consultation"
          successText="Thank you. Founder William Basedow will personally reach out to discuss your luxury property."
          readout="42.59N, 88.43W"
          sendingText="Sending..."
          errorText="Submission failed. Please try again."
          labels={{
            name: "Full Name",
            phone: "Phone Number",
            email: "Email Address",
            company: "Property Location & Bedrooms",
            message: "Square Footage & Property Details"
          }}
        />
      </div>
    </>
  );
}
