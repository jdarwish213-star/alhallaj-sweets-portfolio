import { useState } from "react";

const FALLBACK_IMAGE =
  "https://cdn.shopify.com/s/files/1/0603/2025/2142/files/Wholesale_Dessert_Platters_for_Catering__Baklava_Turkish_Delight_1600x.jpg?v=1755601545";

const OCCASION_TABS = [
  {
    id: "gatherings",
    badge: "Family & Eid",
    title: "Warm Gatherings & Celebrations",
    subtitle:
      "Crisp trays and sweet pastries prepared fresh for family visits, holidays, and shared tables.",
    packages: [
      {
        name: "Royal Majlis Tray",
        tag: "Most Requested",
        pieces: "Assorted Baklava",
        image:
          "https://cdn.shopify.com/s/files/1/0603/2025/2142/files/Wholesale_Dessert_Platters_for_Catering__Baklava_Turkish_Delight_1600x.jpg?v=1755601545",
        desc: "Golden layered baklava with crisp pastry and rich nut filling for family tables.",
        note: "Table-ready tray",
      },
      {
        name: "Evening Tea Box",
        tag: "Daily Favorite",
        pieces: "Tea & Oriental Sweets",
        image:
          "https://gourmetbaklava.in/cdn/shop/files/DSC05090.jpg?v=1712298747&width=1066",
        desc: "A delightful selection of traditional sweets, perfect for sharing over tea or coffee.",
        note: "Perfect with tea",
      },
      {
        name: "Grand Celebration Platter",
        tag: "Large Crowd",
        pieces: "Cake & Sweet Selection",
        image:
          "https://primary.jwwb.nl/public/i/o/v/temp-qzibepguiptggssjpmyy/pistachio-and-cardamom-baklava-bites-for-weddings-high.webp",
        desc: "An elegant celebration cake surrounded by delicious pistachio pastries for special family occasions.",
        note: "Custom tray sizes",
      },
    ],
  },
  {
    id: "gifts",
    badge: "Gifting & VIP",
    title: "Luxury Gift Boxes & Milestones",
    subtitle:
      "Neat, presentation-ready sweet boxes for weddings, engagements, host gifts, and special visits.",
    packages: [
      {
        name: "Golden Heritage Box",
        tag: "Signature Gift",
        pieces: "Premium Baklava Collection",
        image:
          "https://cdn.shopify.com/s/files/1/0603/2025/2142/files/Buy_Premium_Turkish_Baklava_Online__Luxury_Assorted_Gift_Boxes.jpg?v=1755605704",
        desc: "A luxurious assortment of golden and pistachio baklava, beautifully arranged for memorable gifting.",
        note: "Gift presentation",
      },
      {
        name: "Bridal & Engagement Edition",
        tag: "Special Event",
        pieces: "Elegant Celebration Cake",
        image:
          "https://static.evolution24.media/clients/client_87/editorial-creative-wedding-buffet-dessert-bar-food-trends-elegant-styling_14075e60ccbafab568f44e838e1f3511.webp",
        desc: "Beautifully decorated cakes and delicate sweets for engagements, weddings, and unforgettable celebrations.",
        note: "Advance order option",
      },
      {
        name: "Connoisseur Tasting Box",
        tag: "Pure Nuts",
        pieces: "Deluxe Oriental Sweets",
        image:
          "https://gourmetbaklava.in/cdn/shop/files/DSC05090.jpg?v=1712298747&width=1066",
        desc: "A refined selection of premium nut-filled pastries, carefully arranged in an elegant gift box.",
        note: "Pure nut filling",
      },
    ],
  },
  {
    id: "corporate",
    badge: "Meetings & Events",
    title: "Corporate Hospitality & Events",
    subtitle:
      "Clean portioning and dependable sweet trays for meetings, openings, and guest receptions.",
    packages: [
      {
        name: "Executive Hospitality Box",
        tag: "Meetings",
        pieces: "Individual Sweet Selection",
        image: "https://media.eventective.com/4492971_lg.jpg",
        desc: "Elegant individual pastries and miniature desserts, ideal for business meetings and client visits.",
        note: "Clean serving",
      },
      {
        name: "Opening & Reception Trays",
        tag: "Events",
        pieces: "Luxury Dessert Buffet",
        image: "https://cakmazcatering.com/images/gallery_dessert.webp",
        desc: "A generous dessert display with traditional sweets and pastries for openings and special events.",
        note: "Tailored quantities",
      },
      {
        name: "Client Appreciation Hamper",
        tag: "VIP Clients",
        pieces: "Premium Gift Collection",
        image:
          "https://cdn1.igp.com/f_auto%2Cq_auto%2Ct_pnopt10prodlp/products/p-royal-treat-baklava-gift-box-250-gm--440785-m.jpg",
        desc: "A beautifully presented collection of premium sweets, perfect for thanking partners and valued guests.",
        note: "Custom inquiry",
      },
    ],
  },
];

export default function SpecialOccasions() {
  const [activeTabId, setActiveTabId] = useState("gatherings");
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    OCCASION_TABS.find((tab) => tab.id === activeTabId) ?? OCCASION_TABS[0];

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    if (e.currentTarget.src !== FALLBACK_IMAGE) {
      e.currentTarget.src = FALLBACK_IMAGE;
    }
  };

  const openInquiry = (item) => {
    setSelectedPackage(item);
    setSubmitted(false);
  };

  const closeInquiry = () => {
    setSelectedPackage(null);
    setSubmitted(false);
  };

  return (
    <section
      id="occasions"
      aria-labelledby="special-occasions-heading"
      className="relative isolate overflow-x-clip px-3 py-12 sm:px-8 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
      />

      <div dir="ltr" className="relative mx-auto w-full max-w-6xl min-w-0">
        <div className="flex flex-col justify-between gap-4 border-b border-gold/20 pb-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-gradient sm:tracking-[0.3em]">
                Special Occasions
              </p>

              <span className="h-px w-8 bg-gold/35 sm:w-10" />
            </div>

            <h2
              id="special-occasions-heading"
              className="font-serif font-bold font-soft text-2xl leading-tight text-white sm:text-4xl"
            >
              Every Gathering,{" "}
              <span className="italic text-gold-gradient">Elevated</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-white/60 sm:text-sm">
            {currentTab.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Occasion categories"
          className="mt-6 flex flex-wrap gap-2 sm:gap-2.5"
        >
          {OCCASION_TABS.map((tab) => {
            const active = tab.id === activeTabId;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTabId(tab.id)}
                className={`rounded-full border px-3.5 py-2 text-xs font-bold transition-all duration-300 sm:px-5 sm:text-sm ${
                  active
                    ? "bg-gold-gradient border-transparent text-black shadow-lg shadow-black/30"
                    : "border-gold/30 bg-[#2b1e13]/75 text-white/75 hover:border-gold/70 hover:text-white"
                }`}
              >
                {tab.badge}
              </button>
            );
          })}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {currentTab.packages.map((item, index) => (
            <article
              key={item.name}
              className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[1.5rem] border border-gold/30 bg-gradient-to-b from-[#2b1e13] to-[#130d08] shadow-xl shadow-black/40 transition-colors duration-500 hover:border-gold/70"
            >
              <div className="min-w-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#130d08]">
                  <img
                    src={item.image}
                    alt={`${item.name} - ${item.pieces}`}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding="async"
                    onError={handleImageError}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-[#2b1e13]"
                  />

                  <span className="absolute left-3 top-3 z-10 max-w-[85%] truncate rounded-full border border-gold/75 bg-[#130d08]/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-gradient shadow-lg shadow-black/80 backdrop-blur-md">
                    {item.tag}
                  </span>
                </div>

                <div className="px-4 pt-3 sm:px-5">
                  <p className="truncate text-[11px] font-medium text-gold-light/80">
                    {item.pieces}
                  </p>

                  <h3 className="mt-0.5 font-serif font-bold font-soft text-base text-white sm:text-lg">
                    {item.name}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/65">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="mx-4 mb-4 mt-4 flex items-center justify-between gap-2 border-t border-gold/20 pt-3.5 sm:mx-5 sm:gap-3">
                <span className="min-w-0 truncate text-[11px] text-white/55">
                  {item.note}
                </span>

                <button
                  type="button"
                  onClick={() => openInquiry(item)}
                  className="bg-gold-gradient shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-black transition hover:brightness-110 sm:px-4"
                >
                  Inquire
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedPackage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
          onClick={closeInquiry}
        >
          <div
            dir="ltr"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[1.5rem] border border-gold/40 bg-gradient-to-b from-[#2b1e13] to-[#130d08] p-5 text-white shadow-2xl sm:p-6"
          >
            <button
              type="button"
              onClick={closeInquiry}
              aria-label="Close inquiry dialog"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 text-sm text-white/70 transition hover:border-gold hover:text-white"
            >
              ✕
            </button>

            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-gradient">
              {currentTab.badge}
            </span>

            <h3
              id="inquiry-modal-title"
              className="mt-1 pr-8 font-serif font-bold font-soft text-lg text-white sm:text-xl"
            >
              {selectedPackage.name}
            </h3>

            <p className="mt-1.5 text-xs leading-relaxed text-white/65">
              {selectedPackage.desc}
            </p>

            {submitted ? (
              <div className="mt-5 rounded-2xl border border-gold/35 bg-gold/10 p-4 text-center">
                <p className="font-serif font-bold text-sm text-gold-gradient">
                  Inquiry Received
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Thank you! Our team at Alhallaj Sweets will prepare the details for{" "}
                  <span className="text-white">{selectedPackage.name}</span>.
                </p>
                <button
                  type="button"
                  onClick={closeInquiry}
                  className="bg-gold-gradient mt-4 rounded-full px-5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-black"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-4 space-y-3"
              >
                <div>
                  <label className="mb-1 block text-[11px] text-white/70">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    className="w-full rounded-xl border border-gold/25 bg-[#130d08]/90 px-3.5 py-2 text-xs text-white placeholder-white/35 outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] text-white/70">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+963 ..."
                    className="w-full rounded-xl border border-gold/25 bg-[#130d08]/90 px-3.5 py-2 text-xs text-white placeholder-white/35 outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] text-white/70">
                    Guests / Tray Notes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Number of guests, event date, or custom preferences..."
                    className="w-full rounded-xl border border-gold/25 bg-[#130d08]/90 px-3.5 py-2 text-xs text-white placeholder-white/35 outline-none focus:border-gold"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-gold-gradient w-full rounded-full py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-black transition hover:brightness-110"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}