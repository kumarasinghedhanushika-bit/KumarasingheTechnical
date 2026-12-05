import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import usePageTitle from "../utils/usePageTitle";
import HeroSection from "../components/HeroSection";
import LiveSystemsShowcase from "../components/LiveSystemsShowcase";
import ServicesGrid from "../components/ServicesGrid";
import ConnectedSystemsSection from "../components/ConnectedSystemsSection";
import ProjectCard from "../components/ProjectCard";
import TestimonialsSection from "../components/TestimonialsSection";
import QuoteButton from "../components/QuoteButton";
import Gallery from "../components/Gallery";
import {
  TECH_EASE,
  TechGridBackground,
  TechReveal,
  TechStagger,
  TechStaggerItem,
} from "../components/TechMotion";
import { projects } from "../data/projects";
import { gallery } from "../data/gallery";
import { whyChoose, process } from "../data/content";
import SEO from "../components/SEO";
import { SITE } from "../config/site";

const schema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/logo.png`,
  telephone: SITE.phoneDisplay,
  email: SITE.email,
  address: { "@type": "PostalAddress", streetAddress: SITE.address, addressCountry: "LK" },
  areaServed: "Sri Lanka",
};

export default function Home() {
  usePageTitle();
  return (
    <>
      <SEO path="/" schema={schema} />
      <HeroSection />
      <LiveSystemsShowcase />
      <ServicesGrid />

      <section className="section bg-slate-50">
        <div className="container-x">
          <TechReveal>
            <h2 className="text-3xl font-bold">Why choose us</h2>
          </TechReveal>
          <TechStagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map(([t, d]) => (
              <TechStaggerItem key={t}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: TECH_EASE }}
                  className="h-full rounded-lg border border-slate-200/80 bg-white p-5 transition-shadow hover:border-brand/40 hover:shadow-md"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-brand-soft text-brand">
                    <Check size={18} />
                  </span>
                  <h3 className="mt-3 font-bold">{t}</h3>
                  <p className="mt-1 text-sm">{d}</p>
                </motion.div>
              </TechStaggerItem>
            ))}
          </TechStagger>
        </div>
      </section>

      <ConnectedSystemsSection />

      <section className="section">
        <div className="container-x">
          <TechReveal>
            <div className="flex items-end justify-between">
              <h2 className="text-3xl font-bold">Featured projects</h2>
              <Link to="/projects" className="text-sm font-semibold text-brand hover:underline">
                All projects
              </Link>
            </div>
            <p className="mt-1 text-xs text-slate-500">Demo content: replace with your real projects.</p>
          </TechReveal>
          <TechStagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <TechStaggerItem key={p.id}>
                <ProjectCard project={p} />
              </TechStaggerItem>
            ))}
          </TechStagger>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-x">
          <TechReveal>
            <h2 className="text-3xl font-bold">Our work gallery</h2>
            <p className="mt-2 max-w-xl">A look at some of the jobs we have completed. Scroll inside each card or tap a photo to enlarge it.</p>
          </TechReveal>
          <div className="mt-8">
            <Gallery items={gallery} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <TechReveal>
            <h2 className="text-3xl font-bold">How we work</h2>
          </TechReveal>
          <div className="relative mt-8">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: TECH_EASE }}
              className="pointer-events-none absolute left-10 right-10 top-1/2 hidden h-0.5 origin-left -translate-y-1/2 bg-gradient-to-r from-brand/30 via-sky-400/40 to-brand/30 md:block"
              aria-hidden="true"
            />
            <TechStagger stagger={0.12} className="relative grid gap-6 md:grid-cols-4">
              {process.map(([t, d], i) => (
                <TechStaggerItem key={t}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: TECH_EASE }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-5 transition-shadow hover:border-brand/50 hover:shadow-md"
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-brand">
                      Step {i + 1}
                    </span>
                    <h3 className="mt-2 font-bold">{t}</h3>
                    <p className="mt-1 text-sm">{d}</p>
                  </motion.div>
                </TechStaggerItem>
              ))}
            </TechStagger>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Contact CTA with matching dark-navy technical grid background */}
      <section className="relative overflow-hidden bg-navy-900 py-14 text-center text-white">
        <TechGridBackground subtle />
        <TechReveal className="container-x relative">
          <h2 className="text-2xl font-bold !text-white">Ready to get started?</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <QuoteButton label="Get a Free Quote" />
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link to="/contact" className="btn btn-light">
                Contact details
              </Link>
            </motion.div>
          </div>
        </TechReveal>
      </section>
    </>
  );
}
