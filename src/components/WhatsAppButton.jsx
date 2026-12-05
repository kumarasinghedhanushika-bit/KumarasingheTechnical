import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "../config/site";

const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20`;

export default function WhatsAppButton() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="group fixed bottom-5 right-5 z-50 flex items-center">
      {/* Hover tooltip */}
      <span className="pointer-events-none mr-3 translate-x-2 whitespace-nowrap rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
        Chat with us
      </span>

      <div className="relative flex h-14 w-14 items-center justify-center">
        {/* Pulsing ring behind WhatsApp button */}
        {!prefersReduced && (
          <motion.span
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
            aria-hidden="true"
          />
        )}

        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          whileHover={prefersReduced ? {} : { scale: 1.08 }}
          whileTap={prefersReduced ? {} : { scale: 0.95 }}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-colors hover:brightness-105"
        >
          {/* Official-style WhatsApp glyph */}
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path d="M16.01 3.2C8.94 3.2 3.2 8.93 3.2 16c0 2.26.6 4.47 1.72 6.42L3.1 28.8l6.55-1.72a12.77 12.77 0 0 0 6.36 1.69h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.06A12.73 12.73 0 0 0 16.01 3.2zm0 23.4h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.89 1.02 1.04-3.79-.25-.39A10.56 10.56 0 0 1 5.4 16c0-5.85 4.76-10.6 10.61-10.6 2.83 0 5.5 1.1 7.5 3.1a10.53 10.53 0 0 1 3.1 7.5c0 5.85-4.76 10.6-10.6 10.6zm5.82-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.35.53 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
          </svg>
        </motion.a>
      </div>
    </div>
  );
}
