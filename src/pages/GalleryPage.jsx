import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Gallery from "../components/Gallery";
import QuoteButton from "../components/QuoteButton";
import { gallery } from "../data/gallery";
import SEO from "../components/SEO";
import { PageHeroBanner, TechReveal } from "../components/TechMotion";

export default function GalleryPage() {
  return (
    <>
      <SEO
        title="Gallery"
        path="/gallery"
        description="Photo gallery of CCTV, networking, solar and electrical jobs completed by Kumarasinghe Technical."
      />
      <PageHeroBanner
        title="Our work gallery"
        subtitle="A look at some of the jobs we have completed. Scroll inside each card or tap a photo to enlarge it."
      />

      <section className="section">
        <div className="container-x">
          <Gallery items={gallery} />
        </div>
      </section>

      <section className="bg-slate-50 py-12 text-center">
        <TechReveal className="container-x">
          <h2 className="text-2xl font-bold">Want results like these?</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <QuoteButton label="Get a Free Quote" />
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link to="/contact" className="btn btn-outline">
                Contact details
              </Link>
            </motion.div>
          </div>
        </TechReveal>
      </section>
    </>
  );
}
