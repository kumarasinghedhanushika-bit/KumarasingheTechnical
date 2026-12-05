import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Camera, ChevronRight, Network, Sun, Wrench, Zap } from "lucide-react";
import { serviceMessage, waLink } from "../utils/whatsapp";

const SERVICES = [
  {
    num: "01",
    id: "cctv",
    title: "CCTV Camera Installation & Maintenance",
    waName: "CCTV Installation & Maintenance",
    short: "Keep your home or business watched around the clock.",
    featuredExtra: "HD cameras, mobile viewing and scheduled servicing.",
    Icon: Camera,
    featured: true,
  },
  {
    num: "02",
    id: "networking",
    title: "Networking & Server Installation",
    waName: "Networking & Server Installation",
    short: "Reliable networks and servers set up properly.",
    Icon: Network,
  },
  {
    num: "03",
    id: "repair",
    title: "Laptop & Desktop Repair Services",
    waName: "Laptop & Desktop Repair",
    short: "Fast diagnosis and repair for slow or faulty computers.",
    Icon: Wrench,
  },
  {
    num: "04",
    id: "solar",
    title: "Off-Grid Solar Power System Installation",
    waName: "Off-Grid Solar Power Installation",
    short: "Independent solar power with battery backup.",
    Icon: Sun,
  },
  {
    num: "05",
    id: "electrical",
    title: "Electrical Installation & Maintenance",
    waName: "Electrical Installation & Maintenance",
    short: "Safe, tidy and code-compliant electrical work.",
    Icon: Zap,
  },
];

const EASE = [0.22, 1, 0.36, 1];
const ICON_SPRING = { type: "spring", stiffness: 300, damping: 22 };

function WhatsAppGlyph({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.01 3.2C8.94 3.2 3.2 8.93 3.2 16c0 2.26.6 4.47 1.72 6.42L3.1 28.8l6.55-1.72a12.77 12.77 0 0 0 6.36 1.69h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.06A12.73 12.73 0 0 0 16.01 3.2zm0 23.4h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.89 1.02 1.04-3.79-.25-.39A10.56 10.56 0 0 1 5.4 16c0-5.85 4.76-10.6 10.61-10.6 2.83 0 5.5 1.1 7.5 3.1a10.53 10.53 0 0 1 3.1 7.5c0 5.85-4.76 10.6-10.6 10.6zm5.82-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.35.53 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

function ServiceItemCard({ service, prefersReduced }) {
  const [active, setActive] = useState(false);
  const Icon = service.Icon;

  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: prefersReduced ? { duration: 0 } : { duration: 0.55, ease: EASE },
        },
      }}
      className={`h-full ${service.featured ? "lg:col-span-2" : ""}`}
    >
      <motion.article
        tabIndex={0}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setActive(false);
        }}
        animate={
          prefersReduced
            ? {}
            : { y: active ? -6 : 0 }
        }
        transition={prefersReduced ? { duration: 0 } : ICON_SPRING}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white px-7 py-7 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#E11D2E] focus-visible:ring-offset-2 ${
          active
            ? "border-[#E11D2E]/30 shadow-[0_18px_38px_-14px_rgba(225,29,46,0.22)]"
            : "border-slate-200 shadow-sm"
        }`}
      >
        {/* Top 3px animated red accent bar */}
        <motion.span
          initial={false}
          animate={{ scaleX: active ? 1 : 0 }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.35, ease: EASE }}
          style={{ transformOrigin: "left" }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#E11D2E]"
          aria-hidden="true"
        />

        {/* Faint number watermark */}
        <span
          className="pointer-events-none absolute right-6 top-5 select-none font-mono text-[40px] font-bold leading-none text-slate-100"
          aria-hidden="true"
        >
          {service.num}
        </span>

        {/* Light tinted icon tile */}
        <motion.span
          animate={
            prefersReduced
              ? {}
              : { scale: active ? 1.08 : 1, rotate: active ? -4 : 0 }
          }
          transition={prefersReduced ? { duration: 0 } : ICON_SPRING}
          className={`relative z-10 flex items-center justify-center rounded-xl bg-[#E11D2E]/[0.08] text-[#E11D2E] ${
            service.featured ? "h-14 w-14 lg:h-16 lg:w-16" : "h-14 w-14"
          }`}
        >
          <Icon size={service.featured ? 28 : 24} />
        </motion.span>

        {/* Reserved 2-line title height */}
        <h3 className="relative z-10 mt-5 min-h-[3.5rem] pr-12 font-display text-xl font-bold leading-snug text-navy-900">
          {service.title}
        </h3>

        <p className="relative z-10 mt-2 text-sm leading-relaxed text-slate-600">
          {service.short}
        </p>

        {service.featuredExtra && (
          <p className="relative z-10 mt-2 text-sm font-medium text-slate-700">
            {service.featuredExtra}
          </p>
        )}

        {/* Bottom action row pushed via mt-auto */}
        <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
          <Link
            to={`/services#${service.id}`}
            className="group/link inline-flex items-center gap-1 text-sm font-semibold text-[#E11D2E] transition hover:text-red-700"
          >
            <span>View details</span>
            <ChevronRight
              size={16}
              className="transition-transform duration-200 group-hover/link:translate-x-1"
            />
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to={`/contact?service=${service.id}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#E11D2E] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-110"
            >
              <span>Get a Quote</span>
              <ArrowRight size={14} className="text-white" />
            </Link>

            <a
              href={waLink(serviceMessage(service.waName))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp about ${service.title}`}
              title="Chat on WhatsApp"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-transparent text-[#25D366] transition hover:border-[#25D366]/60 hover:bg-[#25D366]/10"
            >
              <WhatsAppGlyph className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ServicesGrid() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="services" className="section bg-white">
      <div className="container-x">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.5, ease: EASE }}
        >
          <h2 className="text-3xl font-bold">Our services</h2>
          <p className="mt-2 max-w-xl">
            Everything your property needs to stay secure, connected and powered.
          </p>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            hidden: {},
            show: {
              transition: prefersReduced ? {} : { staggerChildren: 0.08 },
            },
          }}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <ServiceItemCard
              key={service.id}
              service={service}
              prefersReduced={Boolean(prefersReduced)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesGrid;
