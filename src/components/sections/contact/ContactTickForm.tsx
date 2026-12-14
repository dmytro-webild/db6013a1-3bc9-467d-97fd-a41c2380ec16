"use client";

import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

type ContactTickFormProps = {
  title?: string;
  labels?: { name?: string; email?: string; company?: string; message?: string };
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  readout?: string;
  ariaLabel?: string;
  className?: string;
};

export default function ContactTickForm({
  title = "Route Your Residence With Hostline",
  labels,
  submitText = "Submit Property For Onboarding",
  successText = "Thank you! We will review your property details and contact you within 24 hours.",
  sendingText = "Routing request...",
  errorText = "Submission failed. Please try again.",
  ariaLabel,
  className = "",
}: ContactTickFormProps) {
  return (
    <div id="contact" aria-label={ariaLabel ?? title} className={className}>
      <ContactFluidForm
        tag="Onboard Your Property"
        title={title}
        mutedTitle=""
        nameLabel={labels?.name ?? "Full Name"}
        emailLabel={labels?.email ?? "Email Address"}
        companyLabel={labels?.company ?? "Property Location & Type"}
        messageLabel={labels?.message ?? "Square Footage & Property Details"}
        placeholders={{
          name: "e.g. Sarah Jenkins",
          company: "e.g. Lake Geneva 4-Bedroom Villa",
          message: "Tell us about your property, guest capacity, and current setup...",
        }}
        submitText={submitText}
        successText={successText}
        sendingText={sendingText}
        errorText={errorText}
        variant="status"
        status={{
          online: "Hostline Routing Network Online",
          responseLabel: "Average Onboarding Time",
          responseValue: "< 48 Hours",
          queue: [
            { title: "50-Point Inspection Audit", meta: "Included", done: true },
            { title: "Smart Entry & Bell Setup", meta: "Automated", done: true },
            { title: "Vetted Local Contractor SLA", meta: "Active", done: true },
          ],
        }}
      />
    </div>
  );
}
