import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { ICONS } from "../utils/icons";
import SmartImage from "./SmartImage";
import QuoteButton from "./QuoteButton";
import { TECH_EASE } from "./TechMotion";

export default function ServiceSection({ service, reverse }) {
  const Icon = ICONS[service.icon];
  return (
    <section
      id={service.id}
      className={`section overflow-hidden border-b border-slate-100 ${reverse ? "bg-slate-50/70" : "bg-white"}`}
    >
      <div className="container-x grid items-center gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: reverse ? 32 : -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: TECH_EASE }}
          whileHover={{ y: -4 }}
          className={`group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl ${
            reverse ? "md:order-2" : ""
          }`}
        >
          <SmartImage
            src={service.image}
            alt={service.title}
            Icon={Icon}
            className="h-72 w-full transition duration-500 group-hover:scale-[1.03] md:h-96"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: reverse ? -28 : 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: TECH_EASE }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            {Icon && <Icon size={14} />}
            <span>{service.waName}</span>
          </div>
          <h2 className="mt-3 text-3xl font-bold">{service.title}</h2>
          <p className="mt-3">{service.description}</p>
          <h3 className="mt-6 text-base font-bold">Features and benefits</h3>
          <ul className="mt-2 space-y-1.5 text-sm">
            {service.features.map((f, idx) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: 0.05 * idx, ease: TECH_EASE }}
                className="flex gap-2"
              >
                <Check size={16} className="mt-0.5 shrink-0 text-brand" />
                {f}
              </motion.li>
            ))}
          </ul>
          <h3 className="mt-6 text-base font-bold">What to expect</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {service.expect.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="mt-7 inline-block"
          >
            <QuoteButton service={service.waName} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
