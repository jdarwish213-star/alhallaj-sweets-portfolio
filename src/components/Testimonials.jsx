const TESTIMONIALS = [
  {
    name: "Nour Al-Mansoor",
    role: "Family Gathering",
    rating: "5.0 ★",
    badge: "Verified Tray",
    quote:
      "The baklava arrived crisp and fragrant, and the pistachio balance felt genuinely handcrafted. Everyone at the table asked where it was from.",
  },
  {
    name: "Tariq Haddad",
    role: "Gift Box Order",
    rating: "5.0 ★",
    badge: "Verified Gift",
    quote:
      "Clean presentation, rich flavors without being overly heavy, and reliable timing. Ideal when you want a gift box that looks special.",
  },
  {
    name: "Lina Kassis",
    role: "Event Hosting",
    rating: "5.0 ★",
    badge: "Verified Event",
    quote:
      "From assorted trays to patisserie bites, every piece tasted fresh and well-balanced. It immediately became our go-to for hosting.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-x-clip px-3 py-12 sm:px-8 lg:py-16"
    >
      <style>{`
        .alhallaj-ticket-card {
          --width: 210px;
          --height: 350px;
          --perforation-size: 12px;
          --cutouts-adjust: 74px;

          position: relative;
          display: grid;
          grid-template-rows: auto 1fr auto;
          gap: 0.85rem;
          grid-template-areas:
            "header"
            "body"
            "footer";

          width: var(--width);
          height: var(--height);
          padding: var(--perforation-size) 0;

          font-family: "Inter", sans-serif;
          font-size: 0.95rem;
          user-select: none;
          overflow: hidden;

          filter: drop-shadow(0 2px 1px rgba(0, 0, 0, 0.25))
            drop-shadow(0 6px 8px rgba(0, 0, 0, 0.35))
            drop-shadow(0 18px 24px rgba(0, 0, 0, 0.45))
            drop-shadow(0 36px 45px rgba(212, 175, 55, 0.16));
          animation: alhallaj-ticket-hover 3s ease infinite;
          will-change: transform, filter;
        }

        @keyframes alhallaj-ticket-hover {
          50% {
            filter: drop-shadow(0 4px 4px rgba(0, 0, 0, 0.2))
              drop-shadow(0 10px 14px rgba(0, 0, 0, 0.28))
              drop-shadow(0 26px 32px rgba(0, 0, 0, 0.35))
              drop-shadow(0 50px 55px rgba(212, 175, 55, 0.24));
            transform: translateY(-7px) scale(1.02);
          }
        }

        .alhallaj-ticket-card .filter {
          position: absolute;
        }

        .alhallaj-ticket-card .bg {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background-color: #2b1b0e;
          filter: url(#alhallaj-bump);
          mask:
            radial-gradient(
              circle at 50% 0,
              #fff0 calc(var(--perforation-size) - 5px),
              #000 calc(var(--perforation-size) - 4px)
            ),
            radial-gradient(
              circle at 50% 100%,
              #fff0 calc(var(--perforation-size) - 5px),
              #000 calc(var(--perforation-size) - 4px)
            ),
            radial-gradient(circle 8px at left center, #000 98%, #0000 100%),
            radial-gradient(circle 8px at right center, #000 98%, #0000 100%),
            repeating-linear-gradient(
              90deg,
              #000 10px,
              #000 15px,
              #0000 16px,
              #0000 24px
            );

          mask-repeat: repeat-x, repeat-x, no-repeat, no-repeat, repeat-x;

          mask-size:
            calc(var(--perforation-size) * 2) 100%,
            calc(var(--perforation-size) * 2) 100%,
            16px 16px,
            16px 16px,
            10px 2px;

          mask-position:
            calc(0.5 * var(--perforation-size)) top,
            calc(0.5 * var(--perforation-size)) bottom,
            left var(--cutouts-adjust),
            right var(--cutouts-adjust),
            0 calc(var(--cutouts-adjust) + 7px);

          mask-composite: intersect, exclude, add, add;
        }

        .alhallaj-ticket-card .holographic {
          background-image:
            linear-gradient(to bottom, rgba(246, 211, 122, 0.35), 90%, rgba(15, 9, 5, 0.55)),
            conic-gradient(
              at 60% 50%,
              #5a3c16,
              #d4af37,
              #f6e29c,
              #8c621e,
              #c8962e,
              #ffe9a8,
              #a97822,
              #e2b84b,
              #2a190c,
              #b88728,
              #7c5619,
              #f2cf75,
              #5a3c16
            );
        }

        .alhallaj-ticket-card .holographic::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background:
            radial-gradient(circle at 70% 20%, rgba(255, 224, 130, 0.55), transparent),
            repeating-radial-gradient(
              circle at 30% 80%,
              rgba(255, 248, 220, 0.35),
              rgba(184, 134, 45, 0.45) 48px,
              rgba(43, 27, 14, 0.6) 150px
            );
          mix-blend-mode: color-burn;
        }

        .alhallaj-ticket-card .holographic::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(
            to bottom,
            rgba(255, 215, 110, 0.25),
            rgba(212, 175, 55, 0.45),
            rgba(120, 82, 20, 0.35),
            rgba(255, 215, 110, 0.25)
          );
          mix-blend-mode: difference;

          animation: alhallaj-bg-pos 3s ease-in-out infinite alternate;
          background-position: 0 0;
          background-size: 100% 300%;
          background-repeat: repeat;
        }

        @keyframes alhallaj-bg-pos {
          to {
            background-position: 0 500px;
          }
        }

        .alhallaj-ticket-card .header {
          position: relative;
          grid-area: header;
          margin: 0 8px;
          text-align: center;
          z-index: 1;
          font-family: "Impact", sans-serif;
          font-size: 2.35rem;
          letter-spacing: 2px;
          color: #fff3c4;
          text-shadow: 0 2px 6px rgba(0, 0, 0, 0.65);
          -webkit-text-stroke: rgba(255, 226, 138, 0.65) 0.5px;
          mix-blend-mode: difference;
        }

        .alhallaj-ticket-card .body {
          grid-area: body;
          margin: 0 1em;
          padding: 0.45em 0.5em;
          font-weight: 400;
          color: #1a1007;
          z-index: 1;
          text-align: center;
        }

        .alhallaj-ticket-card .footer {
          grid-area: footer;
          z-index: 1;
          margin: 0 1em 0.85em 1em;
        }

        .alhallaj-ticket-card .number {
          margin-bottom: 0.65rem;
          text-align: center;
          border-radius: 999px 0;
          color: #160d06;
          font-weight: 500;
          font-size: 0.82rem;
        }

        .alhallaj-ticket-card .number .bold {
          font-weight: 700;
        }

        .alhallaj-ticket-card .barcode {
          justify-self: center;
          width: 0;
          height: 30px;
          box-shadow:
            0px 0 0 1px #140c06,
            5px 0 0 1px #140c06,
            7px 0 0 1px #140c06,
            11px 0 0 1px #140c06,
            15px 0 0 1px #140c06,
            16px 0 0 1px #140c06,
            22px 0 0 1px #140c06,
            27px 0 0 1px #140c06,
            30px 0 0 1px #140c06,
            35px 0 0 1px #140c06,
            36px 0 0 1px #140c06,
            39px 0 0 1px #140c06,
            43px 0 0 1px #140c06,
            47px 0 0 1px #140c06,
            50px 0 0 1px #140c06,
            55px 0 0 1px #140c06,
            59px 0 0 1px #140c06,
            60px 0 0 1px #140c06,
            64px 0 0 1px #140c06,
            69px 0 0 1px #140c06,
            70px 0 0 1px #140c06,
            74px 0 0 1px #140c06;
          transform: translateX(37px);
        }

        .alhallaj-ticket-card .symbol {
          position: absolute;
          top: 1.35em;
          right: 2px;
          rotate: 185deg;
          font-size: 1rem;
          color: #ffe79e;
          line-height: 0.5;
          opacity: 0.55;
        }

        .alhallaj-ticket-card .notes {
          position: absolute;
          inset: 0;
          overflow: hidden;
          font-size: 4.2rem;
          color: #f3d27a;
          mix-blend-mode: color-burn;
          transform: translateY(20%);
          z-index: 1;
          pointer-events: none;
        }

        .alhallaj-ticket-card .notes:nth-child(2) {
          transform: translateY(40%);
        }

        .alhallaj-ticket-card .notes:nth-child(3) {
          transform: translateY(60%);
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
      />

      <div dir="ltr" className="relative mx-auto w-full max-w-6xl min-w-0">
        <div className="flex flex-col justify-between gap-4 border-b border-gold/20 pb-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-gradient sm:tracking-[0.3em]">
                Testimonials
              </p>
              <span className="h-px w-8 bg-gold/35 sm:w-10" />
            </div>

            <h2
              id="testimonials-heading"
              className="font-serif font-bold font-soft text-2xl leading-tight text-white sm:text-4xl"
            >
              Words From <span className="italic text-gold-gradient">Our Guests</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-white/60 sm:text-sm">
            Impressions from gatherings, celebrations, and sweet boxes shared
            around the table.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex min-w-0 justify-center py-2 lg:col-span-4">
            <div className="alhallaj-ticket-card">
              <div className="notes" aria-hidden="true">
                ✦✦✦✦✦
              </div>
              <div className="notes" aria-hidden="true">
                ✦✦✦✦
              </div>
              <div className="notes" aria-hidden="true">
                ✦✦✦✦✦
              </div>

              <div className="header">
                ALHALLAJ
                <div className="symbol" aria-hidden="true">
                  ✦
                </div>
              </div>

              <div className="body">
                <em className="block font-serif text-sm font-semibold not-italic text-[#231408]">
                  Guest Appreciation Pass
                </em>
                <span className="mt-1.5 block text-xs font-medium text-[#2c1a0b]">
                  5.0 ★ Rated Craft
                </span>
                <span className="mt-1.5 block text-[11px] leading-snug text-[#231408]/85">
                  Fresh Trays • Pure Nuts
                </span>
              </div>

              <div className="footer">
                <div className="number">
                  Pass <span className="bold">VIP-01</span>
                </div>
                <div className="barcode" />
              </div>

              <div className="bg holographic" />
              <svg className="filter" aria-hidden="true">
                <filter id="alhallaj-bump">
                  <feTurbulence
                    result="noise"
                    numOctaves="3"
                    baseFrequency="0.7"
                    type="fractalNoise"
                  />
                  <feSpecularLighting
                    in="noise"
                    result="specular"
                    lightingColor="#fff4c2"
                    specularExponent="25"
                    specularConstant="0.8"
                    surfaceScale="0.15"
                  >
                    <fePointLight z="210" y="100" x="100" />
                  </feSpecularLighting>
                  <feComposite
                    result="noise2"
                    operator="in"
                    in="specular"
                    in2="SourceGraphic"
                  />
                  <feBlend mode="screen" in2="noise2" in="SourceGraphic" />
                </filter>
              </svg>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-8">
            {TESTIMONIALS.map((item, idx) => (
              <article
                key={item.name}
                className="group flex min-w-0 flex-col justify-between rounded-[1.5rem] border border-gold/30 bg-gradient-to-b from-[#2b1e13] to-[#130d08] p-5 shadow-xl shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-gold/50 bg-black/75 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-gold-gradient">
                      {item.rating}
                    </span>
                    <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-white/50">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-gold/20 pt-3">
                  <div className="min-w-0">
                    <p className="truncate font-serif font-bold text-sm text-white">
                      {item.name}
                    </p>
                    <p className="truncate text-[11px] text-white/55">
                      {item.role}
                    </p>
                  </div>
                  <span className="shrink-0 font-serif text-xs font-bold text-gold/70">
                    0{idx + 1}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}