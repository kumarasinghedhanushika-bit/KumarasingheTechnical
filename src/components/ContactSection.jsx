import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SITE } from "../config/site";
import { waLink, generalMessage } from "../utils/whatsapp";
import { TECH_EASE, TechStagger, TechStaggerItem } from "./TechMotion";

function FacebookIcon({ size = 20 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
    </svg>
  );
}

const Row = ({ Icon, title, children }) => (
  <motion.div
    whileHover={{ y: -4 }}
    transition={{ duration: 0.25, ease: TECH_EASE }}
    className="group flex h-full gap-4 rounded-lg border border-slate-200 bg-white p-5 transition-shadow hover:border-brand/50 hover:shadow-md"
  >
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
      <Icon size={20} />
    </span>
    <div>
      <p className="font-semibold text-navy-900">{title}</p>
      <div className="mt-0.5 text-sm">{children}</div>
    </div>
  </motion.div>
);

export default function ContactSection() {
  return (
    <section className="section">
      <TechStagger className="container-x grid gap-5 md:grid-cols-2" stagger={0.08}>
        <TechStaggerItem>
          <Row Icon={Phone} title="Phone">
            <a href={`tel:${SITE.phoneDisplay.replace(/\s/g, "")}`} className="hover:text-brand">
              {SITE.phoneDisplay}
            </a>
          </Row>
        </TechStaggerItem>
        <TechStaggerItem>
          <Row Icon={MessageCircle} title="WhatsApp">
            <a href={waLink(generalMessage)} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
              Chat with us on WhatsApp
            </a>
          </Row>
        </TechStaggerItem>
        <TechStaggerItem>
          <Row Icon={Mail} title="Email">
            <a href={`mailto:${SITE.email}`} className="hover:text-brand">
              {SITE.email}
            </a>
          </Row>
        </TechStaggerItem>
        <TechStaggerItem>
          <Row Icon={FacebookIcon} title="Facebook">
            <a href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
              Follow Kumarasinghe Technical on Facebook
            </a>
          </Row>
        </TechStaggerItem>
        <TechStaggerItem>
          <Row Icon={MapPin} title="Location">
            {SITE.address}
          </Row>
        </TechStaggerItem>
        <TechStaggerItem>
          <Row Icon={Clock} title="Business hours">
            <ul>
              {SITE.hours.map(([d, h]) => (
                <li key={d}>
                  {d}: {h}
                </li>
              ))}
            </ul>
          </Row>
        </TechStaggerItem>
      </TechStagger>
    </section>
  );
}
