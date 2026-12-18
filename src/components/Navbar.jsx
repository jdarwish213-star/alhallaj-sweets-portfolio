import { useState, useEffect } from "react";
import logo from "../assets/images/logo.png";

const leftLinks = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#categories" },
  { label: "Occasions", href: "#occasions" },
];

const rightLinks = [
  { label: "Our Story", href: "#story" },
  { label: "Visit Us", href: "#visit" },
];

const allLinks = [...leftLinks, ...rightLinks];

const linkClass =
  "relative text-[12px] xl:text-[13px] font-semibold uppercase tracking-[0.15em] text-white/90 hover:text-gold transition-colors duration-300 group whitespace-nowrap";

function NavLink({ link }) {
  return (
    <a href={link.href} className={linkClass}>
      {link.label}
      <span className="absolute -bottom-1.5 left-1/2 h-px w-0 -translate-x-1/2 bg-gold transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-black/85 shadow-lg shadow-black/40 backdrop-blur-md"
            : "bg-gradient-to-b from-black/70 via-black/30 to-transparent"
        }`}
      >
        <div
          className={`hidden overflow-hidden border-b border-gold/20 transition-all duration-500 sm:block ${
            scrolled ? "max-h-0 border-transparent opacity-0" : "max-h-10 opacity-100"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] uppercase tracking-[0.25em] text-gold-light/80">
            <span>Sweida · Syria</span>
            <span className="hidden md:inline">
              Handcrafted Sweets &amp; Fine Chocolate
            </span>
            <a
              href="tel:+963930308800"
              className="transition-colors hover:text-gold"
            >
              +963 930 308 800
            </a>
          </div>
        </div>

        <nav
          className={`mx-auto grid max-w-7xl grid-cols-3 items-center px-4 transition-all duration-500 sm:px-6 lg:grid-cols-[1fr_auto_1fr] ${
            scrolled ? "py-2" : "py-3 sm:py-4"
          }`}
        >
          <div className="flex items-center">
            <button
              onClick={() => setOpen(!open)}
              className="relative z-[60] h-10 w-10 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span
                className={`absolute left-1/2 h-0.5 w-6 -translate-x-1/2 bg-gold transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-[13px]"
                }`}
              />
              <span
                className={`absolute left-1/2 top-1/2 h-0.5 w-6 -translate-x-1/2 bg-gold transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-1/2 h-0.5 w-6 -translate-x-1/2 bg-gold transition-all duration-300 ${
                  open ? "top-1/2 -rotate-45" : "bottom-[13px]"
                }`}
              />
            </button>

            <ul className="hidden items-center gap-6 xl:gap-9 lg:flex">
              {leftLinks.map((l) => (
                <li key={l.href}>
                  <NavLink link={l} />
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#home"
            className="flex items-center justify-center justify-self-center"
            aria-label="Alhallaj Sweets"
          >
            <img
              src={logo}
              alt="Alhallaj Sweets logo"
              className={`w-auto object-contain drop-shadow-[0_0_10px_rgba(212,175,55,0.4)] transition-all duration-500 ${
                scrolled ? "h-11 sm:h-12" : "h-14 sm:h-16 lg:h-[72px]"
              }`}
            />
          </a>

          <div className="flex items-center justify-end gap-6 xl:gap-9">
            <ul className="hidden items-center gap-6 xl:gap-9 lg:flex">
              {rightLinks.map((l) => (
                <li key={l.href}>
                  <NavLink link={l} />
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/963930308800"
              target="_blank"
              rel="noreferrer"
              className="bg-gold-gradient rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-all duration-300 hover:brightness-110 sm:px-6 sm:text-xs"
            >
              <span className="hidden sm:inline">Order Now</span>
              <span className="sm:hidden">Order</span>
            </a>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/95 px-6 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <img
          src={logo}
          alt=""
          className="mb-8 h-20 w-auto drop-shadow-[0_0_14px_rgba(212,175,55,0.45)]"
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
                className="font-serif text-2xl text-white transition-colors hover:text-gold sm:text-3xl"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 h-px w-24 bg-gold/50" />

        <div className="mt-6 text-center text-xs uppercase tracking-[0.3em] text-gold-light/80">
          <p>Sweida · Syria</p>
          <a
            href="tel:+963930308800"
            className="mt-2 block transition-colors hover:text-gold"
          >
            +963 930 308 800
          </a>
        </div>
      </div>
    </>
  );
}