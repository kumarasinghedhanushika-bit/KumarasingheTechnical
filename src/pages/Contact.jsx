import ContactSection from "../components/ContactSection";
import SEO from "../components/SEO";
import { PageHeroBanner } from "../components/TechMotion";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact"
        path="/contact"
        description="Contact Kumarasinghe Technical by phone, WhatsApp or email for a free quote."
      />
      <PageHeroBanner title="Contact us" subtitle="Reach out by phone, WhatsApp, or email for a quick quote." />
      <ContactSection />
    </>
  );
}
