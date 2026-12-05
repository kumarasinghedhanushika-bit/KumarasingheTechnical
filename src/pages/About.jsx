import { Check, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import QuoteButton from "../components/QuoteButton";
import SEO from "../components/SEO";
import { about, whyChoose } from "../data/content";
import { PageHeroBanner, TECH_EASE, TechReveal, TechStagger, TechStaggerItem } from "../components/TechMotion";

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        path="/about"
        description="Learn about Kumarasinghe Technical, our mission, expertise and why customers choose us."
      />
      <PageHeroBanner title="About us" subtitle="Dependable technology, security, solar, and electrical expertise." />

      <section className="section">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <TechReveal>
            <h2 className="text-2xl font-bold">Who we are</h2>
            <p className="mt-3 leading-relaxed">{about.intro}</p>

            <h2 className="mt-8 text-2xl font-bold">Our expertise</h2>
            <TechStagger className="mt-4 grid gap-2.5 sm:grid-cols-2" stagger={0.07}>
              {about.expertise.map((e) => (
                <TechStaggerItem key={e}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2, ease: TECH_EASE }}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 shadow-sm"
                  >
                    <Cpu size={16} className="shrink-0 text-brand" />
                    <span>{e}</span>
                  </motion.div>
                </TechStaggerItem>
              ))}
            </TechStagger>
          </TechReveal>

          <TechStagger className="space-y-5" stagger={0.09}>
            <TechStaggerItem>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: TECH_EASE }}
                className="rounded-lg border border-slate-200 bg-white p-6 transition-shadow hover:border-brand/50 hover:shadow-md"
              >
                <h3 className="font-bold">Mission</h3>
                <p className="mt-2 text-sm">{about.mission}</p>
              </motion.div>
            </TechStaggerItem>

            <TechStaggerItem>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: TECH_EASE }}
                className="rounded-lg border border-slate-200 bg-white p-6 transition-shadow hover:border-brand/50 hover:shadow-md"
              >
                <h3 className="font-bold">Vision</h3>
                <p className="mt-2 text-sm">{about.vision}</p>
              </motion.div>
            </TechStaggerItem>

            <TechStaggerItem>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: TECH_EASE }}
                className="rounded-lg border border-brand/20 bg-brand-soft p-6 transition-shadow hover:shadow-md"
              >
                <h3 className="font-bold">Why customers choose us</h3>
                <ul className="mt-2.5 space-y-1.5 text-sm">
                  {whyChoose.map(([t]) => (
                    <li key={t} className="flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-brand" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </TechStaggerItem>

            <TechStaggerItem>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="inline-block">
                <QuoteButton label="Get a Free Quote" />
              </motion.div>
            </TechStaggerItem>
          </TechStagger>
        </div>
      </section>
    </>
  );
}
