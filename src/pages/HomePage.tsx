import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import PricingReadoutPlans from "@/components/sections/pricing/PricingReadoutPlans";
import ProcessGrowSteps from "@/components/sections/features/ProcessGrowSteps";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="$5,200 Avg. Monthly Revenue"
        brand="HOSTLINE"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Your Property. Your Income. Our Expertise."
          description="Unlock luxury rental earnings effortlessly. We handle operations so you enjoy maximum returns."
          primaryButton={{
            text: "Discover Potential",
            href: "#pricing"
          }}
          readoutValue={38.5}
          readoutUnit="%"
          readoutCaption="Average occupancy 88%, net revenue $5,200"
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
              imageSrc: "https://img.b2bpic.net/free-photo/outdoor-swimming-pool-with-umbrella-chair-lounge-around-there-leisure-travel_74190-7876.jpg",
              imageAlt: "Outdoor swimming pool with umbrella chair lounge around there for leisure travel",
              description: "Complete property oversight, routine inspections, and preventive care for total peace of mind."
            },
            {
              label: "Housekeeping",
              title: "Five-Star Professional Cleaning",
              imageSrc: "https://img.b2bpic.net/free-photo/bedroom-space-apartment-with-grey-wall-two-lamps-cabinets_1262-12240.jpg",
              imageAlt: "Bedroom space in apartment with grey wall, two lamps and cabinets.",
              description: "Thorough turnaround cleaning, premium linen service, and white-glove inspections between every stay."
            },
            {
              label: "Revenue Strategy",
              title: "Dynamic Revenue Optimization",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-showing-stock-demand-surge-large-display_482257-116045.jpg",
              imageAlt: "Businessman showing stock demand surge in large display",
              description: "Data-driven pricing models and seasonal occupancy tuning to maximize your annual rental income."
            },
            {
              label: "Guest Hospitality",
              title: "24/7 Guest Communication",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-girl-talking-phone-touching-screen-tablet_1157-1988.jpg",
              imageAlt: "Smiling girl talking on the phone and touching the screen of a tablet",
              description: "Prompt reservation inquiries, bespoke concierge assistance, and guest support around the clock."
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Property Showcase"
          title="Curated Portfolio Performance"
          items={[
            {
              title: "Oceanfront Glass Estate",
              readout: "$5,200 Net/Mo",
              imageSrc: "https://img.b2bpic.net/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694087.jpg",
              imageAlt: "Luxurious villa with modern architectural design"
            },
            {
              title: "Skyline Penthouse Residence",
              readout: "98% Occupancy",
              imageSrc: "https://img.b2bpic.net/free-photo/grey-concrete-building-daytime_250224-255.jpg",
              imageAlt: "modern office building exterior"
            },
            {
              title: "Highland Mountain Retreat",
              readout: "4.99 Rating",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-armchairs-around-table-windows_181624-28629.jpg",
              imageAlt: "Vertical shot of armchairs around the table behind the windows"
            },
            {
              title: "Harbor View Villa",
              readout: "95% Occupancy",
              imageSrc: "https://img.b2bpic.net/free-photo/view-hotel-pool_23-2150683435.jpg",
              imageAlt: "View of hotel pool"
            },
            {
              title: "Metropolitan Luxury Suite",
              readout: "4.97 Rating",
              imageSrc: "https://img.b2bpic.net/free-photo/luxury-pool-villa-spectacular-contemporary-design-digital-art-real-estate-home-house-property-generative-ai-illustration_1258-151615.jpg",
              imageAlt: "Luxury pool villa spectacular contemporary design digital art real estate home house and property Generative AI illustration"
            },
            {
              title: "Coastal Hillside Estate",
              readout: "100% Verified",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-senior-man-carrying-woman-indoors_23-2148268628.jpg",
              imageAlt: "Front view senior man carrying woman indoors"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingReadoutPlans" data-webild-section-id="PricingReadoutPlans-1" data-section="pricing">
        <PricingReadoutPlans
          tag="Financials"
          title="Estimated Owner Revenue Projections"
          items={[
            {
              name: "Moderate Yield",
              price: "$5,200",
              period: "/ month",
              description: "Projected monthly owner revenue based on standard occupancy.",
              features: [
                "Optimized dynamic pricing",
                "Annual earnings forecast",
                "Operating cost analysis",
                "Management fee transparency"
              ],
              button: {
                text: "Request Analysis",
                href: "#contact"
              }
            },
            {
              name: "Custom Estate",
              price: "Custom",
              period: "quote",
              description: "Tailored management strategy for high-value luxury residences.",
              features: [
                "Bespoke yield strategy",
                "Dedicated account manager",
                "Custom financial reporting",
                "Full operational coverage"
              ],
              button: {
                text: "Request Analysis",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessGrowSteps" data-webild-section-id="ProcessGrowSteps-1" data-section="process">
        <ProcessGrowSteps
          title="Seamless Launch Timeline"
          items={[
            {
              title: "01 Connect: Share your property details and investment goals"
            },
            {
              title: "02 Prepare: Develop a bespoke management strategy and design plan"
            },
            {
              title: "03 Launch: Create optimized listings across exclusive channels"
            },
            {
              title: "04 Earn: Enjoy effortless rental income while we handle operations"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaParticleRock" data-webild-section-id="CtaParticleRock-1" data-section="cta">
        <CtaParticleRock
          title="Your Property's Next Chapter Starts Here"
          description="Partner with Hostline for full-service short-term management and effortless luxury rental income."
          primaryButton={{
            text: "Request Consultation",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Estimate Revenue",
            href: "#pricing"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Feedback"
          title="Partners in Prosperity"
          items={[
            {
              quote: "Hostline elevated our coastal villa occupancy while delivering completely hands-off income every month.",
              name: "Jordan Kelly",
              role: "Property Owner, Coastal Villa",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-young-woman-relax-smile-leisure-vacation-around-swimming-pool-resort-hotel_74190-14525.jpg",
              imageAlt: "Portrait beautiful young woman relax smile leisure on vacation around swimming pool in resort hotel"
            },
            {
              quote: "Their five-star hospitality standards and dynamic pricing tripled our annual luxury rental returns.",
              name: "Hannah Barnes",
              role: "Estate Owner, Waterfront",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-woman-beautiful-lace-dress-beside-rooftop-pool_231208-6837.jpg",
              imageAlt: "Young woman Woman in beautiful lace dress beside rooftop pool"
            },
            {
              quote: "From guest reception to immaculate turnover cleaning, our mountain retreat is managed flawlessly.",
              name: "Ethan Sullivan",
              role: "Homeowner, Mountain Retreat",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-woman-standing-with-coffee-near-window_7502-9288.jpg",
              imageAlt: "Attractive woman standing with coffee near window"
            },
            {
              quote: "The owner performance reports provide complete financial clarity without any operational stress.",
              name: "Lauren Okafor",
              role: "Portfolio Owner, Luxury Estates",
              imageSrc: "https://img.b2bpic.net/free-photo/view-luxurious-villa-with-modern-architectural-design_23-2151694153.jpg?_wi=1",
              imageAlt: "luxurious modern villa in misty landscape"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Your Property's Next Chapter"
          submitText="Book Consultation"
          successText="Thank you. Our luxury management team will contact you shortly."
          readout="25.76N, 80.19W"
          sendingText="Sending..."
          errorText="Submission failed. Please try again."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Property Location & Type",
            message: "Square Footage & Details"
          }}
        />
      </div>
    </>
  );
}
