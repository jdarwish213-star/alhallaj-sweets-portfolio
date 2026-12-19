import { useState, useEffect } from "react";
import logo from "../assets/images/logo.png";
import { useLanguage } from "../language/LanguageContext";

const ORDERS_STORAGE_KEY = "alhallaj_confirmed_orders";

function readOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export default function Navbar() {
  const { lang, setLang, t, tr } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [orders, setOrders] = useState(() => readOrders());
  const [ordersOpen, setOrdersOpen] = useState(false);

  const leftLinks = [
    { label: t(tr.nav.home.en, tr.nav.home.ar), href: "#home" },
    { label: t(tr.nav.collections.en, tr.nav.collections.ar), href: "#categories" },
    { label: t(tr.nav.occasions.en, tr.nav.occasions.ar), href: "#occasions" },
  ];

  const rightLinks = [
    { label: t(tr.nav.story.en, tr.nav.story.ar), href: "#story" },
    { label: t(tr.nav.visit.en, tr.nav.visit.ar), href: "#visit" },
  ];

  const allLinks = [...leftLinks, ...rightLinks];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncOrders = (e) => {
      if (e?.detail) {
        setOrders(e.detail);
      } else {
        setOrders(readOrders());
      }
    };
    window.addEventListener("alhallaj:orders-updated", syncOrders);
    window.addEventListener("storage", syncOrders);
    return () => {
      window.removeEventListener("alhallaj:orders-updated", syncOrders);
      window.removeEventListener("storage", syncOrders);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || ordersOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, ordersOpen]);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const removeOrder = (id) => {
    const updated = orders.filter((o) => o.id !== id);
    setOrders(updated);
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const clearAllOrders = () => {
    setOrders([]);
    try {
      localStorage.removeItem(ORDERS_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const navLinkStyle = scrolled
    ? "text-[#8a6a1f] hover:text-gold"
    : "text-[#7a5c17] hover:text-gold";

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full bg-white transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/30 shadow-[0_8px_30px_rgba(180,145,50,0.12)]"
            : "border-b border-gold/15"
        }`}
      >
        <nav
          dir="ltr"
          className={`mx-auto flex max-w-7xl items-center justify-between bg-white px-4 transition-all duration-500 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] ${
            scrolled ? "py-2" : "py-3 sm:py-3.5"
          }`}
        >
          {/* يسار الشريط على الموبايل (دائرتا اللغة والمحفظة) + روابط اليسار على الديسكتوب */}
          <div className="flex items-center gap-2 lg:gap-0">
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === "en" ? "ar" : "en"))}
                aria-label="Switch language"
                className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border p-2.5 text-xs font-extrabold shadow-sm shadow-gold/15 transition-all duration-300 ${
                  lang === "ar"
                    ? "bg-gold-gradient border-gold text-white"
                    : "border-gold/45 bg-white text-[#8a6a1f] hover:border-gold hover:bg-[#fcf8ec] hover:text-gold"
                }`}
              >
                {lang === "en" ? "AR" : "EN"}
              </button>

              <button
                type="button"
                onClick={() => setOrdersOpen(true)}
                aria-label={t(tr.nav.myOrders.en, tr.nav.myOrders.ar)}
                className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-white p-2.5 text-[#8a6a1f] shadow-sm shadow-gold/15 transition-all duration-300 hover:border-gold hover:bg-[#fcf8ec] hover:text-gold"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                {orders.length > 0 && (
                  <span className="bg-gold-gradient absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white shadow">
                    {orders.length}
                  </span>
                )}
              </button>
            </div>

            <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
              {leftLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`group relative whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 xl:text-[12px] ${navLinkStyle}`}
                  >
                    {l.label}
                    <span className="absolute -bottom-1.5 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* الشعار في المنتصف */}
          <a
            href="#home"
            className="flex items-center justify-center lg:justify-self-center"
            aria-label={t(tr.brandName.en, tr.brandName.ar)}
          >
            <img
              src={logo}
              alt={t(tr.brandName.en, tr.brandName.ar)}
              className={`w-auto object-contain drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)] transition-all duration-500 ${
                scrolled ? "h-11 sm:h-12" : "h-14 sm:h-16 lg:h-[70px]"
              }`}
            />
          </a>

          {/* يمين الشريط على الموبايل (دائرة القائمة) + عناصر الديسكتوب */}
          <div className="flex items-center justify-end gap-2 sm:gap-4 xl:gap-7">
            <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
              {rightLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`group relative whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 xl:text-[12px] ${navLinkStyle}`}
                  >
                    {l.label}
                    <span className="absolute -bottom-1.5 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "en" ? "ar" : "en"))}
              aria-label="Switch language"
              className={`relative hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border text-[11px] font-extrabold shadow-sm shadow-gold/15 transition-all duration-300 lg:flex ${
                lang === "ar"
                  ? "bg-gold-gradient border-gold text-white"
                  : "border-gold/45 bg-white text-[#8a6a1f] hover:border-gold hover:bg-[#fcf8ec] hover:text-gold"
              }`}
            >
              {lang === "en" ? "AR" : "EN"}
            </button>

            <button
              type="button"
              onClick={() => setOrdersOpen(true)}
              aria-label={t(tr.nav.myOrders.en, tr.nav.myOrders.ar)}
              className="relative hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-white text-[#8a6a1f] shadow-sm shadow-gold/15 transition-all duration-300 hover:border-gold hover:bg-[#fcf8ec] hover:text-gold lg:flex"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {orders.length > 0 && (
                <span className="bg-gold-gradient absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white shadow">
                  {orders.length}
                </span>
              )}
            </button>

            <a
              href="https://wa.me/963930308800"
              target="_blank"
              rel="noreferrer"
              className="bg-gold-gradient hidden rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-md shadow-gold/25 transition-all duration-300 hover:brightness-105 lg:inline-flex"
            >
              {t(tr.nav.orderNow.en, tr.nav.orderNow.ar)}
            </a>

            <button
              onClick={() => setOpen(!open)}
              className="relative z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-white p-2.5 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span
                className={`absolute left-1/2 h-0.5 w-5 -translate-x-1/2 bg-[#8a6a1f] transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-[14px]"
                }`}
              />
              <span
                className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 bg-[#8a6a1f] transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-1/2 h-0.5 w-5 -translate-x-1/2 bg-[#8a6a1f] transition-all duration-300 ${
                  open ? "top-1/2 -rotate-45" : "bottom-[14px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {ordersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(tr.nav.myOrders.en, tr.nav.myOrders.ar)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setOrdersOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-md overflow-y-auto rounded-[1.75rem] border border-gold/50 bg-gradient-to-b from-white via-[#fdfbf5] to-[#f6edd6] p-5 text-[#5c4614] shadow-2xl sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-gold/25 pb-3 pr-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9b7826]">
                  {t(tr.brandName.en, tr.brandName.ar)}
                </p>
                <h3 className="font-serif text-xl font-bold text-[#5c4614]">
                  {t(tr.nav.myOrders.en, tr.nav.myOrders.ar)} ({orders.length})
                </h3>
              </div>
              {orders.length > 0 && (
                <button
                  type="button"
                  onClick={clearAllOrders}
                  className="text-xs font-semibold text-[#8a6a1f] underline transition hover:text-gold"
                >
                  {t(tr.nav.clearAll.en, tr.nav.clearAll.ar)}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOrdersOpen(false)}
              aria-label="Close orders list"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-white text-sm font-bold text-[#8a6a1f] transition hover:border-gold hover:bg-gold hover:text-white"
            >
              ✕
            </button>

            {orders.length === 0 ? (
              <div className="py-10 text-center">
                <p className="font-serif text-base font-semibold text-[#6b5117]">
                  {t(tr.nav.noOrders.en, tr.nav.noOrders.ar)}
                </p>
                <p className="mt-1 text-xs text-[#8a6a1f]/80">
                  {t(tr.nav.noOrdersHint.en, tr.nav.noOrdersHint.ar)}
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-2xl border border-gold/30 bg-white/95 p-3.5 text-xs shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold tracking-wider text-[#9b7826]">
                          {ord.id} · {ord.createdAt}
                        </span>
                        <h4 className="font-serif text-sm font-bold text-[#5c4614]">
                          {ord.name}{" "}
                          {ord.desc ? (
                            <span className="font-sans text-[11px] font-normal text-[#8a6a1f]">
                              ({ord.desc})
                            </span>
                          ) : null}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeOrder(ord.id)}
                        aria-label="Remove order"
                        className="text-xs font-bold text-[#9b7826]/70 transition hover:text-[#5c4614]"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between border-t border-gold/20 pt-2">
                      <span className="text-[#7a5c17]">
                        {t(tr.nav.qty.en, tr.nav.qty.ar)}: <strong>{ord.quantity}</strong> × {ord.unitPrice}
                      </span>
                      <span className="font-serif text-sm font-bold text-gold-gradient">
                        {ord.totalPrice}
                      </span>
                    </div>

                    <p className="mt-1.5 text-[11px] text-[#6b5117]">
                      <strong>{t(tr.nav.delivery.en, tr.nav.delivery.ar)}:</strong> {ord.deliveryMethod}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-[#6b5117]">
                      <strong>{t(tr.nav.address.en, tr.nav.address.ar)}:</strong> {ord.address}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-white/95 px-6 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <img
          src={logo}
          alt=""
          className="mb-8 h-20 w-auto drop-shadow-[0_0_14px_rgba(212,175,55,0.4)]"
        />

        <ul className="flex flex-col items-center gap-5">
          {allLinks.map((l, i) => (
            <li
              key={l.href}
              className={`transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
            >
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-serif text-2xl font-semibold text-[#8a6a1f] transition-colors hover:text-gold sm:text-3xl"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

        <div className="mt-6 text-center text-xs font-semibold uppercase tracking-[0.3em] text-[#8a6a1f]">
          <p>{t(tr.nav.locationLabel.en, tr.nav.locationLabel.ar)}</p>
          <a
            href="tel:+963930308800"
            className="mt-2 block transition-colors hover:text-gold"
          >
            {t(tr.nav.phoneDisplay.en, tr.nav.phoneDisplay.ar)}
          </a>
        </div>
      </div>
    </>
  );
}