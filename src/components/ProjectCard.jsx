import { motion } from "framer-motion";
import { services } from "../data/services";
import { ICONS } from "../utils/icons";
import SmartImage from "./SmartImage";
import { TECH_EASE } from "./TechMotion";

export default function ProjectCard({ project }) {
  const s = services.find((x) => x.id === project.category);
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: TECH_EASE }}
      className="group overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:border-slate-300 hover:shadow-lg"
    >
      <div className="overflow-hidden">
        <SmartImage
          src={project.image}
          alt={project.title}
          Icon={ICONS[s?.icon]}
          className="h-48 w-full transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <span className="rounded bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand">{s?.waName}</span>
        <h3 className="mt-3 font-bold">{project.title}</h3>
        <p className="mt-1 text-sm">{project.description}</p>
      </div>
    </motion.article>
  );
}
