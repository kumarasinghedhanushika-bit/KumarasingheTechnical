import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { SITE } from "../config/site";
import { services } from "../data/services";
import Logo from "./Logo";
import QuoteButton from "./QuoteButton";

const PHONE_LABEL = "077 154 4166";
const PHONE_HREF = `tel:+${SITE.whatsappNumber}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 80);
  });

  const solid = pathname !== "/" || scrolled || open;
  const cls = ({ isActive }) =>
    `rounded-md px-3 py-1.5 text-sm font-medium transition hover:text-white ${
      isActive ? "bg-white/10 text-white" : "text-slate-200"
    }`;
  const close = () => setOpen(false);

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: solid ? "rgba(11, 31, 58, 0.96)" : "rgba(11, 31, 58, 0)",
        borderBottomColor: solid ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0)",
      }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-40 border-b ${solid ? "shadow-lg backdrop-blur-md" : ""}`}
    >
      <motion.div
        animate={{ height: scrolled && pathname === "/" && !open ? 58 : 68 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="container-x flex items-center justify-between gap-3"
      >
        <Link to="/" onClick={close} aria-label={SITE.name} className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={cls}>Home</NavLink>
          <div className="group relative">
            <NavLink to="/services" className={cls}>
              <span className="flex items-center gap-1">
                Services <ChevronDown size={14} />
              </span>
            </NavLink>
            <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-lg bg-navy-900 p-2 shadow-xl ring-1 ring-white/10">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services#${s.id}`}
                      className="block rounded px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
                    >
                      {s.waName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <NavLink to="/projects" className={cls}>Projects</NavLink>
          <NavLink to="/gallery" className={cls}>Gallery</NavLink>
          <NavLink to="/about" className={cls}>About</NavLink>
          <NavLink to="/contact" className={cls}>Contact Us</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-xs font-semibold text-white transition hover:text-brand sm:text-sm"
          >
            <Phone size={15} className="shrink-0 text-brand" />
            <span>{PHONE_LABEL}</span>
          </a>

          <div className="hidden lg:block">
            <QuoteButton className="btn btn-primary !py-2" />
          </div>

          <button
            type="button"
            className="text-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </motion.div>

      {open && (
        <nav className="container-x flex max-h-[80vh] flex-col gap-1 overflow-y-auto pb-5 lg:hidden">
          <NavLink to="/" end className={cls} onClick={close}>Home</NavLink>
          <NavLink to="/services" className={cls} onClick={close}>Services</NavLink>
          {services.map((s) => (
            <Link
              key={s.id}
              to={`/services#${s.id}`}
              onClick={close}
              className="px-6 py-1.5 text-sm text-slate-300 hover:text-white"
            >
              {s.waName}
            </Link>
          ))}
          <NavLink to="/projects" className={cls} onClick={close}>Projects</NavLink>
          <NavLink to="/gallery" className={cls} onClick={close}>Gallery</NavLink>
          <NavLink to="/about" className={cls} onClick={close}>About</NavLink>
          <NavLink to="/contact" className={cls} onClick={close}>Contact Us</NavLink>
          <QuoteButton className="btn btn-primary mt-3" />
        </nav>
      )}
    </motion.header>
  );
}
