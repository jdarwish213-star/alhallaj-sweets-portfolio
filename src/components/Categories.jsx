import { groups } from "../data/products";

export default function Categories() {
  return (
    <section
      id="categories"
      className="relative overflow-x-clip px-4 pb-10 pt-16 sm:px-8 sm:pb-14 sm:pt-20"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.5em] text-gold-light/80 sm:text-xs">
            Curated For You
          </p>
          <h2 className="mt-4 font-serif font-bold font-soft text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            Taste the{" "}
            <span className="italic text-gold-gradient">Finest</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm font-light text-white/60 sm:text-base">
            Four signature worlds of sweetness. Choose yours.
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/60 sm:w-16" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px w-10 bg-gold/60 sm:w-16" />
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-x-4 gap-y-20 overflow-x-clip sm:mt-24 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-0">
          {groups.map((g, i) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="group relative block h-[230px] overflow-visible rounded-[1.75rem] border border-gold/30 bg-gradient-to-b from-[#3a2616] via-[#24160d] to-[#120b06] shadow-xl shadow-black/40 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-gold/10 sm:h-[285px]"
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem]">
                <div className="sprinkles absolute inset-0 opacity-80" />
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/20 blur-2xl transition-opacity duration-500 group-hover:bg-gold/35" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <span className="absolute right-4 top-4 font-serif text-xs font-bold tracking-widest text-gold/70 sm:text-sm">
                0{i + 1}
              </span>

              <div
                data-src={i}
                className="pointer-events-none absolute inset-x-0 -top-14 h-32 overflow-hidden sm:-top-16 sm:h-44"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-3 pb-4 text-center sm:pb-5">
                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-gold-light/80 sm:text-[10px]">
                  {g.tag}
                </span>
                <h3 className="mt-1 font-serif font-bold font-soft text-lg text-white sm:text-2xl">
                  {g.name}
                </h3>
                <p className="mt-1 hidden text-xs font-light leading-snug text-white/60 sm:block">
                  {g.blurb}
                </p>
                <span className="mt-2 inline-flex items-center gap-1.5 border-t border-gold/30 pt-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold transition-all duration-300 group-hover:gap-3 sm:text-xs">
                  Explore <span>→</span>
                </span>
              </div>
            </a>
          ))}
        </div>

        <div data-trigger className="mt-16 flex justify-center sm:mt-20">
          <a
            href="#donuts"
            className="group inline-flex items-center gap-3 rounded-full border border-gold/60 bg-[#1a1009]/80 px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold shadow-md shadow-black/40 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-black sm:px-10"
          >
            Discover More
            <span className="transition-transform duration-300 group-hover:translate-y-1">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}