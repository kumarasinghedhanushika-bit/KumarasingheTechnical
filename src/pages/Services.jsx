import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ServiceSection from "../components/ServiceSection";
import { services } from "../data/services";
import SEO from "../components/SEO";
import { PageHeroBanner } from "../components/TechMotion";

export default function Services() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 50);
  }, [hash]);

  return (
    <>
      <SEO
        title="Services"
        path="/services"
        description="CCTV installation, networking & server installation, computer repair, off-grid solar systems and electrical installation and maintenance."
      />
      <PageHeroBanner title="Our services" subtitle="Five services, one dependable team." />
      {services.map((s, i) => (
        <ServiceSection key={s.id} service={s} reverse={i % 2 === 1} />
      ))}
    </>
  );
}
