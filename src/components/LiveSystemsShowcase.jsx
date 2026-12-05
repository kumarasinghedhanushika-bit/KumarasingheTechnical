import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Camera,
  Laptop,
  Monitor,
  Network,
  Pause,
  Play,
  Router,
  Smartphone,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";

const SERVICES = [
  {
    id: "cctv",
    title: "CCTV Installation & Maintenance",
    description: "HD cameras, remote viewing and regular servicing.",
    icon: Camera,
    accent: "red",
  },
  {
    id: "networking",
    title: "Networking & Server Installation",
    description: "Structured cabling, Wi-Fi and server setup.",
    icon: Network,
    accent: "sky",
  },
  {
    id: "repair",
    title: "Laptop & Desktop Repair",
    description: "Hardware faults, upgrades and software fixes.",
    icon: Wrench,
    accent: "sky",
  },
  {
    id: "solar",
    title: "Off-Grid Solar Power Installation",
    description: "Panels, batteries and inverters sized for your load.",
    icon: Sun,
    accent: "amber",
  },
  {
    id: "electrical",
    title: "Electrical Installation & Maintenance",
    description: "Wiring, distribution boards and safety checks.",
    icon: Zap,
    accent: "emerald",
  },
];

const SHOWCASE_EASE = [0.22, 1, 0.36, 1];
const TAB_DURATION_MS = 5000;
const REDUCED_DURATION_MS = 8000;

/* -------------------------------------------------------------------------- */
/* 1. CCTV Scene                                                              */
/* -------------------------------------------------------------------------- */
function CctvScene({ reduced }) {
  const [clock, setClock] = useState("12:00:00");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      setClock(`${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`);
    };
    update();
    if (reduced) return undefined;
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [reduced]);

  const cams = [
    { id: "CAM 01", name: "FRONT GATE", shape: "gate", motionBox: false },
    { id: "CAM 02", name: "PARKING BAY", shape: "parking", motionBox: true },
    { id: "CAM 03", name: "SHOP COUNTER", shape: "counter", motionBox: false },
    { id: "CAM 04", name: "CORRIDOR", shape: "corridor", motionBox: false },
  ];

  return (
    <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-2.5 p-3 sm:gap-3 sm:p-4">
      {cams.map((cam, idx) => (
        <div
          key={cam.id}
          className="relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-slate-900 via-[#0B1F3A]/85 to-slate-950 p-2.5"
        >
          {/* Top overlay: CAM label + REC dot + timestamp */}
          <div className="relative z-10 flex items-center justify-between gap-1 font-mono text-[10px] text-slate-300">
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <motion.span
                animate={reduced ? { opacity: 1 } : { opacity: [1, 0.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: idx * 0.15 }}
                className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]"
              />
              {cam.id}
            </span>
            <span className="hidden text-[9px] text-slate-400 sm:inline">{clock}</span>
          </div>

          {/* Simple outlined vector shapes per feed */}
          <svg
            viewBox="0 0 180 100"
            className="mt-1 h-[calc(100%-22px)] w-full"
            aria-hidden="true"
          >
            {cam.shape === "gate" && (
              <g stroke="#334155" strokeWidth="1.4" fill="none">
                <line x1="10" y1="84" x2="170" y2="84" />
                <rect x="26" y="34" width="128" height="50" />
                <line x1="90" y1="34" x2="90" y2="84" />
                <line x1="48" y1="34" x2="48" y2="84" />
                <line x1="69" y1="34" x2="69" y2="84" />
                <line x1="111" y1="34" x2="111" y2="84" />
                <line x1="132" y1="34" x2="132" y2="84" />
              </g>
            )}
            {cam.shape === "parking" && (
              <g stroke="#334155" strokeWidth="1.4" fill="none">
                <line x1="12" y1="84" x2="168" y2="84" />
                <line x1="42" y1="84" x2="58" y2="44" />
                <line x1="90" y1="84" x2="90" y2="44" />
                <line x1="138" y1="84" x2="122" y2="44" />
                <rect x="96" y="54" width="38" height="20" rx="3" stroke="#475569" />
              </g>
            )}
            {cam.shape === "counter" && (
              <g stroke="#334155" strokeWidth="1.4" fill="none">
                <rect x="22" y="52" width="136" height="32" rx="2" />
                <rect x="52" y="28" width="30" height="20" rx="2" stroke="#475569" />
                <line x1="67" y1="48" x2="67" y2="52" />
                <rect x="112" y="36" width="22" height="16" rx="1" />
              </g>
            )}
            {cam.shape === "corridor" && (
              <g stroke="#334155" strokeWidth="1.4" fill="none">
                <rect x="58" y="22" width="64" height="62" />
                <line x1="14" y1="12" x2="58" y2="22" />
                <line x1="166" y1="12" x2="122" y2="22" />
                <line x1="14" y1="90" x2="58" y2="84" />
                <line x1="166" y1="90" x2="122" y2="84" />
              </g>
            )}

            {/* Motion detection rectangle on CAM 02 */}
            {cam.motionBox && (
              <motion.g
                initial={reduced ? { x: 18 } : { x: 0 }}
                animate={reduced ? { x: 18 } : { x: [0, 32, 0] }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 4.5, delay: 1.0, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <motion.rect
                  x="34"
                  y="38"
                  width="54"
                  height="38"
                  rx="3"
                  fill="rgba(225, 29, 46, 0.08)"
                  stroke="#E11D2E"
                  strokeWidth="1.6"
                  initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.9, ease: SHOWCASE_EASE }}
                />
                <motion.g
                  initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={reduced ? { duration: 0 } : { delay: 0.75, duration: 0.25 }}
                >
                  <rect x="34" y="26" width="38" height="11" rx="2" fill="#E11D2E" />
                  <text
                    x="53"
                    y="34"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="6.5"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    MOTION
                  </text>
                </motion.g>
              </motion.g>
            )}
          </svg>

          {/* Bottom cam name */}
          <span className="pointer-events-none absolute bottom-1.5 left-2.5 font-mono text-[9px] text-slate-400">
            {cam.name}
          </span>

          {/* Thin scan line sweeping down every 3s */}
          {!reduced && (
            <motion.div
              animate={{ y: ["-10%", "115%"] }}
              transition={{ duration: 3, repeat: Infinity, delay: idx * 0.45, ease: "linear" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-sky-400/30"
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Network Scene                                                           */
/* -------------------------------------------------------------------------- */
function NetworkScene({ reduced }) {
  const [ledOffsets, setLedOffsets] = useState([0, 0.35, 0.7, 0.2, 0.55, 0.9]);

  useEffect(() => {
    setLedOffsets(Array.from({ length: 6 }, () => Number((Math.random() * 1.2).toFixed(2))));
  }, []);

  const devices = [
    { id: "pc", label: "Workstation", x: 356, y: 42, Icon: Monitor, d: "M 228 135 Q 290 54 356 42" },
    { id: "laptop", label: "Laptop", x: 356, y: 104, Icon: Laptop, d: "M 228 135 Q 292 110 356 104" },
    { id: "phone", label: "Mobile", x: 356, y: 166, Icon: Smartphone, d: "M 228 135 Q 292 160 356 166" },
    { id: "cam", label: "IP Camera", x: 356, y: 228, Icon: Camera, d: "M 228 135 Q 290 214 356 228" },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
      <div className="relative flex-1">
        <svg viewBox="0 0 420 270" className="h-full w-full" aria-hidden="true">
          <defs>
            <filter id="net-dot-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="2.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left: Server Rack (3 units) */}
          <g>
            <rect
              x="22"
              y="34"
              width="112"
              height="202"
              rx="8"
              fill="#020617"
              stroke="#334155"
              strokeWidth="1.5"
            />
            {[0, 1, 2].map((unit) => {
              const uy = 50 + unit * 58;
              return (
                <g key={unit}>
                  <rect
                    x="32"
                    y={uy}
                    width="92"
                    height="44"
                    rx="4"
                    fill="#0f172a"
                    stroke="#1e293b"
                    strokeWidth="1.2"
                  />
                  {/* Unit vents */}
                  <line x1="40" y1={uy + 15} x2="80" y2={uy + 15} stroke="#334155" strokeWidth="2" />
                  <line x1="40" y1={uy + 26} x2="72" y2={uy + 26} stroke="#1e293b" strokeWidth="2" />
                  {/* Blinking emerald & sky LEDs */}
                  <motion.circle
                    cx="98"
                    cy={uy + 15}
                    r="3"
                    fill="#34d399"
                    animate={reduced ? { opacity: 1 } : { opacity: [0.25, 1, 0.25] }}
                    transition={{
                      duration: 1.4,
                      delay: ledOffsets[unit * 2],
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.circle
                    cx="110"
                    cy={uy + 15}
                    r="3"
                    fill="#38bdf8"
                    animate={reduced ? { opacity: 1 } : { opacity: [1, 0.25, 1] }}
                    transition={{
                      duration: 1.6,
                      delay: ledOffsets[unit * 2 + 1],
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </g>
              );
            })}
          </g>

          {/* Rack to Router link */}
          <motion.path
            d="M 134 135 L 194 135"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.75"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={reduced ? { duration: 0 } : { duration: 0.6, ease: SHOWCASE_EASE }}
          />

          {/* Curved links from router to 4 device nodes */}
          {devices.map((dev, i) => (
            <motion.path
              key={dev.id}
              d={dev.d}
              fill="none"
              stroke="#334155"
              strokeWidth="1.6"
              initial={reduced ? { pathLength: 1, stroke: "#38bdf8" } : { pathLength: 0, stroke: "#38bdf8" }}
              animate={{ pathLength: 1, stroke: "#334155" }}
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      pathLength: { duration: 0.75, delay: 0.25 + i * 0.15, ease: SHOWCASE_EASE },
                      stroke: { duration: 0.35, delay: 1.1 + i * 0.15 },
                    }
              }
            />
          ))}

          {/* Bidirectional sky-400 dots on 2s loop */}
          {!reduced &&
            devices.map((dev, i) => (
              <g key={`dots-${dev.id}`}>
                <motion.circle
                  r={3.5}
                  fill="#38bdf8"
                  filter="url(#net-dot-glow)"
                  style={{ offsetPath: `path("${dev.d}")` }}
                  animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 2,
                    delay: 1.4 + i * 0.25,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <motion.circle
                  r={3}
                  fill="#34d399"
                  filter="url(#net-dot-glow)"
                  style={{ offsetPath: `path("${dev.d}")` }}
                  animate={{ offsetDistance: ["100%", "0%"], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 2,
                    delay: 2.3 + i * 0.25,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </g>
            ))}

          {/* Center Router Node */}
          <motion.g
            initial={reduced ? { scale: 1 } : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18 }}
            style={{ transformOrigin: "212px 135px" }}
          >
            <circle cx="212" cy="135" r="22" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
            <g transform="translate(201, 124)">
              <Router size={22} color="#38bdf8" />
            </g>
            <text x="212" y="170" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600">
              Router
            </text>
          </motion.g>

          {/* 4 Outer Device Nodes */}
          {devices.map((dev, i) => {
            const Icon = dev.Icon;
            return (
              <motion.g
                key={`node-${dev.id}`}
                initial={reduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 280, damping: 18, delay: 0.8 + i * 0.15 }
                }
                style={{ transformOrigin: `${dev.x}px ${dev.y}px` }}
              >
                <circle cx={dev.x} cy={dev.y} r="18" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
                <g transform={`translate(${dev.x - 9}, ${dev.y - 9})`}>
                  <Icon size={18} color="#e2e8f0" />
                </g>
                <text x={dev.x} y={dev.y + 30} textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                  {dev.label}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Bottom status chip */}
      <div className="flex justify-end pt-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-medium text-emerald-400">
          <motion.span
            animate={reduced ? { scale: 1, opacity: 1 } : { scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-2 rounded-full bg-emerald-400"
          />
          All devices online
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Repair Scene                                                            */
/* -------------------------------------------------------------------------- */
function RepairScene({ reduced }) {
  const [pct, setPct] = useState(reduced ? 100 : 0);
  const [doneCount, setDoneCount] = useState(reduced ? 4 : 0);

  const checks = ["Hardware check", "Storage health", "Virus scan", "Performance tune"];
  const radius = 58;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    if (reduced) {
      setPct(100);
      setDoneCount(4);
      return undefined;
    }
    const controls = animate(0, 100, {
      duration: 2.3,
      ease: SHOWCASE_EASE,
      onUpdate: (v) => setPct(Math.round(v)),
    });
    const timers = checks.map((_, idx) =>
      setTimeout(() => setDoneCount(idx + 1), (idx + 1) * 500)
    );
    return () => {
      controls.stop();
      timers.forEach(clearTimeout);
    };
  }, [reduced]);

  return (
    <div className="grid h-full w-full items-center gap-4 p-4 sm:grid-cols-2 sm:p-6">
      {/* Center-left: Laptop inside circular progress ring */}
      <div className="relative mx-auto flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="70" cy="70" r={radius} fill="none" stroke="#1e293b" strokeWidth="6" />
          <motion.circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={reduced ? { strokeDashoffset: 0 } : { strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 2.3, ease: SHOWCASE_EASE }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <Laptop size={28} className="text-slate-200" />
          <span className="mt-1 font-mono text-xl font-bold text-white">{pct}%</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
            Diagnostics
          </span>
        </div>
      </div>

      {/* Right: 4 checklist rows + Ready for pickup chip */}
      <div className="flex flex-col gap-2.5">
        {checks.map((label, idx) => {
          const isDone = doneCount > idx;
          return (
            <div
              key={label}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-900/80 px-3 py-2 text-xs sm:text-sm"
            >
              <span className={isDone ? "font-medium text-white" : "text-slate-400"}>{label}</span>
              <div className="flex h-5 w-5 items-center justify-center">
                {isDone ? (
                  <svg viewBox="0 0 20 20" className="h-4 w-4 text-emerald-400" aria-hidden="true">
                    <motion.path
                      d="M4 10.5 L8 14.5 L16 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={reduced ? { duration: 0 } : { duration: 0.3, ease: SHOWCASE_EASE }}
                    />
                  </svg>
                ) : (
                  <motion.span
                    animate={reduced ? {} : { rotate: 360 }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                    className="block h-3.5 w-3.5 rounded-full border-2 border-sky-400 border-t-transparent"
                  />
                )}
              </div>
            </div>
          );
        })}

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={doneCount >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3, ease: SHOWCASE_EASE }}
          className="mt-1 flex justify-end"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Ready for pickup
          </span>
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Solar Scene                                                             */
/* -------------------------------------------------------------------------- */
function SolarScene({ reduced }) {
  const [kw, setKw] = useState(reduced ? "3.2" : "0.0");

  useEffect(() => {
    if (reduced) {
      setKw("3.2");
      return undefined;
    }
    const controls = animate(0, 3.2, {
      duration: 2.0,
      ease: SHOWCASE_EASE,
      onUpdate: (v) => setKw(v.toFixed(1)),
    });
    return () => controls.stop();
  }, [reduced]);

  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
          Off-Grid Flow
        </span>
        <div className="text-right">
          <div className="font-mono text-xl font-bold text-amber-400">{kw} kW</div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Sample output
          </div>
        </div>
      </div>

      {/* Left-to-right flow: Sun -> Solar Panel -> Battery -> House */}
      <div className="relative my-auto flex items-center justify-between gap-2">
        <svg viewBox="0 0 460 150" className="w-full" aria-hidden="true">
          {/* 1. Sun with rotating rays */}
          <g transform="translate(44, 75)">
            <motion.g
              animate={reduced ? {} : { rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="-24"
                  x2="0"
                  y2="-30"
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  transform={`rotate(${deg})`}
                />
              ))}
            </motion.g>
            <circle cx="0" cy="0" r="16" fill="rgba(251, 191, 36, 0.2)" stroke="#fbbf24" strokeWidth="2" />
          </g>
          <text x="44" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="10">
            Solar
          </text>

          {/* Moving amber dashes */}
          <motion.line
            x1="74"
            y1="75"
            x2="132"
            y2="75"
            stroke="#fbbf24"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            animate={reduced ? {} : { strokeDashoffset: [24, 0] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />

          {/* 2. Solar Panel */}
          <g transform="translate(136, 48)">
            <rect
              x="0"
              y="0"
              width="58"
              height="48"
              rx="4"
              fill="#0f172a"
              stroke="#fbbf24"
              strokeWidth="1.6"
            />
            <line x1="29" y1="0" x2="29" y2="48" stroke="#334155" strokeWidth="1.2" />
            <line x1="0" y1="16" x2="58" y2="16" stroke="#334155" strokeWidth="1.2" />
            <line x1="0" y1="32" x2="58" y2="32" stroke="#334155" strokeWidth="1.2" />
          </g>
          <text x="165" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="10">
            Panels
          </text>

          <motion.line
            x1="198"
            y1="75"
            x2="256"
            y2="75"
            stroke="#fbbf24"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            animate={reduced ? {} : { strokeDashoffset: [24, 0] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />

          {/* 3. Battery with animated scaleY fill (20% -> 85%) */}
          <g transform="translate(262, 44)">
            <rect x="14" y="-5" width="18" height="5" rx="1.5" fill="#475569" />
            <rect
              x="0"
              y="0"
              width="46"
              height="56"
              rx="5"
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="1.6"
            />
            <motion.rect
              x="4"
              y="6"
              width="38"
              height="46"
              rx="3"
              fill="#fbbf24"
              initial={reduced ? { scaleY: 0.85 } : { scaleY: 0.2 }}
              animate={{ scaleY: 0.85 }}
              transition={reduced ? { duration: 0 } : { duration: 2.1, ease: SHOWCASE_EASE }}
              style={{ transformOrigin: "23px 52px" }}
            />
          </g>
          <text x="285" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="10">
            Battery
          </text>

          <motion.line
            x1="312"
            y1="75"
            x2="366"
            y2="75"
            stroke="#fbbf24"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            animate={reduced ? {} : { strokeDashoffset: [24, 0] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />

          {/* 4. House with 3 windows lighting amber one by one */}
          <g transform="translate(370, 42)">
            <polygon
              points="34,0 68,26 0,26"
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <rect
              x="8"
              y="26"
              width="52"
              height="36"
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="1.6"
            />
            {[
              { x: 14, y: 34 },
              { x: 29, y: 34 },
              { x: 44, y: 34 },
            ].map((win, idx) => (
              <motion.rect
                key={idx}
                x={win.x}
                y={win.y}
                width="10"
                height="12"
                rx="1.5"
                initial={reduced ? { fill: "#fbbf24" } : { fill: "#1e293b" }}
                animate={{ fill: "#fbbf24" }}
                transition={reduced ? { duration: 0 } : { delay: 0.7 + idx * 0.45, duration: 0.3 }}
              />
            ))}
          </g>
          <text x="404" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="10">
            Home Load
          </text>
        </svg>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span>Inverter: Hybrid MPPT</span>
        <span className="font-mono text-emerald-400">Charging Active</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Electrical Scene                                                        */
/* -------------------------------------------------------------------------- */
function ElectricalScene({ reduced }) {
  const breakers = ["MAIN", "L1", "L2", "PWR", "AC", "SURGE"];
  const [onCount, setOnCount] = useState(reduced ? 6 : 0);

  useEffect(() => {
    if (reduced) {
      setOnCount(6);
      return undefined;
    }
    const timers = breakers.map((_, idx) =>
      setTimeout(() => setOnCount(idx + 1), 250 + idx * 250)
    );
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  const sinePath =
    "M 0 30 Q 25 2 50 30 T 100 30 T 150 30 T 200 30 T 250 30 T 300 30 T 350 30 T 400 30";

  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
      {/* Distribution board with 6 breakers */}
      <div>
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>DISTRIBUTION BOARD</span>
          <span className="text-slate-300">{onCount}/6 CIRCUITS ON</span>
        </div>
        <div className="grid grid-cols-6 gap-2 rounded-xl border border-white/10 bg-slate-900/90 p-3">
          {breakers.map((name, idx) => {
            const isOn = onCount > idx;
            return (
              <div
                key={name}
                className="flex flex-col items-center rounded-md border border-white/5 bg-slate-950/90 px-1 py-2"
              >
                <span className="font-mono text-[9px] text-slate-400">{name}</span>
                <div className="mt-2 flex h-10 w-6 items-center justify-center rounded bg-slate-800 p-1">
                  <motion.div
                    initial={reduced ? { y: -6, rotate: 0 } : { y: 6, rotate: -14 }}
                    animate={
                      isOn
                        ? { y: -6, rotate: 0, backgroundColor: "#34d399" }
                        : { y: 6, rotate: -14, backgroundColor: "#64748b" }
                    }
                    transition={
                      reduced ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 20 }
                    }
                    className="h-4 w-4 rounded-sm"
                  />
                </div>
                <span
                  className={`mt-1.5 font-mono text-[9px] font-bold ${
                    isOn ? "text-emerald-400" : "text-slate-500"
                  }`}
                >
                  {isOn ? "ON" : "OFF"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Voltage sine wave + readout */}
      <div className="mt-3 rounded-xl border border-white/10 bg-slate-900/70 p-3">
        <div className="overflow-hidden">
          <svg viewBox="0 0 300 60" className="h-14 w-full" aria-hidden="true">
            <line x1="0" y1="30" x2="300" y2="30" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
            <motion.g
              animate={reduced ? {} : { x: [0, -100] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            >
              <motion.path
                d={sinePath}
                fill="none"
                stroke="#34d399"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={reduced ? { duration: 0 } : { duration: 1.5, ease: SHOWCASE_EASE }}
              />
            </motion.g>
          </svg>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-4 font-mono text-sm font-bold text-white">
            <span>230 V</span>
            <span className="text-slate-400">50 Hz</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Safe
          </span>
        </div>
      </div>
    </div>
  );
}

const SCENES = {
  cctv: CctvScene,
  networking: NetworkScene,
  repair: RepairScene,
  solar: SolarScene,
  electrical: ElectricalScene,
};

/* -------------------------------------------------------------------------- */
/* Main Showcase Component                                                    */
/* -------------------------------------------------------------------------- */
export function LiveSystemsShowcase() {
  const sectionRef = useRef(null);
  const mobileChipsRef = useRef(null);
  const chipRefs = useRef([]);
  const tabRefs = useRef([]);

  const prefersReduced = useReducedMotion();
  const isInView = useInView(sectionRef, { amount: 0.35 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedInside, setIsFocusedInside] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const progress = useMotionValue(0);

  useEffect(() => {
    const syncVisibility = () => setIsVisible(document.visibilityState === "visible");
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  const canPlay = isInView && !isHovered && !isFocusedInside && !isManualPaused && isVisible;
  const isFramePlaying = !prefersReduced && canPlay;

  useAnimationFrame((_, delta) => {
    if (!isFramePlaying) return;
    const clampedDelta = Math.min(delta, 100);
    const next = progress.get() + clampedDelta / TAB_DURATION_MS;
    if (next >= 1) {
      progress.set(0);
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    } else {
      progress.set(next);
    }
  });

  // Reduced-motion auto-rotation with 8s interval
  useEffect(() => {
    if (!prefersReduced || !canPlay) return undefined;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, REDUCED_DURATION_MS);
    return () => clearInterval(id);
  }, [prefersReduced, canPlay]);

  // Auto-scroll active mobile chip into view without scrolling vertical page
  useEffect(() => {
    const container = mobileChipsRef.current;
    const chip = chipRefs.current[activeIndex];
    if (!container || !chip) return;
    const left = chip.offsetLeft - container.clientWidth / 2 + chip.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, left),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, [activeIndex, prefersReduced]);

  const selectTab = (index) => {
    setActiveIndex(index);
    progress.set(0);
  };

  const handleTabKeyDown = (e, idx, isHorizontal = false) => {
    const nextKey = isHorizontal ? "ArrowRight" : "ArrowDown";
    const prevKey = isHorizontal ? "ArrowLeft" : "ArrowUp";
    if (e.key === nextKey) {
      e.preventDefault();
      const next = (idx + 1) % SERVICES.length;
      selectTab(next);
      (isHorizontal ? chipRefs : tabRefs).current[next]?.focus();
    } else if (e.key === prevKey) {
      e.preventDefault();
      const prev = (idx - 1 + SERVICES.length) % SERVICES.length;
      selectTab(prev);
      (isHorizontal ? chipRefs : tabRefs).current[prev]?.focus();
    }
  };

  const activeService = SERVICES[activeIndex];
  const ActiveScene = SCENES[activeService.id];

  return (
    <section
      ref={sectionRef}
      className="section relative overflow-hidden bg-slate-950 text-white"
    >
      {/* 5% opacity circuit-line SVG pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit-bg-pattern" width="120" height="120" patternUnits="userSpaceOnUse">
              <path
                d="M 10 20 H 50 V 50 H 90 M 30 90 V 60 H 70 V 110 M 90 10 V 35 H 115"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.2"
              />
              <circle cx="50" cy="50" r="2.5" fill="#94a3b8" />
              <circle cx="70" cy="60" r="2.5" fill="#94a3b8" />
              <circle cx="90" cy="35" r="2.5" fill="#94a3b8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit-bg-pattern)" />
        </svg>
      </div>

      <div className="container-x relative">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.55, ease: SHOWCASE_EASE }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D2E]">
            WHAT WE DO
          </p>
          <h2 className="mt-2 text-3xl font-extrabold !text-white sm:text-4xl">
            Five systems. One technical team.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            From security cameras to solar power, we install, repair and maintain it all.
          </p>
        </motion.div>

        {/* Mobile horizontally scrollable chip row */}
        <div
          ref={mobileChipsRef}
          role="tablist"
          aria-label="Service showcase tabs"
          className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 lg:hidden"
        >
          {SERVICES.map((s, idx) => {
            const Icon = s.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  chipRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx, true)}
                className={`relative flex shrink-0 items-center gap-2 overflow-hidden rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "border-[#E11D2E] bg-[#0B1F3A]/80 text-white"
                    : "border-white/10 bg-slate-900/60 text-slate-400"
                }`}
              >
                <Icon size={14} className={isActive ? "text-[#E11D2E]" : "text-slate-400"} />
                <span className="whitespace-nowrap">{s.title}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop 40% / 60% Layout */}
        <div className="mt-6 grid items-start gap-8 lg:mt-10 lg:grid-cols-12">
          {/* Left 40% (5/12 cols): Vertical service tabs */}
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Technical services"
              className="hidden flex-col gap-2.5 lg:flex"
            >
              {SERVICES.map((s, idx) => {
                const Icon = s.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectTab(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx, false)}
                    className={`relative overflow-hidden rounded-lg border-l-2 p-4 text-left transition-colors ${
                      isActive
                        ? "border-[#E11D2E] bg-[#0B1F3A]/60 text-white"
                        : "border-transparent bg-slate-900/35 text-slate-400 hover:bg-slate-900/70 hover:text-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                          isActive ? "bg-[#E11D2E]/15 text-[#E11D2E]" : "bg-white/5 text-slate-400"
                        }`}
                      >
                        <Icon size={18} />
                      </span>
                      <span className="font-display text-base font-bold">{s.title}</span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={prefersReduced ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={prefersReduced ? { opacity: 0, height: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: prefersReduced ? 0 : 0.25, ease: SHOWCASE_EASE }}
                          className="overflow-hidden pl-12"
                        >
                          <p className="mt-2 text-sm leading-relaxed text-slate-300">
                            {s.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {isActive && !prefersReduced && (
                      <motion.div
                        style={{ scaleX: progress, transformOrigin: "left" }}
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-[#E11D2E]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mobile active description box */}
            <div className="mb-4 rounded-lg border-l-2 border-[#E11D2E] bg-[#0B1F3A]/60 p-4 lg:hidden">
              <p className="text-sm text-slate-200">{activeService.description}</p>
            </div>

            {/* Quote link below active tab description */}
            <div className="mt-4 lg:pl-4">
              <Link
                to={`/contact?service=${activeService.id}`}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#E11D2E] transition hover:text-red-400"
              >
                <span>Get a quote for this service</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Right 60% (7/12 cols): Live System Monitor Panel */}
          <div className="relative lg:col-span-7">
            {/* Large blurred drifting red radial glow behind panel */}
            <motion.div
              animate={
                prefersReduced
                  ? {}
                  : { x: [-20, 20, -20], y: [-20, 20, -20] }
              }
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -inset-6 rounded-full bg-[#E11D2E] opacity-[0.12] blur-3xl"
              aria-hidden="true"
            />

            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocusCapture={() => setIsFocusedInside(true)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsFocusedInside(false);
                }
              }}
              className="relative flex aspect-square w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B1F3A]/70 shadow-[0_0_50px_rgba(225,29,46,0.14)] backdrop-blur-md md:aspect-[4/3]"
            >
              {/* Faint dotted grid inside monitor */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.45) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
                aria-hidden="true"
              />

              {/* Corner bracket marks */}
              <span className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-white/25" aria-hidden="true" />
              <span className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-white/25" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-white/25" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-white/25" aria-hidden="true" />

              {/* Top bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    <motion.span
                      animate={prefersReduced ? { opacity: 1 } : { opacity: [1, 0.25, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      className="h-2 w-2 rounded-full bg-[#E11D2E]"
                    />
                    <span>LIVE SYSTEM VIEW</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="hidden font-mono text-[11px] text-slate-300 sm:inline">
                    {activeService.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsManualPaused((p) => !p)}
                    aria-label={isManualPaused ? "Resume showcase auto-play" : "Pause showcase auto-play"}
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-200 transition hover:border-white/25 hover:bg-white/10"
                  >
                    {isManualPaused ? <Play size={13} /> : <Pause size={13} />}
                  </button>
                </div>
              </div>

              {/* Scene viewport */}
              <div className="relative z-10 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.02 }
                    }
                    animate={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1 }
                    }
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.98, filter: "blur(4px)" }
                    }
                    transition={
                      prefersReduced
                        ? { duration: 0.2 }
                        : { duration: 0.35, ease: SHOWCASE_EASE }
                    }
                    className="h-full w-full"
                  >
                    <ActiveScene reduced={Boolean(prefersReduced)} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LiveSystemsShowcase;
