import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import { services } from "../data/services";
import SEO from "../components/SEO";
import { PageHeroBanner, TECH_EASE } from "../components/TechMotion";

export default function Projects() {
  const [cat, setCat] = useState("all");
  const list = cat === "all" ? projects : projects.filter((p) => p.category === cat);
  const tabs = [{ id: "all", waName: "All" }, ...services];

  return (
    <>
      <SEO
        title="Projects"
        path="/projects"
        description="Projects completed by Kumarasinghe Technical: CCTV, networking, solar and electrical work."
      />
      <PageHeroBanner title="Our projects" subtitle="Sample projects shown as demo content." />
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <motion.button
                key={t.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setCat(t.id)}
                className={`relative rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                  cat === t.id
                    ? "border-brand text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-brand"
                }`}
              >
                {cat === t.id && (
                  <motion.span
                    layoutId="projectsFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-brand"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{t.waName}</span>
              </motion.button>
            ))}
          </div>
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: TECH_EASE }}
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {list.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
