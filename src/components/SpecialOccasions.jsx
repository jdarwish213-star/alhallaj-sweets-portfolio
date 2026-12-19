import { useState } from "react";
import { useLanguage } from "../language/LanguageContext";

const FALLBACK_IMAGE =
  "https://cdn.shopify.com/s/files/1/0603/2025/2142/files/Wholesale_Dessert_Platters_for_Catering__Baklava_Turkish_Delight_1600x.jpg?v=1755601545";

const ORDERS_STORAGE_KEY = "alhallaj_confirmed_orders";
const DEFAULT_PACKAGE_PRICE = 18.0;

const OCCASIONS_AR = {
  eyebrow: "المناسبات الخاصة",
  titlePrefix: "كل لمة وضيافة،",
  titleAccent: "بلمسة أفخم",
  inquireBtn: "استفسر",
  orderBtn: "اطلب",
  addedBadge: "أُضيف إلى الطلبات",
  confirmedTitle: "تم تأكيد طلبك بنجاح!",
  confirmedHint: "تمت إضافة طلبك إلى قائمة طلباتك في الشريط العلوي.",
  packageColon: "الباقة:",
  tabs: {
    gatherings: {
      badge: "العائلة والأعياد",
      subtitle:
        "صواني مقرمشة وحلويات تُحضّر طازجة للزيارات العائلية والأعياد وموائد الضيافة.",
    },
    gifts: {
      badge: "الهدايا والمناسبات",
      subtitle:
        "علب حلويات أنيقة وجاهزة للتقديم للأعراس والخطوبة وهدايا الضيافة والزيارات المميزة.",
    },
    corporate: {
      badge: "الاجتماعات والفعاليات",
      subtitle:
        "تقديم مرتب وحصص مدروسة وصواني موثوقة للاجتماعات والافتتاحات واستقبال الضيوف.",
    },
  },
  packages: {
    "Royal Majlis Tray": {
      name: "صينية المجلس الملكية",
      tag: "الأكثر طلباً",
      pieces: "بقلاوة مشكلة",
      servesText: "تكفي حوالي 5–6 أشخاص",
      desc: "رقائق بقلاوة ذهبية مقرمشة بحشوة مكسرات غنية لموائد العائلة.",
      detailedInfo:
        "عجين ممدود يدوياً مخبوز بالسمن العربي الأصيل وحشوات مكسرات وفيرة مع قطر خفيف متوازن لتبقى كل قطعة مقرمشة وغنية على مائدة العائلة والأعياد.",
      note: "جاهزة للتقديم",
    },
    "Evening Tea Box": {
      name: "علبة شاي المساء",
      tag: "مفضلة يومية",
      pieces: "ضيافة وحلويات شرقية",
      servesText: "تكفي حوالي 5–6 أشخاص",
      desc: "تشكيلة مختارة من الحلويات التقليدية المناسبة لجلسات الشاي والقهوة.",
      detailedInfo:
        "مجموعة منتقاة من الحلويات الشرقية التقليدية للجلسات المسائية الهادئة، بتنوع في القوام والنكهات بجانب الشاي الساخن أو القهوة العربية.",
      note: "مثالية مع الشاي",
    },
    "Grand Celebration Platter": {
      name: "صينية الاحتفال الكبرى",
      tag: "للمجموعات الكبيرة",
      pieces: "كيك وتشكيلة حلويات",
      servesText: "تكفي حوالي 6–8 أشخاص",
      desc: "كيك احتفالي أنيق محاط بحلويات الفستق الفاخرة للمناسبات العائلية المميزة.",
      detailedInfo:
        "مُعدّة للحظات العائلية السعيدة مع كيك احتفالي مميز وحلويات فستق دقيقة ومرتبة بعناية لتكون جاهزة للتقديم فوراً.",
      note: "أحجام صواني مخصصة",
    },
    "Golden Heritage Box": {
      name: "علبة التراث الذهبية",
      tag: "هدية مميزة",
      pieces: "تشكيلة بقلاوة فاخرة",
      servesText: "تكفي حوالي 5–6 أشخاص",
      desc: "مجموعة فاخرة من البقلاوة الذهبية والفستق بتنسيق أنيق للهدايا المميزة.",
      detailedInfo:
        "علبة هدية راقية تجمع بين البقلاوة الذهبية والفستق بتوزيع مرتب يناسب الزيارات والمناسبات السعيدة واستقبال الضيوف.",
      note: "تقديم فاخر للهدايا",
    },
    "Bridal & Engagement Edition": {
      name: "إصدار الخطوبة والأعراس",
      tag: "مناسبة خاصة",
      pieces: "كيك احتفالي راقٍ",
      servesText: "تكفي حوالي 6–8 أشخاص",
      desc: "كيك مزيّن بعناية وقطع حلوى ناعمة للخطوبة والأعراس والاحتفالات التي لا تُنسى.",
      detailedInfo:
        "محضّرة للخطوبة والأعراس والزيارات الاحتفالية بطبقات كيك ناعمة وقطع حلوى متقنة تضيف لمسة راقية على طاولة الضيافة.",
      note: "إمكانية الحجز المسبق",
    },
    "Connoisseur Tasting Box": {
      name: "علبة الذواقة الفاخرة",
      tag: "مكسرات نقية",
      pieces: "حلويات شرقية فاخرة",
      servesText: "تكفي حوالي 5–6 أشخاص",
      desc: "تشكيلة راقية من الحلويات الغنية بالمكسرات في علبة هدية أنيقة.",
      detailedInfo:
        "علبة تذوق متوازنة مليئة بالحلويات الشرقية الغنية بالمكسرات لمن يقدّر المكونات الأصيلة والتقديم المرتب.",
      note: "حشوة مكسرات نقية",
    },
    "Executive Hospitality Box": {
      name: "علبة الضيافة التنفيذية",
      tag: "للاجتماعات",
      pieces: "تشكيلة حلويات فردية",
      servesText: "تكفي حوالي 5–6 أشخاص",
      desc: "معجنات وحلويات صغيرة مرتبة مثالية لاجتماعات العمل وزيارات العملاء.",
      detailedInfo:
        "مقسّمة بعناية لاجتماعات العمل والجلسات المكتبية واستقبال الضيوف ليكون التقديم سلساً ومنظماً للجميع.",
      note: "تقديم عملي ومرتب",
    },
    "Opening & Reception Trays": {
      name: "صواني الافتتاح والاستقبال",
      tag: "للفعاليات",
      pieces: "بوفيه حلويات فاخر",
      servesText: "تكفي حوالي 6–8 أشخاص",
      desc: "تشكيلة سخية من الحلويات الشرقية والمعجنات للافتتاحات والفعاليات الخاصة.",
      detailedInfo:
        "مجموعة غنية من الحلويات والمعجنات مرتبة لتمنح دفئاً وحفاوة في افتتاح المحال وحفلات الاستقبال واللقاءات الخاصة.",
      note: "كميات حسب الطلب",
    },
    "Client Appreciation Hamper": {
      name: "سلة تقدير العملاء",
      tag: "عملاء مميزون",
      pieces: "مجموعة هدايا فاخرة",
      servesText: "تكفي حوالي 5–6 أشخاص",
      desc: "مجموعة مختارة من الحلويات الفاخرة لشكر الشركاء والضيوف الكرام.",
      detailedInfo:
        "تشكيلة مدروسة من الحلويات اليدوية في علبة أنيقة لشكر الشركاء أو فريق العمل أو الزوار المميزين.",
      note: "استفسار مخصص",
    },
  },
};

const OCCASION_TABS = [
  {
    id: "gatherings",
    badgeEn: "Family & Eid",
    subtitleEn:
      "Crisp trays and sweet pastries prepared fresh for family visits, holidays, and shared tables.",
    packages: [
      {
        nameEn: "Royal Majlis Tray",
        tagEn: "Most Requested",
        piecesEn: "Assorted Baklava",
        servesTextEn: "Serves around 5–6 people",
        descEn:
          "Golden layered baklava with crisp pastry and rich nut filling for family tables.",
        detailedInfoEn:
          "Hand-layered golden pastry baked with pure Arabic ghee and generous nut fillings, balanced with light syrup so every piece stays crisp and rich on family and holiday tables.",
        noteEn: "Table-ready tray",
        unitPrice: 18.0,
        image:
          "https://cdn.shopify.com/s/files/1/0603/2025/2142/files/Wholesale_Dessert_Platters_for_Catering__Baklava_Turkish_Delight_1600x.jpg?v=1755601545",
      },
      {
        nameEn: "Evening Tea Box",
        tagEn: "Daily Favorite",
        piecesEn: "Tea & Oriental Sweets",
        servesTextEn: "Serves around 5–6 people",
        descEn:
          "A delightful selection of traditional sweets, perfect for sharing over tea or coffee.",
        detailedInfoEn:
          "A curated assortment of traditional oriental sweets crafted for relaxed evening gatherings, offering variety in texture and flavor alongside hot tea or Arabic coffee.",
        noteEn: "Perfect with tea",
        unitPrice: 14.0,
        image:
          "https://gourmetbaklava.in/cdn/shop/files/DSC05090.jpg?v=1712298747&width=1066",
      },
      {
        nameEn: "Grand Celebration Platter",
        tagEn: "Large Crowd",
        piecesEn: "Cake & Sweet Selection",
        servesTextEn: "Serves around 6–8 people",
        descEn:
          "An elegant celebration cake surrounded by delicious pistachio pastries for special family occasions.",
        detailedInfoEn:
          "Prepared for joyful family moments with a centerpiece celebration cake paired with delicate pistachio sweets, arranged neatly so it is ready to serve right away.",
        noteEn: "Custom tray sizes",
        unitPrice: 24.0,
        image:
          "https://primary.jwwb.nl/public/i/o/v/temp-qzibepguiptggssjpmyy/pistachio-and-cardamom-baklava-bites-for-weddings-high.webp",
      },
    ],
  },
  {
    id: "gifts",
    badgeEn: "Gifting & VIP",
    subtitleEn:
      "Neat, presentation-ready sweet boxes for weddings, engagements, host gifts, and special visits.",
    packages: [
      {
        nameEn: "Golden Heritage Box",
        tagEn: "Signature Gift",
        piecesEn: "Premium Baklava Collection",
        servesTextEn: "Serves around 5–6 people",
        descEn:
          "A luxurious assortment of golden and pistachio baklava, beautifully arranged for memorable gifting.",
        detailedInfoEn:
          "Designed as a refined gift box combining golden and pistachio baklava pieces in a clean, presentable layout suited for host visits, milestones, and special guests.",
        noteEn: "Gift presentation",
        unitPrice: 20.0,
        image:
          "https://cdn.shopify.com/s/files/1/0603/2025/2142/files/Buy_Premium_Turkish_Baklava_Online__Luxury_Assorted_Gift_Boxes.jpg?v=1755605704",
      },
      {
        nameEn: "Bridal & Engagement Edition",
        tagEn: "Special Event",
        piecesEn: "Elegant Celebration Cake",
        servesTextEn: "Serves around 6–8 people",
        descEn:
          "Beautifully decorated cakes and delicate sweets for engagements, weddings, and unforgettable celebrations.",
        detailedInfoEn:
          "Crafted for engagements, weddings, and celebratory visits with soft cake layers and refined sweet pieces that look elegant on any reception table.",
        noteEn: "Advance order option",
        unitPrice: 25.0,
        image:
          "https://static.evolution24.media/clients/client_87/editorial-creative-wedding-buffet-dessert-bar-food-trends-elegant-styling_14075e60ccbafab568f44e838e1f3511.webp",
      },
      {
        nameEn: "Connoisseur Tasting Box",
        tagEn: "Pure Nuts",
        piecesEn: "Deluxe Oriental Sweets",
        servesTextEn: "Serves around 5–6 people",
        descEn:
          "A refined selection of premium nut-filled pastries, carefully arranged in an elegant gift box.",
        detailedInfoEn:
          "A balanced tasting box filled with nut-rich oriental sweets made for guests who appreciate authentic ingredients and a clean, memorable presentation.",
        noteEn: "Pure nut filling",
        unitPrice: 16.0,
        image:
          "https://gourmetbaklava.in/cdn/shop/files/DSC05090.jpg?v=1712298747&width=1066",
      },
    ],
  },
  {
    id: "corporate",
    badgeEn: "Meetings & Events",
    subtitleEn:
      "Clean portioning and dependable sweet trays for meetings, openings, and guest receptions.",
    packages: [
      {
        nameEn: "Executive Hospitality Box",
        tagEn: "Meetings",
        piecesEn: "Individual Sweet Selection",
        servesTextEn: "Serves around 5–6 people",
        descEn:
          "Elegant individual pastries and miniature desserts, ideal for business meetings and client visits.",
        detailedInfoEn:
          "Portioned neatly for business meetings, office sessions, and guest welcomes so serving is effortless, tidy, and welcoming for everyone attending.",
        noteEn: "Clean serving",
        unitPrice: 18.0,
        image: "https://media.eventective.com/4492971_lg.jpg",
      },
      {
        nameEn: "Opening & Reception Trays",
        tagEn: "Events",
        piecesEn: "Luxury Dessert Buffet",
        servesTextEn: "Serves around 6–8 people",
        descEn:
          "A generous dessert display with traditional sweets and pastries for openings and special events.",
        detailedInfoEn:
          "A rich selection of sweets and pastries arranged to bring warmth and hospitality to shop openings, receptions, and special gatherings.",
        noteEn: "Tailored quantities",
        unitPrice: 28.0,
        image: "https://cakmazcatering.com/images/gallery_dessert.webp",
      },
      {
        nameEn: "Client Appreciation Hamper",
        tagEn: "VIP Clients",
        piecesEn: "Premium Gift Collection",
        servesTextEn: "Serves around 5–6 people",
        descEn:
          "A beautifully presented collection of premium sweets, perfect for thanking partners and valued guests.",
        detailedInfoEn:
          "A thoughtful assortment of handcrafted sweets presented in a clean box for thanking partners, team members, or valued visitors.",
        noteEn: "Custom inquiry",
        unitPrice: 22.0,
        image:
          "https://cdn1.igp.com/f_auto%2Cq_auto%2Ct_pnopt10prodlp/products/p-royal-treat-baklava-gift-box-250-gm--440785-m.jpg",
      },
    ],
  },
];

function formatMoney(amount) {
  return `$${Number(amount || DEFAULT_PACKAGE_PRICE).toFixed(2)}`;
}

function saveOrderToBag(order) {
  try {
    const existing = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || "[]");
    const updated = [order, ...existing];
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("alhallaj:orders-updated", { detail: updated }));
  } catch {
    // ignore storage errors
  }
}

export default function SpecialOccasions() {
  const { lang, t, tr } = useLanguage();
  const [activeTabId, setActiveTabId] = useState("gatherings");
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [step, setStep] = useState("inquiry"); // "inquiry" | "order" | "confirmed"
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("Home Delivery (Sweida)");
  const [notes, setNotes] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const currentTabRaw =
    OCCASION_TABS.find((tab) => tab.id === activeTabId) ?? OCCASION_TABS[0];

  const getTabMeta = (tab) => {
    const ctxTab = tr?.occasions?.tabs?.[tab.id];
    const arTab = OCCASIONS_AR.tabs[tab.id];
    return {
      badge: t(ctxTab?.badge?.en || tab.badgeEn, arTab?.badge || ctxTab?.badge?.ar || tab.badgeEn),
      subtitle: t(
        ctxTab?.subtitle?.en || tab.subtitleEn,
        arTab?.subtitle || ctxTab?.subtitle?.ar || tab.subtitleEn
      ),
    };
  };

  const localizePkg = (rawPkg) => {
    const ctxPkg = tr?.occasions?.packages?.[rawPkg.nameEn];
    const arPkg = OCCASIONS_AR.packages[rawPkg.nameEn];

    return {
      ...rawPkg,
      name: t(ctxPkg?.name || rawPkg.nameEn, arPkg?.name || ctxPkg?.name || rawPkg.nameEn),
      tag: t(ctxPkg?.tag || rawPkg.tagEn, arPkg?.tag || ctxPkg?.tag || rawPkg.tagEn),
      pieces: t(
        ctxPkg?.pieces || rawPkg.piecesEn,
        arPkg?.pieces || ctxPkg?.pieces || rawPkg.piecesEn
      ),
      servesText: t(
        ctxPkg?.servesText || rawPkg.servesTextEn,
        arPkg?.servesText || ctxPkg?.servesText || rawPkg.servesTextEn
      ),
      desc: t(ctxPkg?.desc || rawPkg.descEn, arPkg?.desc || ctxPkg?.desc || rawPkg.descEn),
      detailedInfo: t(
        ctxPkg?.detailedInfo || rawPkg.detailedInfoEn,
        arPkg?.detailedInfo || ctxPkg?.detailedInfo || rawPkg.detailedInfoEn
      ),
      note: t(ctxPkg?.note || rawPkg.noteEn, arPkg?.note || ctxPkg?.note || rawPkg.noteEn),
    };
  };

  const activeTabMeta = getTabMeta(currentTabRaw);
  const currentPackages = currentTabRaw.packages.map(localizePkg);

  const deliveryOptionsList = [
    {
      value: "Home Delivery (Sweida)",
      label: t(
        tr?.products?.deliveryOptions?.home?.en || "Home Delivery (Sweida)",
        "توصيل منزلي (السويداء)"
      ),
    },
    {
      value: "Store Pickup",
      label: t(
        tr?.products?.deliveryOptions?.pickup?.en || "Store Pickup",
        "استلام من الفرع"
      ),
    },
    {
      value: "Scheduled Event Delivery",
      label: t(
        tr?.products?.deliveryOptions?.event?.en || "Scheduled Event Delivery",
        "توصيل مجدول للمناسبات"
      ),
    },
  ];

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    if (e.currentTarget.src !== FALLBACK_IMAGE) {
      e.currentTarget.src = FALLBACK_IMAGE;
    }
  };

  const openInquiry = (item) => {
    setSelectedPackage({
      ...item,
      sectionBadge: activeTabMeta.badge,
    });
    setStep("inquiry");
    setQuantity(1);
    setConfirmedOrder(null);
  };

  const closeInquiry = () => {
    setSelectedPackage(null);
    setStep("inquiry");
    setConfirmedOrder(null);
  };

  const unitNumeric = selectedPackage?.unitPrice ?? DEFAULT_PACKAGE_PRICE;
  const totalNumeric = unitNumeric * quantity;

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    if (!selectedPackage) return;

    const selectedDeliveryLabel =
      deliveryOptionsList.find((opt) => opt.value === deliveryMethod)?.label ||
      deliveryMethod;

    const orderRecord = {
      id: `ORD-${Date.now().toString().slice(-5)}`,
      name: selectedPackage.name,
      desc: `${selectedPackage.sectionBadge} · ${selectedPackage.servesText}`,
      unitPrice: formatMoney(unitNumeric),
      quantity,
      totalPrice: formatMoney(totalNumeric),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      address: address.trim(),
      deliveryMethod: selectedDeliveryLabel,
      notes: notes.trim(),
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    saveOrderToBag(orderRecord);
    setConfirmedOrder(orderRecord);
    setStep("confirmed");
  };

  return (
    <section
      id="occasions"
      aria-labelledby="special-occasions-heading"
      className="relative isolate overflow-x-clip bg-white px-3 py-12 text-[#5c4614] sm:px-8 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-gold-light/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl min-w-0">
        <div className="flex flex-col justify-between gap-4 border-b border-gold/25 pb-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b7826] sm:tracking-[0.3em]">
                {t(
                  tr?.occasions?.eyebrow?.en || "Special Occasions",
                  OCCASIONS_AR.eyebrow
                )}
              </p>

              <span className="h-px w-8 bg-gold/40 sm:w-10" />
            </div>

            <h2
              id="special-occasions-heading"
              className="font-serif font-bold font-soft text-2xl leading-tight text-[#5c4614] sm:text-4xl"
            >
              {t(
                tr?.occasions?.titlePrefix?.en || "Every Gathering,",
                OCCASIONS_AR.titlePrefix
              )}{" "}
              <span className="italic text-gold-gradient">
                {t(
                  tr?.occasions?.titleAccent?.en || "Elevated",
                  OCCASIONS_AR.titleAccent
                )}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#7a5c17]/85 sm:text-sm">
            {activeTabMeta.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Occasion categories"
          className="mt-6 flex flex-wrap gap-2 sm:gap-2.5"
        >
          {OCCASION_TABS.map((tab) => {
            const active = tab.id === activeTabId;
            const meta = getTabMeta(tab);

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTabId(tab.id)}
                className={`rounded-full border px-3.5 py-2 text-xs font-bold transition-all duration-300 sm:px-5 sm:text-sm ${
                  active
                    ? "bg-gold-gradient border-transparent text-white shadow-md shadow-gold/20"
                    : "border-gold/35 bg-white text-[#7a5c17] hover:border-gold hover:bg-[#fcf8ec] hover:text-[#5c4614]"
                }`}
              >
                {meta.badge}
              </button>
            );
          })}
        </div>

        <div
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          {currentPackages.map((item, index) => (
            <article
              key={item.nameEn}
              className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[1.5rem] border border-gold/40 bg-gradient-to-b from-white via-[#fdfbf5] to-[#f6edd6] shadow-xl shadow-gold/10 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-gold/20"
            >
              <div className="min-w-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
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
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-[#fdfbf5]"
                  />

                  <span className="start-3 top-3 absolute z-10 max-w-[85%] truncate rounded-full border border-gold/60 bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8a6a1f] shadow-sm backdrop-blur-md">
                    {item.tag}
                  </span>
                </div>

                <div className="px-4 pt-3 sm:px-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[11px] font-medium text-[#8a6a1f]">
                      {item.pieces}
                    </p>
                    <span className="font-serif text-xs font-bold text-gold-gradient">
                      {formatMoney(item.unitPrice)}
                    </span>
                  </div>

                  <h3 className="mt-0.5 font-serif font-bold font-soft text-base text-[#5c4614] sm:text-lg">
                    {item.name}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#7a5c17]/85">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="mx-4 mb-4 mt-4 flex items-center justify-between gap-2 border-t border-gold/25 pt-3.5 sm:mx-5 sm:gap-3">
                <span className="min-w-0 truncate text-[11px] text-[#8a6a1f]/80">
                  {item.note}
                </span>

                <button
                  type="button"
                  onClick={() => openInquiry(item)}
                  className="bg-gold-gradient shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm shadow-gold/20 transition hover:brightness-105 sm:px-4"
                >
                  {t(
                    tr?.occasions?.inquireBtn?.en || "Inquire",
                    OCCASIONS_AR.inquireBtn
                  )}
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
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/45 px-3 pb-3 pt-16 backdrop-blur-sm sm:p-4"
          onClick={closeInquiry}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[82dvh] w-full max-w-md overflow-y-auto rounded-[1.35rem] border border-gold/50 bg-gradient-to-b from-white via-[#fdfbf5] to-[#f6edd6] p-3.5 text-[#5c4614] shadow-2xl sm:max-h-[90dvh] sm:max-w-lg sm:rounded-[1.75rem] sm:p-6"
          >
            <button
              type="button"
              onClick={closeInquiry}
              aria-label="Close dialog"
              className="end-3 top-3 sm:end-4 sm:top-4 absolute flex h-7 w-7 items-center justify-center rounded-full border border-gold/40 bg-white text-xs font-bold text-[#8a6a1f] transition hover:border-gold hover:bg-gold hover:text-white sm:h-8 sm:w-8 sm:text-sm"
            >
              ✕
            </button>

            {step === "inquiry" && (
              <div className="space-y-3 sm:space-y-4">
                <div className="pe-8">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7826]">
                    {selectedPackage.sectionBadge}
                  </span>
                  <h3
                    id="inquiry-modal-title"
                    className="mt-0.5 font-serif text-base font-bold text-[#5c4614] sm:text-xl"
                  >
                    {selectedPackage.servesText}
                  </h3>
                </div>

                <div className="flex flex-col gap-2.5 rounded-xl border border-gold/30 bg-white/95 p-3 sm:flex-row sm:items-start sm:gap-4 sm:rounded-2xl sm:p-4">
                  <img
                    src={selectedPackage.image || FALLBACK_IMAGE}
                    alt={selectedPackage.name}
                    onError={handleImageError}
                    className="h-24 w-full shrink-0 rounded-lg border border-gold/35 object-cover sm:h-32 sm:w-36 sm:rounded-xl"
                  />

                  <div className="min-w-0 space-y-1.5 sm:space-y-2">
                    <p className="text-[11px] font-semibold text-[#8a6a1f] sm:text-xs">
                      {selectedPackage.servesText}
                    </p>
                    <p className="text-[11px] leading-snug text-[#6b5117] sm:text-xs sm:leading-relaxed">
                      {selectedPackage.detailedInfo || selectedPackage.desc}
                    </p>
                    <p className="font-serif text-xs font-bold text-gold-gradient sm:text-sm">
                      {formatMoney(unitNumeric)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep("order")}
                  className="bg-gold-gradient w-full rounded-full py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-md shadow-gold/20 transition hover:brightness-105 sm:py-2.5 sm:text-xs"
                >
                  {t(
                    tr?.occasions?.orderBtn?.en || "Order",
                    OCCASIONS_AR.orderBtn
                  )}
                </button>
              </div>
            )}

            {step === "order" && (
              <form onSubmit={handleConfirmOrder} className="space-y-2.5 sm:space-y-3.5">
                <div className="pe-8">
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#9b7826] sm:text-[10px]">
                    {selectedPackage.sectionBadge} · {selectedPackage.servesText}
                  </span>
                  <h3
                    id="inquiry-modal-title"
                    className="mt-0.5 font-serif text-base font-bold text-[#5c4614] sm:text-2xl"
                  >
                    {selectedPackage.name}
                  </h3>
                </div>

                <div className="grid grid-cols-3 items-center gap-2 rounded-xl border border-gold/30 bg-white/95 p-2.5 sm:gap-3 sm:rounded-2xl sm:p-3.5">
                  <div>
                    <p className="text-[10px] text-[#8a6a1f] sm:text-[11px]">
                      {t(
                        tr?.products?.unitPriceLabel?.en || "Unit Price",
                        "سعر الوحدة"
                      )}
                    </p>
                    <p className="font-serif text-xs font-bold text-[#5c4614] sm:text-base">
                      {formatMoney(unitNumeric)}
                    </p>
                  </div>

                  <div className="text-center">
                    <label className="mb-0.5 block text-[10px] text-[#8a6a1f] sm:text-[11px]">
                      {t(
                        tr?.products?.quantityLabel?.en || "Quantity",
                        "الكمية"
                      )}
                    </label>
                    <div className="inline-flex items-center rounded-full border border-gold/40 bg-[#fcf8ec]">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="flex h-6 w-6 items-center justify-center text-xs font-bold text-[#7a5c17] hover:text-gold sm:h-7 sm:w-7"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))
                        }
                        className="w-8 bg-transparent text-center text-[11px] font-bold text-[#5c4614] outline-none sm:w-10 sm:text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                        aria-label="Increase quantity"
                        className="flex h-6 w-6 items-center justify-center text-xs font-bold text-[#7a5c17] hover:text-gold sm:h-7 sm:w-7"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-end">
                    <p className="text-[10px] text-[#8a6a1f] sm:text-[11px]">
                      {t(
                        tr?.products?.totalPriceLabel?.en || "Total Price",
                        "السعر الإجمالي"
                      )}
                    </p>
                    <p className="font-serif text-sm font-bold text-gold-gradient sm:text-lg">
                      {formatMoney(totalNumeric)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                  <div>
                    <label className="mb-0.5 block text-[11px] font-medium text-[#6b5117] sm:text-xs">
                      {t(tr?.products?.fullName?.en || "Full Name", "الاسم الكامل")}
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t(
                        tr?.products?.fullNamePlaceholder?.en || "Enter your name",
                        "أدخل اسمك الكامل"
                      )}
                      className="w-full rounded-lg border border-gold/35 bg-white px-3 py-1.5 text-[11px] text-[#5c4614] placeholder-[#9b7826]/40 outline-none focus:border-gold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs"
                    />
                  </div>

                  <div>
                    <label className="mb-0.5 block text-[11px] font-medium text-[#6b5117] sm:text-xs">
                      {t(
                        tr?.products?.phoneNumber?.en || "Phone Number",
                        "رقم الهاتف"
                      )}
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={t(
                        tr?.products?.phonePlaceholder?.en || "+963 930 ...",
                        "+963 930 ..."
                      )}
                      className="w-full rounded-lg border border-gold/35 bg-white px-3 py-1.5 text-[11px] text-[#5c4614] placeholder-[#9b7826]/40 outline-none focus:border-gold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-0.5 block text-[11px] font-medium text-[#6b5117] sm:text-xs">
                    {t(
                      tr?.products?.locationAddress?.en || "Location & Address",
                      "الموقع والعنوان"
                    )}
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t(
                      tr?.products?.addressPlaceholder?.en ||
                        "Neighborhood, street, or landmark in Sweida...",
                      "الحي أو الشارع أو معلم قريب في السويداء..."
                    )}
                    className="w-full rounded-lg border border-gold/35 bg-white px-3 py-1.5 text-[11px] text-[#5c4614] placeholder-[#9b7826]/40 outline-none focus:border-gold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs"
                  />
                </div>

                <div>
                  <label className="mb-0.5 block text-[11px] font-medium text-[#6b5117] sm:text-xs">
                    {t(
                      tr?.products?.deliveryMethod?.en || "Delivery Method",
                      "طريقة التوصيل"
                    )}
                  </label>
                  <select
                    value={deliveryMethod}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                    className="w-full rounded-lg border border-gold/35 bg-white px-3 py-1.5 text-[11px] text-[#5c4614] outline-none focus:border-gold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs"
                  >
                    {deliveryOptionsList.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-0.5 block text-[11px] font-medium text-[#6b5117] sm:text-xs">
                    {t(
                      tr?.products?.additionalNotes?.en || "Additional Notes",
                      "ملاحظات إضافية"
                    )}
                  </label>
                  <textarea
                    rows={1}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t(
                      tr?.products?.notesPlaceholder?.en ||
                        "Any preferences on packaging, syrup, or timing...",
                      "أي ملاحظات حول التغليف أو القطر أو وقت التسليم..."
                    )}
                    className="w-full rounded-lg border border-gold/35 bg-white px-3 py-1.5 text-[11px] text-[#5c4614] placeholder-[#9b7826]/40 outline-none focus:border-gold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-gold-gradient w-full rounded-full py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-md shadow-gold/20 transition hover:brightness-105 sm:py-2.5 sm:text-xs"
                >
                  {t(
                    tr?.products?.confirmOrderBtn?.en || "Confirm Order",
                    "تأكيد الطلب"
                  )}{" "}
                  · {formatMoney(totalNumeric)}
                </button>
              </form>
            )}

            {step === "confirmed" && confirmedOrder && (
              <div className="py-2 text-center sm:py-3">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-xl text-[#8a6a1f] sm:h-14 sm:w-14 sm:text-2xl">
                  ✓
                </div>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7826] sm:mt-3 sm:text-[11px]">
                  {t(
                    tr?.occasions?.addedBadge?.en || "Added to Bag",
                    OCCASIONS_AR.addedBadge
                  )}{" "}
                  · {confirmedOrder.id}
                </p>
                <h3
                  id="inquiry-modal-title"
                  className="mt-1 font-serif text-lg font-bold text-[#5c4614] sm:text-2xl"
                >
                  {t(
                    tr?.occasions?.confirmedTitle?.en || "Your Order Is Confirmed!",
                    OCCASIONS_AR.confirmedTitle
                  )}
                </h3>
                <p className="mt-1 text-[11px] text-[#7a5c17] sm:text-sm">
                  {t(
                    tr?.occasions?.confirmedHint?.en ||
                      "Your order has been added to your orders bag in the navbar.",
                    OCCASIONS_AR.confirmedHint
                  )}
                </p>

                <div className="mt-3 space-y-1 rounded-xl border border-gold/30 bg-white/95 p-3 text-start text-[11px] text-[#5c4614] sm:mt-4 sm:space-y-1.5 sm:rounded-2xl sm:p-4 sm:text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#8a6a1f]">
                      {t(
                        tr?.occasions?.packageColon?.en || "Package:",
                        OCCASIONS_AR.packageColon
                      )}
                    </span>
                    <span className="font-semibold">{confirmedOrder.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8a6a1f]">
                      {t(
                        tr?.products?.quantityColon?.en || "Quantity:",
                        "الكمية:"
                      )}
                    </span>
                    <span className="font-semibold">{confirmedOrder.quantity}</span>
                  </div>
                  <div className="flex justify-between border-t border-gold/20 pt-1 text-xs font-bold sm:pt-1.5 sm:text-sm">
                    <span>
                      {t(
                        tr?.products?.totalColon?.en || "Total:",
                        "الإجمالي:"
                      )}
                    </span>
                    <span className="text-gold-gradient">{confirmedOrder.totalPrice}</span>
                  </div>
                  <div className="flex justify-between pt-0.5 sm:pt-1">
                    <span className="text-[#8a6a1f]">
                      {t(
                        tr?.products?.deliveryColon?.en || "Delivery:",
                        "التوصيل:"
                      )}
                    </span>
                    <span className="font-medium">{confirmedOrder.deliveryMethod}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="shrink-0 text-[#8a6a1f]">
                      {t(
                        tr?.products?.addressColon?.en || "Address:",
                        "العنوان:"
                      )}
                    </span>
                    <span className="truncate font-medium">{confirmedOrder.address}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeInquiry}
                  className="bg-gold-gradient mt-4 rounded-full px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-sm transition hover:brightness-105 sm:mt-5 sm:px-6 sm:py-2 sm:text-xs"
                >
                  {t(tr?.products?.done?.en || "Done", "تم")}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}