import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { SITE } from "../config/site";
import { services } from "../data/services";
import Logo from "./Logo";

function FacebookIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="container-x grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm">{SITE.tagline}</p>
          <a
            href={SITE.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Kumarasinghe Technical on Facebook"
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-white transition hover:border-[#1877F2]/60 hover:bg-[#1877F2]/15"
          >
            <FacebookIcon className="h-4 w-4 text-[#1877F2]" />
            <span>Facebook</span>
          </a>
        </div>
        <div>
          <p className="font-semibold text-white">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`} className="hover:text-white">
                  {s.waName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2.5 text-sm">
          <p className="font-semibold text-white">Contact</p>
          <p className="flex gap-2">
            <Phone size={16} className="shrink-0" />
            <a href={`tel:+${SITE.whatsappNumber}`} className="hover:text-white">
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="flex gap-2">
            <Mail size={16} className="shrink-0" />
            <a href={`mailto:${SITE.email}`} className="hover:text-white">
              {SITE.email}
            </a>
          </p>
          <p className="flex gap-2">
            <MapPin size={16} className="shrink-0" /> {SITE.address}
          </p>
          <p className="flex gap-2">
            <FacebookIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1877F2]" />
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Follow us on Facebook
            </a>
          </p>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </p>
    </footer>
  );
}
