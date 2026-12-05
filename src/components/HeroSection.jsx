import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import { SITE } from "../config/site";
import { waLink, generalMessage } from "../utils/whatsapp";

export const HERO_CONTENT = {
  phoneDisplay: "077 154 4166",
  phoneHref: `tel:+${SITE.whatsappNumber}`,
  whatsappNumber: SITE.whatsappNumber,
  badges: [
    "11+ Years Experience",
    "500+ Installations",
    "Island-wide Service",
    "Same-Day Response",
  ],
  headlineLines: [
    { prefix: "Powering Homes & ", highlight: "Businesses" },
    { text: "Across Sri Lanka with Reliable" },
    { text: "Tech & Electrical Solutions" },
  ],
  subtext:
    "Serving Kalutara and island-wide since 2014. CCTV, networking, computer repair, off-grid solar and electrical work. Fast, professional and dependable.",
  stats: [
    { value: "30+", label: "Services Offered" },
    { value: "11+", label: "Years Experience" },
    { value: "5", label: "Core Specialities" },
    { value: "24/7", label: "Support Available" },
  ],
  heroImage: "/images/hero.jpg",
};

const HERO_EASE = [0.22, 1, 0.36, 1];

function HeroStatNumber({ value, prefersReduced }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  const [num, setNum] = useState(prefersReduced && target !== null ? target : 0);

  useEffect(() => {
    if (prefersReduced || !inView || target === null) return;
    const controls = animate(0, target, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => setNum(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, prefersReduced, target]);

  if (target === null) return <span>{value}</span>;
  const shown = prefersReduced ? target : num;

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <span>{shown}</span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#0B1F3A] text-white">
      {/* Low-quality backdrop / blur placeholder + full-bleed Ken Burns hero image */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#0B1F3A] via-slate-900 to-[#0a1428]"
        aria-hidden="true"
      />
      {!imgErr && (
        <motion.img
          src={HERO_CONTENT.heroImage}
          alt=""
          loading="eager"
          fetchPriority="high"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgErr(true)}
          initial={prefersReduced ? false : { scale: 1 }}
          animate={prefersReduced ? {} : { scale: 1.06 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }
          }
          style={{ willChange: prefersReduced ? "auto" : "transform" }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Left-darker navy gradient overlay (85% to 35% left to right) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(11, 31, 58, 0.85) 0%, rgba(11, 31, 58, 0.62) 55%, rgba(11, 31, 58, 0.35) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Faint dotted grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(rgba(226, 232, 240, 0.55) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      {/* Horizontal scan line (4s infinite loop at 0.12 opacity, screen blend) */}
      {!prefersReduced && (
        <motion.div
          animate={{ y: ["-5vh", "95vh"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          style={{ willChange: "transform" }}
          className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-sky-300 to-transparent opacity-[0.12] mix-blend-screen"
          aria-hidden="true"
        />
      )}

      <div className="container-x relative flex w-full flex-col pb-8 pt-24 sm:pt-28">
        <motion.div
          initial={prefersReduced ? false : "hidden"}
          animate="show"
          variants={{
            hidden: {},
            show: {},
          }}
        >
          {/* 1. Trust badge row: 0.20s delay, 12px slide up, staggerChildren 0.08 */}
          <motion.ul
            initial={prefersReduced ? false : "hidden"}
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { delayChildren: 0.2, staggerChildren: 0.08 },
              },
            }}
            className="no-scrollbar -mx-5 flex flex-nowrap gap-2.5 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {HERO_CONTENT.badges.map((label) => (
              <motion.li
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: HERO_EASE } },
                }}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#E11D2E]/30 bg-[#0B1F3A]/40 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" aria-hidden="true" />
                <span>{label}</span>
              </motion.li>
            ))}
          </motion.ul>

          {/* 2. Headline: 3 lines on desktop, line-by-line overflow-hidden reveal starting 0.40s */}
          <h1 className="mt-6 max-w-[60ch] text-[32px] font-extrabold leading-[1.08] tracking-tight !text-white sm:text-5xl lg:text-[54px]">
            {HERO_CONTENT.headlineLines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.45, delay: 0.4 + i * 0.1, ease: HERO_EASE }
                  }
                  className="block"
                >
                  {line.highlight ? (
                    <>
                      {line.prefix}
                      <span className="relative inline-block text-[#E11D2E]">
                        {line.highlight}
                        <motion.span
                          initial={prefersReduced ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { duration: 0.5, delay: 0.95, ease: HERO_EASE }
                          }
                          style={{ transformOrigin: "left" }}
                          className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-[#E11D2E]"
                          aria-hidden="true"
                        />
                      </span>
                    </>
                  ) : (
                    line.text
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* 3. Sub-text & CTAs: fade up together at 0.90s, 20px travel */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.9, ease: HERO_EASE }
            }
          >
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {HERO_CONTENT.subtext}
            </p>

            {/* 4. Two CTAs: full width stacked on mobile */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <motion.a
                whileHover={prefersReduced ? {} : { y: -2 }}
                whileTap={prefersReduced ? {} : { scale: 0.98 }}
                href={waLink(generalMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full bg-[#E11D2E] !px-6 !py-3.5 text-white shadow-lg shadow-[#E11D2E]/25 transition hover:brightness-110 sm:w-auto"
              >
                <span>Get a Free Quote</span>
                <ArrowRight size={18} />
              </motion.a>

              <motion.a
                whileHover={prefersReduced ? {} : { y: -2 }}
                whileTap={prefersReduced ? {} : { scale: 0.98 }}
                href={HERO_CONTENT.phoneHref}
                className="btn w-full border border-white/20 bg-white/5 !px-6 !py-3.5 text-white backdrop-blur-sm transition hover:bg-white/15 sm:w-auto"
              >
                <Phone size={18} />
                <span>Call {HERO_CONTENT.phoneDisplay}</span>
              </motion.a>
            </div>
          </motion.div>

          {/* 5. Stats row: 2x2 on mobile, vertical white/10 dividers on desktop */}
          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-y-5 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-white/10">
            {HERO_CONTENT.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${idx === 0 ? "sm:pr-6" : "sm:px-6"} ${idx === 3 ? "sm:pr-0" : ""}`}
              >
                <dt className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  <HeroStatNumber value={stat.value} prefersReduced={prefersReduced} />
                </dt>
                <dd className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-300">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>

          {/* Scroll cue centered below stats row */}
          <div className="mt-8 flex justify-center">
            <a
              href="#services"
              className="group inline-flex flex-col items-center gap-1 text-xs font-semibold uppercase tracking-widest text-slate-300 transition hover:text-white"
            >
              <span>Our Services</span>
              <motion.span
                animate={prefersReduced ? {} : { y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown size={18} className="text-[#E11D2E] group-hover:text-white" />
              </motion.span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
