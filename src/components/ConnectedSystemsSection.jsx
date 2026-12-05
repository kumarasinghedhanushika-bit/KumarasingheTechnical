import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Camera, Network, Sun, Wrench, Zap } from "lucide-react";
import { services } from "../data/services";
import { TECH_EASE } from "./TechMotion";

const HUB_X = 300;
const HUB_Y = 250;
const HUB_RADIUS = 34;
const NODE_RADIUS = 26;

const NODES = [
  {
    id: "solar",
    label: "Off-Grid Solar",
    x: 300,
    y: 88,
    labelX: 300,
    labelY: 42,
    anchor: "middle",
    d: `M ${HUB_X} ${HUB_Y} Q 332 168 300 88`,
    Icon: Sun,
    isSolar: true,
    description: services.find((s) => s.id === "solar")?.short || "Independent solar power with battery backup.",
  },
  {
    id: "networking",
    label: "Networking & Servers",
    x: 462,
    y: 196,
    labelX: 462,
    labelY: 242,
    anchor: "middle",
    d: `M ${HUB_X} ${HUB_Y} Q 392 198 462 196`,
    Icon: Network,
    isSolar: false,
    description: services.find((s) => s.id === "networking")?.short || "Reliable networks and servers set up properly.",
  },
  {
    id: "electrical",
    label: "Electrical",
    x: 400,
    y: 378,
    labelX: 400,
    labelY: 424,
    anchor: "middle",
    d: `M ${HUB_X} ${HUB_Y} Q 374 318 400 378`,
    Icon: Zap,
    isSolar: false,
    description: services.find((s) => s.id === "electrical")?.short || "Safe, tidy and code-compliant electrical work.",
  },
  {
    id: "repair",
    label: "Laptop & Desktop Repair",
    x: 200,
    y: 378,
    labelX: 200,
    labelY: 424,
    anchor: "middle",
    d: `M ${HUB_X} ${HUB_Y} Q 226 318 200 378`,
    Icon: Wrench,
    isSolar: false,
    description: services.find((s) => s.id === "repair")?.short || "Fast diagnosis and repair for slow or faulty computers.",
  },
  {
    id: "cctv",
    label: "CCTV",
    x: 138,
    y: 196,
    labelX: 138,
    labelY: 242,
    anchor: "middle",
    d: `M ${HUB_X} ${HUB_Y} Q 208 198 138 196`,
    Icon: Camera,
    isSolar: false,
    description: services.find((s) => s.id === "cctv")?.short || "Keep your home or business watched around the clock.",
  },
];

export function ConnectedSystemsSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(null);
  const [logoErr, setLogoErr] = useState(false);

  const active = prefersReduced || inView;
  const basePathDelay = 0.2;
  const pathDuration = 1.2;
  const pathStagger = 0.15;
  const allDrawnAt = basePathDelay + (NODES.length - 1) * pathStagger + pathDuration;

  const hoveredNode = NODES.find((n) => n.id === hovered) || null;

  return (
    <section ref={sectionRef} className="section relative overflow-hidden bg-slate-950 text-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        {/* Left column */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: TECH_EASE }}
          className="lg:col-span-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
            Connected Systems
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight !text-white sm:text-4xl">
            One team for your entire technical setup
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Security, networking, computer systems, off-grid solar, and electrical wiring work best when they are designed together. We handle every layer end-to-end so your property stays connected, protected, and powered.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <motion.div whileHover={prefersReduced ? {} : { y: -2 }} whileTap={prefersReduced ? {} : { scale: 0.98 }}>
              <Link to="/services" className="btn btn-primary !px-6 !py-3.5 shadow-lg shadow-brand/25">
                Explore Our Services <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Right column: animated SVG diagram */}
        <div className="relative lg:col-span-7">
          <div
            className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950/90 shadow-2xl"
            style={{
              backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.2) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            {/* Subtle radial glow behind hub */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.12) 0%, rgba(2, 6, 23, 0) 62%)",
              }}
              aria-hidden="true"
            />

            <svg
              viewBox="0 0 600 500"
              className="relative z-10 block h-auto w-full select-none"
              role="img"
              aria-label="Connected technical services diagram showing CCTV, Networking & Servers, Laptop & Desktop Repair, Off-Grid Solar, and Electrical connected to the central Kumarasinghe Technical hub"
            >
              <defs>
                <filter id="blue-dot-glow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="yellow-dot-glow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <clipPath id="hub-logo-clip">
                  <circle cx={HUB_X} cy={HUB_Y} r={HUB_RADIUS - 4} />
                </clipPath>
              </defs>

              {/* Step 2: Curved paths from hub to each node */}
              {NODES.map((node, i) => {
                const pathDelay = basePathDelay + i * pathStagger;
                return (
                  <g key={`path-${node.id}`}>
                    <motion.path
                      d={node.d}
                      fill="none"
                      stroke="#334155"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      initial={
                        prefersReduced
                          ? { pathLength: 1, stroke: "#334155" }
                          : { pathLength: 0, stroke: "#3b82f6" }
                      }
                      animate={
                        active
                          ? {
                              pathLength: 1,
                              stroke: hovered === node.id ? "#3b82f6" : "#334155",
                            }
                          : {}
                      }
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : {
                              pathLength: { duration: pathDuration, delay: pathDelay, ease: TECH_EASE },
                              stroke: {
                                duration: 0.4,
                                delay: hovered === node.id ? 0 : pathDelay + pathDuration,
                              },
                            }
                      }
                    />
                  </g>
                );
              })}

              {/* Step 4: Traveling glowing dots along each path */}
              {!prefersReduced &&
                active &&
                NODES.map((node, i) => {
                  const dotDelay = allDrawnAt + i * 0.38;
                  const dotColor = node.isSolar ? "#facc15" : "#60a5fa";
                  const glowFilter = node.isSolar ? "url(#yellow-dot-glow)" : "url(#blue-dot-glow)";
                  return (
                    <motion.circle
                      key={`dot-${node.id}`}
                      r={4}
                      fill={dotColor}
                      filter={glowFilter}
                      style={{ offsetPath: `path("${node.d}")` }}
                      initial={{ opacity: 0, offsetDistance: node.isSolar ? "100%" : "0%" }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        offsetDistance: node.isSolar ? ["100%", "0%"] : ["0%", "100%"],
                      }}
                      transition={{
                        duration: 2.5,
                        delay: dotDelay,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  );
                })}

              {/* Step 1: Central Hub Node with pulsing ring & company logo */}
              <g>
                {!prefersReduced && active && (
                  <motion.circle
                    cx={HUB_X}
                    cy={HUB_Y}
                    r={HUB_RADIUS}
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2"
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    style={{ transformOrigin: `${HUB_X}px ${HUB_Y}px` }}
                  />
                )}

                <motion.g
                  initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  animate={active ? { scale: 1, opacity: 1 } : {}}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 260, damping: 18 }
                  }
                  style={{ transformOrigin: `${HUB_X}px ${HUB_Y}px` }}
                >
                  <circle
                    cx={HUB_X}
                    cy={HUB_Y}
                    r={HUB_RADIUS}
                    fill="#0f172a"
                    stroke="#3b82f6"
                    strokeWidth="2.5"
                  />
                  <circle cx={HUB_X} cy={HUB_Y} r={HUB_RADIUS - 4} fill="#ffffff" />
                  {!logoErr ? (
                    <image
                      href="/logo.png"
                      x={HUB_X - (HUB_RADIUS - 6)}
                      y={HUB_Y - (HUB_RADIUS - 6)}
                      width={(HUB_RADIUS - 6) * 2}
                      height={(HUB_RADIUS - 6) * 2}
                      clipPath="url(#hub-logo-clip)"
                      preserveAspectRatio="xMidYMid meet"
                      onError={() => setLogoErr(true)}
                    />
                  ) : (
                    <text
                      x={HUB_X}
                      y={HUB_Y + 6}
                      textAnchor="middle"
                      fill="#0a1428"
                      fontSize="18"
                      fontWeight="800"
                    >
                      KT
                    </text>
                  )}
                </motion.g>
              </g>

              {/* Step 3 & 5: Five outer service nodes */}
              {NODES.map((node, i) => {
                const Icon = node.Icon;
                const popDelay = basePathDelay + i * pathStagger + pathDuration * 0.92;
                const isHovered = hovered === node.id;
                const accentStroke = node.isSolar ? "#facc15" : "#3b82f6";

                return (
                  <g key={node.id}>
                    <motion.g
                      initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                      animate={
                        active
                          ? {
                              scale: isHovered && !prefersReduced ? 1.1 : 1,
                              opacity: 1,
                            }
                          : {}
                      }
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : {
                              scale: {
                                type: "spring",
                                stiffness: 300,
                                damping: 18,
                                delay: isHovered ? 0 : popDelay,
                              },
                              opacity: { duration: 0.25, delay: popDelay },
                            }
                      }
                      style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                      className="cursor-pointer"
                      onMouseEnter={() => setHovered(node.id)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(node.id)}
                      onBlur={() => setHovered(null)}
                    >
                      <Link to={`/services#${node.id}`} aria-label={`${node.label}: ${node.description}`}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={NODE_RADIUS}
                          fill="#0f172a"
                          stroke={isHovered ? accentStroke : "#334155"}
                          strokeWidth={isHovered ? 2.5 : 1.75}
                        />
                        <g transform={`translate(${node.x - 11}, ${node.y - 11})`}>
                          <Icon
                            size={22}
                            color={node.isSolar ? "#facc15" : isHovered ? "#60a5fa" : "#e2e8f0"}
                          />
                        </g>
                      </Link>
                    </motion.g>

                    <motion.text
                      x={node.labelX}
                      y={node.labelY}
                      textAnchor={node.anchor}
                      fill={isHovered ? "#ffffff" : "#cbd5e1"}
                      fontSize="13"
                      fontWeight="600"
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                      animate={active ? { opacity: 1 } : {}}
                      transition={prefersReduced ? { duration: 0 } : { duration: 0.4, delay: popDelay + 0.1 }}
                      className="pointer-events-none"
                    >
                      {node.label}
                    </motion.text>
                  </g>
                );
              })}
            </svg>

            {/* Step 5: Hover tooltip with one-line service description */}
            <AnimatePresence>
              {hoveredNode && (
                <motion.div
                  key={hoveredNode.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.16, ease: TECH_EASE }}
                  style={{
                    left: `${(hoveredNode.x / 600) * 100}%`,
                    top: `${((hoveredNode.y + (hoveredNode.isSolar ? 42 : -44)) / 500) * 100}%`,
                  }}
                  className="pointer-events-none absolute z-20 w-56 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-slate-700 bg-slate-900/95 px-3.5 py-2.5 text-center shadow-xl backdrop-blur-md"
                >
                  <p className="text-xs font-bold text-white">{hoveredNode.label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-300">{hoveredNode.description}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConnectedSystemsSection;
