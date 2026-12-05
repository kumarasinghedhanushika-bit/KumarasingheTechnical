import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView } from "framer-motion";

export const TECH_EASE = [0.22, 1, 0.36, 1];

export function TechReveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: TECH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TechStagger({ children, className = "", stagger = 0.09, delayChildren = 0.05 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TechStaggerItem({ children, className = "" }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: TECH_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CountUpValue({ value, duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(target !== null ? `0${suffix}` : value);

  useEffect(() => {
    if (!inView || target === null) return;
    const controls = animate(0, target, {
      duration,
      ease: TECH_EASE,
      onUpdate: (latest) => setDisplay(`${Math.round(latest)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, target, suffix, duration]);

  return <span ref={ref}>{display}</span>;
}

const CIRCUIT_NODES = [
  { top: "18%", left: "8%", delay: 0 },
  { top: "28%", right: "10%", delay: 0.9 },
  { top: "68%", left: "14%", delay: 1.5 },
  { top: "74%", right: "16%", delay: 0.4 },
  { top: "45%", right: "6%", delay: 1.9 },
];

export function TechGridBackground({ subtle = false }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Precision engineering grid */}
      <div
        className={`absolute inset-0 ${subtle ? "opacity-[0.12]" : "opacity-[0.18]"}`}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.22) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient technical glow orbs matching brand red + cool cyan */}
      <motion.div
        animate={{ opacity: [0.16, 0.3, 0.16], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand/25 blur-3xl"
      />
      <motion.div
        animate={{ opacity: [0.12, 0.24, 0.12], scale: [1.05, 1, 1.05] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl"
      />

      {/* Subtle horizontal scanner sweep */}
      <motion.div
        animate={{ y: ["-10%", "110%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/35 to-transparent shadow-[0_0_12px_rgba(56,189,248,0.35)]"
      />

      {/* Subtle pulsing circuit / telemetry nodes */}
      {!subtle &&
        CIRCUIT_NODES.map((node, idx) => (
          <motion.span
            key={idx}
            style={{ top: node.top, left: node.left, right: node.right }}
            animate={{ opacity: [0.2, 0.75, 0.2], scale: [0.9, 1.25, 0.9] }}
            transition={{ duration: 3.4, delay: node.delay, repeat: Infinity, ease: "easeInOut" }}
            className="absolute hidden h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)] md:block"
          />
        ))}
    </div>
  );
}

export function PageHeroBanner({ title, subtitle }) {
  return (
    <div className="relative overflow-hidden bg-navy-900 py-14 text-white">
      <TechGridBackground subtle />
      <div className="container-x relative">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: TECH_EASE }}
          className="text-4xl font-extrabold !text-white"
        >
          {title}
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: TECH_EASE }}
          className="mt-3 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-brand to-sky-400"
          aria-hidden="true"
        />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: TECH_EASE }}
            className="mt-3 max-w-2xl text-slate-300"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
