import { useEffect, useState } from "react";
import logoImg from "../assets/images/logo.png";

const QUICK_LINKS = [
  { label: "Products", href: "#collection" },
  { label: "Occasions", href: "#occasions" },
  { label: "Story", href: "#story" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Visit", href: "#visit-store" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 320);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        aria-label="Site footer"
        className="relative isolate overflow-x-clip border-t border-gold/45 px-3 pb-6 pt-7 text-white sm:px-8 sm:pb-8 sm:pt-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
        />

        <div dir="ltr" className="relative mx-auto w-full max-w-6xl min-w-0">
          <div className="grid grid-cols-1 items-center gap-4 border-b border-gold/20 pb-6 md:grid-cols-3 md:gap-6 md:pb-8">
            <div className="order-1 flex min-w-0 items-center justify-center md:order-2">
              <a
                href="#"
                aria-label="Alhallaj Sweets Home"
                className="group inline-flex items-center justify-center"
              >
                <img
                  src={logoImg}
                  alt="Alhallaj Sweets Logo"
                  className="h-20 w-auto max-w-[210px] object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:max-w-[260px]"
                />
              </a>
            </div>

            <nav
              aria-label="Footer navigation"
              className="order-2 flex min-w-0 flex-wrap items-center justify-center gap-x-4 gap-y-1.5 md:order-1 md:justify-start"
            >
              {QUICK_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[11px] font-medium text-white/70 transition-colors duration-300 hover:text-gold-light sm:text-xs"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="order-3 flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] sm:text-xs md:flex-col md:items-end md:justify-end md:gap-1 md:text-right">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-gradient">
                Daily Hospitality
              </span>
              <span className="text-white/65">Fresh Trays • Gift Boxes</span>
              <span className="font-medium text-gold-light/90">
                +963 930 308 800
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/50">
            <p className="truncate">
              © {currentYear}{" "}
              <span className="font-semibold text-white/75">Alhallaj Sweets</span>.
              All rights reserved.
            </p>
            <p className="hidden items-center gap-1.5 sm:inline-flex">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              <span>Crafted for every gathering</span>
            </p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={handleScrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold/65 bg-gradient-to-b from-[#2f1f12] to-[#120b07] text-[#f3d27a] shadow-xl shadow-black/60 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:text-white ${
          showScrollTop
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-none stroke-current"
          strokeWidth="2.3"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}