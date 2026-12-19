import { useLanguage } from "../language/LanguageContext";

export default function Testimonials() {
  const { t, tr } = useLanguage();

  const testimonialsList = tr.testimonials.items.map((item) => ({
    name: t(item.name.en, item.name.ar),
    role: t(item.role.en, item.role.ar),
    rating: t(item.rating.en, item.rating.ar),
    badge: t(item.badge.en, item.badge.ar),
    quote: t(item.quote.en, item.quote.ar),
  }));

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-x-clip bg-white px-3 py-12 text-[#5c4614] sm:px-8 lg:py-16"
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

          filter: drop-shadow(0 4px 10px rgba(180, 145, 50, 0.14))
            drop-shadow(0 18px 28px rgba(180, 145, 50, 0.18));
          animation: alhallaj-ticket-hover 3s ease infinite;
          will-change: transform, filter;
        }

        @keyframes alhallaj-ticket-hover {
          50% {
            filter: drop-shadow(0 8px 14px rgba(180, 145, 50, 0.18))
              drop-shadow(0 26px 36px rgba(212, 175, 55, 0.24));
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
          background-color: #fdfbf5;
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
            linear-gradient(to bottom, rgba(255, 255, 255, 0.72), 90%, rgba(242, 226, 182, 0.85)),
            conic-gradient(
              at 60% 50%,
              #fffdf7,
              #d4af37,
              #f6e29c,
              #b89232,
              #fffaf0,
              #ffe9a8,
              #c8962e,
              #e2b84b,
              #fffdf7,
              #d4af37,
              #b89232,
              #f2cf75,
              #fffdf7
            );
        }

        .alhallaj-ticket-card .holographic::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background:
            radial-gradient(circle at 70% 20%, rgba(255, 232, 150, 0.55), transparent),
            repeating-radial-gradient(
              circle at 30% 80%,
              rgba(255, 255, 255, 0.55),
              rgba(212, 175, 55, 0.25) 48px,
              rgba(246, 237, 214, 0.45) 150px
            );
          mix-blend-mode: multiply;
        }

        .alhallaj-ticket-card .holographic::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(
            to bottom,
            rgba(255, 245, 200, 0.35),
            rgba(212, 175, 55, 0.3),
            rgba(255, 255, 255, 0.35),
            rgba(212, 175, 55, 0.3)
          );
          mix-blend-mode: screen;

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
          color: #6e5214;
          text-shadow: 0 1px 4px rgba(255, 255, 255, 0.9);
          -webkit-text-stroke: rgba(212, 175, 55, 0.45) 0.5px;
        }

        .alhallaj-ticket-card .body {
          grid-area: body;
          margin: 0 1em;
          padding: 0.45em 0.5em;
          font-weight: 400;
          color: #5c4614;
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
          color: #6e5214;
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
            0px 0 0 1px #6e5214,
            5px 0 0 1px #6e5214,
            7px 0 0 1px #6e5214,
            11px 0 0 1px #6e5214,
            15px 0 0 1px #6e5214,
            16px 0 0 1px #6e5214,
            22px 0 0 1px #6e5214,
            27px 0 0 1px #6e5214,
            30px 0 0 1px #6e5214,
            35px 0 0 1px #6e5214,
            36px 0 0 1px #6e5214,
            39px 0 0 1px #6e5214,
            43px 0 0 1px #6e5214,
            47px 0 0 1px #6e5214,
            50px 0 0 1px #6e5214,
            55px 0 0 1px #6e5214,
            59px 0 0 1px #6e5214,
            60px 0 0 1px #6e5214,
            64px 0 0 1px #6e5214,
            69px 0 0 1px #6e5214,
            70px 0 0 1px #6e5214,
            74px 0 0 1px #6e5214;
          transform: translateX(37px);
        }

        .alhallaj-ticket-card .symbol {
          position: absolute;
          top: 1.35em;
          right: 2px;
          rotate: 185deg;
          font-size: 1rem;
          color: #b89232;
          line-height: 0.5;
          opacity: 0.7;
        }

        .alhallaj-ticket-card .notes {
          position: absolute;
          inset: 0;
          overflow: hidden;
          font-size: 4.2rem;
          color: #d4af37;
          mix-blend-mode: multiply;
          transform: translateY(20%);
          z-index: 1;
          pointer-events: none;
          opacity: 0.35;
        }

        .alhallaj-ticket-card .notes:nth-child(2) {
          transform: translateY(40%);
        }

        .alhallaj-ticket-card .notes:nth-child(3) {
          transform: translateY(60%);
        }
      `}</style>

      <div className="relative mx-auto w-full max-w-6xl min-w-0">
        <div className="flex flex-col justify-between gap-4 border-b border-gold/25 pb-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-gradient sm:tracking-[0.3em]">
                {t(tr.testimonials.eyebrow.en, tr.testimonials.eyebrow.ar)}
              </p>
              <span className="h-px w-8 bg-gold/40 sm:w-10" />
            </div>

            <h2
              id="testimonials-heading"
              className="font-serif font-bold font-soft text-2xl leading-tight text-[#5c4614] sm:text-4xl"
            >
              {t(tr.testimonials.titlePrefix.en, tr.testimonials.titlePrefix.ar)}{" "}
              <span className="italic text-gold-gradient">
                {t(tr.testimonials.titleAccent.en, tr.testimonials.titleAccent.ar)}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#7a5c17]/85 sm:text-sm">
            {t(tr.testimonials.subtitle.en, tr.testimonials.subtitle.ar)}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex min-w-0 justify-center py-2 lg:col-span-4">
            <div dir="ltr" className="alhallaj-ticket-card">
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
                <em className="block font-serif text-sm font-semibold not-italic text-[#5c4614]">
                  {t(tr.testimonials.passTitle.en, tr.testimonials.passTitle.ar)}
                </em>
                <span className="mt-1.5 block text-xs font-medium text-[#7a5c17]">
                  {t(tr.testimonials.passRating.en, tr.testimonials.passRating.ar)}
                </span>
                <span className="mt-1.5 block text-[11px] leading-snug text-[#8a6a1f]">
                  {t(tr.testimonials.passMeta.en, tr.testimonials.passMeta.ar)}
                </span>
              </div>

              <div className="footer">
                <div className="number">
                  {t(tr.testimonials.passCodePrefix.en, tr.testimonials.passCodePrefix.ar)}{" "}
                  <span className="bold">VIP-01</span>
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
                    lightingColor="#fff8dc"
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
            {testimonialsList.map((item, idx) => (
              <article
                key={item.name}
                className="group flex min-w-0 flex-col justify-between rounded-[1.5rem] border border-gold/40 bg-white p-5 shadow-md shadow-gold/10 transition-all duration-300 hover:-translate-y-1 hover:border-gold"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-gold/50 bg-[#fdfbf5] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-gold-gradient">
                      {item.rating}
                    </span>
                    <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#8a6a1f]">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-[#6b5117] sm:text-[13px]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-gold/20 pt-3">
                  <div className="min-w-0">
                    <p className="truncate font-serif font-bold text-sm text-[#5c4614]">
                      {item.name}
                    </p>
                    <p className="truncate text-[11px] text-[#8a6a1f]">
                      {item.role}
                    </p>
                  </div>
                  <span className="shrink-0 font-serif text-xs font-bold text-[#9b7826]">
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