import ManagementDemoSection from "@/components/sections/management/ManagementDemoSection";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";

export default function ManagementPage() {
  return (
    <div className="pt-20">
      <div id="management" data-webild-section="ManagementDemoSection" data-webild-section-id="ManagementDemoSection-1" data-section="management">
        <ManagementDemoSection />
      </div>

      <div id="cta" data-webild-section="CtaParticleRock" data-webild-section-id="CtaParticleRock-2" data-section="cta">
        <CtaParticleRock
          title="Ready for Effortless 24% Property Management?"
          description="Get started with Hostline today. We handle cleaning, maintenance, guest dispatches, and listings while you receive maximum passive rental income."
          primaryButton={{
            text: "Request Free Analysis",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Back to Home",
            href: "/"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-2" data-section="contact">
        <ContactTickForm
          title="Start Your Hands-Off Partnership"
          submitText="Request Owner Proposal"
          successText="Thank you. Our executive management team will reach out with your 24% revenue forecast."
          readout="25.76N, 80.19W"
          sendingText="Sending..."
          errorText="Submission failed. Please try again."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Property Address / City",
            message: "Property Type & Bedrooms"
          }}
        />
      </div>
    </div>
  );
}
