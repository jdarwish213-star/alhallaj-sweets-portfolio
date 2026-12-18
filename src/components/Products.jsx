import { groups, DEFAULT_PRICE } from "../data/products";

const PHONE = "963930308800";

function ProductCard({ p }) {
  const price = p.price ?? DEFAULT_PRICE;
  const msg = encodeURIComponent(`Hello, I would like to order: ${p.name}`);

  return (
    <div className="group relative z-40 mt-12 rounded-[1.5rem] border border-gold/30 bg-gradient-to-b from-[#2b1e13] to-[#130d08] px-3 pb-4 pt-20 text-center shadow-xl shadow-black/40 transition-colors duration-500 hover:border-gold/70 sm:px-4 sm:pt-24">
      <div className="pointer-events-none absolute inset-x-4 top-6 h-16 rounded-full bg-gold/15 blur-2xl" />

      <div className="pointer-events-none absolute inset-x-0 -top-10 flex h-28 items-center justify-center sm:h-32">
        {p.image ? (
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            className="h-full w-auto object-contain drop-shadow-[0_14px_14px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-gold/40 bg-gold/10 sm:h-24 sm:w-24">
            <span className="h-3 w-3 rotate-45 bg-gold" />
          </div>
        )}
      </div>

      <h4 className="relative font-serif font-bold font-soft text-sm text-white sm:text-lg">
        {p.name}
      </h4>
      <p className="relative mt-1 text-[11px] text-white/60 sm:text-xs">{p.desc}</p>

      <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-gold/20 pt-3">
        <span className="font-serif font-bold font-soft text-base text-gold-gradient sm:text-lg">
          {price}
        </span>
        <a
          href={`https://wa.me/${PHONE}?text=${msg}`}
          target="_blank"
          rel="noreferrer"
          className="bg-gold-gradient rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-black transition hover:brightness-110 sm:px-4 sm:text-[11px]"
        >
          Order
        </a>
      </div>
    </div>
  );
}

function FeaturedCategoryCard({ group, index }) {
  const title = group.featuredTitle || `${group.name} Special`;
  const desc = group.featuredDesc || group.tag;
  const price = group.featuredPrice ?? DEFAULT_PRICE;
  const msg = encodeURIComponent(`Hello, I would like to order: ${title}`);

  return (
    <div className="group relative z-20 col-span-2 mt-12 rounded-[1.5rem] border border-gold/60 bg-gradient-to-b from-[#362517] to-[#130d08] px-3 pb-4 pt-20 text-center shadow-xl shadow-black/50 transition-colors duration-500 hover:border-gold sm:px-4 sm:pt-24 lg:col-span-1">
      <div className="pointer-events-none absolute inset-x-4 top-6 h-16 rounded-full bg-gold/25 blur-2xl" />

      <div
        data-dst={index}
        className="pointer-events-none absolute inset-x-0 -top-10 mx-auto h-28 w-28 sm:h-32 sm:w-32"
      />

      <h4 className="relative font-serif font-bold font-soft text-sm text-white sm:text-lg">
        {title}
      </h4>
      <p className="relative mt-1 text-[11px] text-white/60 sm:text-xs">{desc}</p>

      <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-gold/30 pt-3">
        <span className="font-serif font-bold font-soft text-base text-gold-gradient sm:text-lg">
          {price}
        </span>
        <a
          href={`https://wa.me/${PHONE}?text=${msg}`}
          target="_blank"
          rel="noreferrer"
          className="bg-gold-gradient rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-black transition hover:brightness-110 sm:px-4 sm:text-[11px]"
        >
          Order
        </a>
      </div>
    </div>
  );
}

function MoreProductsButton({ groupName }) {
  return (
    <div className="mt-6 flex justify-end">
      <button
        type="button"
        onClick={() => {}}
        className="group/btn inline-flex items-center gap-2.5 rounded-full border border-gold/35 bg-[#241910]/90 px-4 py-2 text-xs font-medium tracking-wide text-white/90 shadow-md shadow-black/40 backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-[#332316] hover:text-white"
      >
        <span>More {groupName}</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 text-gold transition-colors duration-300 group-hover/btn:bg-gold group-hover/btn:text-black">
          <svg
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-y-0.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
    </div>
  );
}

export default function Products() {
  return (
    <section id="collection" className="relative px-4 pb-20 pt-10 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-12 sm:space-y-16">
        {groups.map((g, i) => (
          <div key={g.id} id={g.id} className="relative scroll-mt-24">
            <div className="pointer-events-none relative z-0 flex h-28 items-center justify-center sm:h-36">
              <span
                aria-hidden="true"
                className="big-word select-none whitespace-nowrap font-serif font-black font-soft uppercase leading-none tracking-[0.04em] text-[clamp(3.2rem,15vw,8.5rem)]"
              >
                {g.name}
              </span>
              <h3 className="sr-only">{g.name}</h3>
            </div>

            <div className="relative grid grid-cols-2 gap-x-3 gap-y-2 sm:gap-x-5 lg:grid-cols-5">
              {g.products.map((p) => (
                <ProductCard key={p.name} p={p} />
              ))}
              <FeaturedCategoryCard group={g} index={i} />
            </div>

            <MoreProductsButton groupName={g.name} />
          </div>
        ))}
      </div>
    </section>
  );
}