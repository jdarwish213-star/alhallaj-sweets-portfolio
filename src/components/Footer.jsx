import { useEffect, useState } from "react";
import logoImg from "../assets/images/logo.png";
import { useLanguage } from "../language/LanguageContext";

export default function Footer() {
  const { t, tr } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  const quickLinks = [
    { label: t(tr.footer.products.en, tr.footer.products.ar), href: "#collection" },
    { label: t(tr.footer.occasions.en, tr.footer.occasions.ar), href: "#occasions" },
    { label: t(tr.footer.story.en, tr.footer.story.ar), href: "#story" },
    { label: t(tr.footer.reviews.en, tr.footer.reviews.ar), href: "#testimonials" },
    { label: t(tr.footer.visit.en, tr.footer.visit.ar), href: "#visit-store" },
  ];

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
        className="relative isolate overflow-x-clip border-t border-[#9e7821] bg-gradient-to-b from-[#d8b153] via-[#c79d3b] to-[#b58a29] px-3 pb-6 pt-7 text-[#3b2906] sm:px-8 sm:pb-8 sm:pt-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#fff3c4]/85 to-transparent"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffe599]/20 blur-3xl"
        />

        <div dir="ltr" className="relative mx-auto w-full max-w-6xl min-w-0">
          <div className="grid grid-cols-1 items-center gap-4 border-b border-[#5c410b]/25 pb-6 md:grid-cols-3 md:gap-6 md:pb-8">
            <div className="order-1 flex min-w-0 items-center justify-center md:order-2">
              <a
                href="#"
                aria-label={t(tr.brandName.en, tr.brandName.ar)}
                className="group inline-flex items-center justify-center"
              >
                <img
                  src={logoImg}
                  alt={t(tr.brandName.en, tr.brandName.ar)}
                  className="h-20 w-auto max-w-[210px] object-contain drop-shadow-[0_8px_18px_rgba(59,41,6,0.28)] transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:max-w-[260px]"
                />
              </a>
            </div>

            <nav
              aria-label="Footer navigation"
              className="order-2 flex min-w-0 flex-wrap items-center justify-center gap-x-4 gap-y-1.5 md:order-1 md:justify-start"
            >
              {quickLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[11px] font-semibold text-[#473208] transition-colors duration-300 hover:text-white sm:text-xs"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="order-3 flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] sm:text-xs md:flex-col md:items-end md:justify-end md:gap-1 md:text-right">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#473208]">
                {t(tr.footer.dailyHospitality.en, tr.footer.dailyHospitality.ar)}
              </span>
              <span className="text-[#4f3809]/90">
                {t(tr.footer.freshTraysGifts.en, tr.footer.freshTraysGifts.ar)}
              </span>
              <span className="font-bold text-[#362505]">
                +963 930 308 800
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#473208]/90">
            <p className="truncate">
              © {currentYear}{" "}
              <span className="font-bold text-[#362505]">
                {t(tr.brandName.en, tr.brandName.ar)}
              </span>
              . {t(tr.footer.rights.en, tr.footer.rights.ar)}
            </p>
            <p className="hidden items-center gap-1.5 sm:inline-flex">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#473208]" />
              <span>
                {t(tr.footer.craftedGathering.en, tr.footer.craftedGathering.ar)}
              </span>
            </p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={handleScrollToTop}
        aria-label={t(tr.footer.scrollTopAria.en, tr.footer.scrollTopAria.ar)}
        className={`fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#5c410b]/45 bg-gradient-to-b from-[#e4bf63] via-[#cfa43f] to-[#b88d2c] text-[#3b2906] shadow-lg shadow-[#3b2906]/25 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#3b2906] hover:text-white ${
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