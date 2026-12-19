import { useState } from "react";
import { groups, DEFAULT_PRICE } from "../data/products";
import { useLanguage } from "../language/LanguageContext";

const PHONE = "963930308800";
const ORDERS_STORAGE_KEY = "alhallaj_confirmed_orders";

const AR_GROUP_TITLES = {
  baklava: "البقلاوة",
  maamoul: "المعمول",
  chocolate: "الشوكولاتة",
  sweets: "الحلويات الشرقية",
  donuts: "الدونات",
  eclair: "الإكلير",
  eclairs: "الإكلير",
  cake: "الجاتو",
  cakes: "الجاتو",
  gateau: "الجاتو",
};

const AR_GROUP_DESCS = {
  baklava: "رقائق عجين ذهبية مقرمشة محشوة بأفخر المكسرات.",
  maamoul: "معمول سميد هش بحشوات الفستق والجوز والتمر.",
  chocolate: "شوكولاتة فاخرة للهدايا والمناسبات السعيدة.",
  sweets: "حلويات شرقية تقليدية تُحضّر طازجة يومياً.",
  donuts: "دونات طرية بنكهات وتغطيات متنوعة.",
  eclair: "إكلير هش محشو بكريمة غنية وتغطيات شهية.",
  eclairs: "إكلير هش محشو بكريمة غنية وتغطيات شهية.",
  cake: "جاتو فاخر بطبقات طرية ونكهات متنوعة.",
  cakes: "جاتو فاخر بطبقات طرية ونكهات متنوعة.",
  gateau: "جاتو فاخر بطبقات طرية ونكهات متنوعة.",
};

const AR_PRODUCT_MAP = {
  "strawberry donut": {
    name: "دونات فراولة",
    desc: "علبة 6 قطع بطبقة فراولة شهية.",
  },
  "milk donut": {
    name: "دونات حليب",
    desc: "علبة 6 قطع بنكهة الحليب الناعمة.",
  },
  "pistachio donut": {
    name: "دونات فستق",
    desc: "مزيّنة بكريمة الفستق ولمسة فستق مطحون.",
  },
  "pistachio cream donut": {
    name: "دونات كريمة الفستق",
    desc: "محشوة بكريمة الفستق الناعمة.",
  },
  "caramel donut": {
    name: "دونات كراميل",
    desc: "علبة 6 قطع بنكهة الكراميل الغنية.",
  },
  "chocolate donut": {
    name: "دونات شوكولاتة",
    desc: "علبة 12 قطعة مغطاة بكريمة الشوكولاتة.",
  },
  "chocolate drizzle donut": {
    name: "دونات رذاذ الشوكولاتة",
    desc: "لمسة شوكولاتة غنية على عجين طري.",
  },
  "classic glazed donut": {
    name: "دونات كلاسيك مزجّجة",
    desc: "دونات هشة وطرية بطبقة تزيين خفيفة.",
  },
  "box of 6 donuts": {
    name: "علبة 6 دونات",
    desc: "تشكيلة دونات طازجة للمشاركة.",
  },
  "royal baklava tray": {
    name: "صينية بقلاوة ملكية",
    desc: "1.5 كغ تشكيلة من البقلاوة الفاخرة.",
  },
  "nawashif box": {
    name: "علبة نواشف",
    desc: "1 كغ من تشكيلة النواشف والمكسرات.",
  },
  nabulsieh: {
    name: "نابلسية",
    desc: "1 كغ من النابلسية الطازجة.",
  },
  "halawet el jibin": {
    name: "حلاوة الجبن",
    desc: "1 كغ من حلاوة الجبن بالقشطة والمكسرات.",
  },
  "sweet arabic mix": {
    name: "تشكيلة حلويات عربية",
    desc: "500 غرام من الحلويات العربية المتنوعة.",
  },
  "pistachio baklava": {
    name: "بقلاوة بالفستق",
    desc: "رقائق ذهبية مقرمشة مع الفستق الأخضر.",
  },
  "walnut baklava": {
    name: "بقلاوة بالجوز",
    desc: "جوز محمّص ملفوف برقائق عجين رقيقة.",
  },
  "cashew baklava": {
    name: "بقلاوة بالكاجو",
    desc: "حشوة كاجو محمصة مع لمسة قطر متوازنة.",
  },
  "cashew fingers": {
    name: "أصابع كاجو",
    desc: "لفائف كاجو مقرمشة بتغطية خفيفة.",
  },
  "assorted baklava box": {
    name: "علبة بقلاوة مشكلة",
    desc: "تشكيلة متوازنة من قطع البقلاوة الكلاسيكية.",
  },
  "chocolate eclair": {
    name: "إكلير شوكولاتة",
    desc: "عجين إكلير خفيف محشو بالكريمة ومغطى بالشوكولاتة.",
  },
  "pistachio eclair": {
    name: "إكلير فستق",
    desc: "إكلير محشو بكريمة الفستق مع لمسة فستق.",
  },
  "caramel eclair": {
    name: "إكلير كراميل",
    desc: "إكلير ناعم بلمسة كراميل غنية.",
  },
  "vanilla eclair": {
    name: "إكلير فانيليا",
    desc: "إكلير طري محشو بكريمة الفانيليا.",
  },
  "chocolate cake": {
    name: "جاتو شوكولاتة",
    desc: "طبقات جاتو غنية بالشوكولاتة الفاخرة.",
  },
  "pistachio cake": {
    name: "جاتو فستق",
    desc: "جاتو بطبقات ناعمة ونكهة الفستق المميزة.",
  },
  "red velvet cake": {
    name: "جاتو ريد فيلفيت",
    desc: "جاتو مخملي بطبقات كريمة ناعمة.",
  },
  "fruit cake": {
    name: "جاتو فواكه",
    desc: "جاتو طري مزيّن بالفواكه الشهية.",
  },
};

const AR_WORD_REPLACEMENTS = [
  ["box of", "علبة"],
  ["assorted", "مشكلة"],
  ["royal", "ملكي"],
  ["luxury", "فاخر"],
  ["classic", "كلاسيك"],
  ["glazed", "مزجّجة"],
  ["drizzle", "رذاذ"],
  ["cream", "كريمة"],
  ["pistachio", "فستق"],
  ["chocolate", "شوكولاتة"],
  ["strawberry", "فراولة"],
  ["caramel", "كراميل"],
  ["vanilla", "فانيليا"],
  ["hazelnut", "بندق"],
  ["walnut", "جوز"],
  ["cashew", "كاجو"],
  ["baklava", "بقلاوة"],
  ["eclair", "إكلير"],
  ["eclairs", "إكلير"],
  ["cake", "جاتو"],
  ["cakes", "جاتو"],
  ["gateau", "جاتو"],
  ["donut", "دونات"],
  ["donuts", "دونات"],
  ["truffles", "ترافل"],
  ["truffle", "ترافل"],
  ["praline", "برالين"],
  ["ganache", "غاناش"],
  ["ma'amoul", "معمول"],
  ["maamoul", "معمول"],
  ["kunafa", "كنافة"],
  ["qatayef", "قطايف"],
  ["barazek", "برازق"],
  ["sweet", "حلوى"],
  ["sweets", "حلويات"],
  ["tray", "صينية"],
  ["box", "علبة"],
  ["mix", "تشكيلة"],
];

function norm(str) {
  return String(str || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function autoTranslateFallback(text) {
  let result = String(text || "").trim();
  if (!result) return "";

  const weightMatch = result.match(/^(\d+(?:\.\d+)?\s*(?:kg|g|ml|pcs|pieces))\s*(.*)$/i);
  let prefixWeight = "";
  let rest = result;
  if (weightMatch) {
    prefixWeight = weightMatch[1]
      .replace(/\bkg\b/i, "كغ")
      .replace(/\bg\b/i, "غ")
      .replace(/\bpieces?\b/i, "قطع");
    rest = weightMatch[2].trim();
  }

  let translated = rest;
  for (const [enWord, arWord] of AR_WORD_REPLACEMENTS) {
    const regex = new RegExp(`\\b${enWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi");
    translated = translated.replace(regex, arWord);
  }

  if (prefixWeight && translated) {
    return `${translated} (${prefixWeight})`;
  }
  return prefixWeight || translated;
}

function parsePriceValue(priceStr) {
  if (!priceStr) return 1.5;
  const numeric = parseFloat(String(priceStr).replace(/[^0-9.]/g, ""));
  return Number.isFinite(numeric) ? numeric : 1.5;
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function saveConfirmedOrder(order) {
  try {
    const existing = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || "[]");
    const updated = [order, ...existing];
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("alhallaj:orders-updated", { detail: updated }));
  } catch {
    // ignore storage errors
  }
}

function getBigTitle(group, lang, tr) {
  const idKey = norm(group.id);
  const nameKey = norm(group.name);
  const trGroup =
    tr?.categories?.groups?.[group.id] ||
    tr?.categories?.groups?.[idKey] ||
    tr?.categories?.groups?.[nameKey];

  if (lang === "ar") {
    if (idKey.includes("donut") || nameKey.includes("donut")) return "الدونات";
    if (idKey.includes("baklava") || nameKey.includes("baklava")) return "البقلاوة";
    if (idKey.includes("eclair") || nameKey.includes("eclair")) return "الإكلير";
    if (idKey.includes("cake") || nameKey.includes("cake") || idKey.includes("gateau")) {
      return "الجاتو";
    }
    return (
      AR_GROUP_TITLES[idKey] ||
      AR_GROUP_TITLES[nameKey] ||
      trGroup?.name ||
      group.nameAr ||
      autoTranslateFallback(group.name)
    );
  }

  return group.name;
}

function resolveGroupText(group, lang, tr) {
  const key = norm(group.id);
  const nameKey = norm(group.name);
  const trGroup =
    tr?.categories?.groups?.[group.id] ||
    tr?.categories?.groups?.[key] ||
    tr?.categories?.groups?.[nameKey];

  const groupName = getBigTitle(group, lang, tr);

  const arTag =
    trGroup?.tag ||
    AR_GROUP_DESCS[key] ||
    AR_GROUP_DESCS[nameKey] ||
    group.tagAr ||
    group.tag ||
    "";
  const groupTag = lang === "ar" ? arTag : group.tag || "";

  const specialSuffix =
    lang === "ar"
      ? tr?.products?.specialSuffix?.ar || "مميز"
      : tr?.products?.specialSuffix?.en || "Special";

  const title =
    lang === "ar"
      ? group.featuredTitleAr || `${groupName} ${specialSuffix}`
      : group.featuredTitle || `${groupName} ${specialSuffix}`;

  const desc =
    lang === "ar"
      ? group.featuredDescAr || AR_GROUP_DESCS[key] || AR_GROUP_DESCS[nameKey] || groupTag
      : group.featuredDesc || groupTag;

  const morePrefix =
    lang === "ar"
      ? tr?.products?.morePrefix?.ar || "المزيد من"
      : tr?.products?.morePrefix?.en || "More";

  return { groupName, groupTag, title, desc, morePrefix };
}

function resolveProductText(p, lang, tr) {
  const rawName = p.name || "";
  const rawDesc = p.desc || "";
  const key = norm(rawName);

  const itemsMap = tr?.products?.items || {};
  const trItem =
    itemsMap[rawName] ||
    Object.entries(itemsMap).find(([k]) => norm(k) === key)?.[1];

  const arEntry = AR_PRODUCT_MAP[key];

  if (lang === "ar") {
    const itemName =
      trItem?.name || arEntry?.name || p.nameAr || autoTranslateFallback(rawName);
    const itemDesc =
      trItem?.desc || arEntry?.desc || p.descAr || autoTranslateFallback(rawDesc);
    return { itemName, itemDesc };
  }

  return { itemName: rawName, itemDesc: rawDesc };
}

function ProductCard({ p, onSelectOrder, t, tr, lang }) {
  const price = p.price ?? DEFAULT_PRICE;
  const { itemName, itemDesc } = resolveProductText(p, lang, tr);

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="group relative z-40 mt-12 rounded-[1.5rem] border border-gold/40 bg-gradient-to-b from-white via-[#fdfbf5] to-[#f6edd6] px-3 pb-4 pt-20 text-center shadow-xl shadow-gold/10 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-gold/20 sm:px-4 sm:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.5rem]"
      >
        <div className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-gold/20 blur-2xl transition-opacity duration-500 group-hover:bg-gold/30" />
        <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gold-light/25 blur-2xl transition-opacity duration-500 group-hover:bg-gold/30" />
        <div className="inset-x-4 top-6 h-16 rounded-full bg-gold/15 blur-2xl" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 -top-10 flex h-28 items-center justify-center sm:h-32">
        {p.image ? (
          <img
            src={p.image}
            alt={itemName}
            loading="lazy"
            className="h-full w-auto object-contain drop-shadow-[0_14px_14px_rgba(180,145,50,0.22)] transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-gold/50 bg-gold/10 sm:h-24 sm:w-24">
            <span className="h-3 w-3 rotate-45 bg-gold" />
          </div>
        )}
      </div>

      <h4 className="relative font-serif font-bold font-soft text-sm text-[#5c4614] sm:text-lg">
        {itemName}
      </h4>
      <p className="relative mt-1 text-[11px] text-[#8a6a1f] sm:text-xs">
        {itemDesc}
      </p>

      <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-gold/30 pt-3">
        <span className="font-serif font-bold font-soft text-base text-gold-gradient sm:text-lg">
          {price}
        </span>
        <button
          type="button"
          onClick={() =>
            onSelectOrder({
              name: itemName,
              desc: itemDesc,
              unitPrice: price,
              category: t(tr.products.sweetItem.en, tr.products.sweetItem.ar),
            })
          }
          className="bg-gold-gradient rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-sm shadow-gold/20 transition hover:brightness-105 sm:px-4 sm:text-[11px]"
        >
          {t(tr.products.orderBtn.en, tr.products.orderBtn.ar)}
        </button>
      </div>
    </div>
  );
}

function FeaturedCategoryCard({ group, index, onSelectOrder, t, tr, lang }) {
  const { groupName, title, desc } = resolveGroupText(group, lang, tr);
  const price = group.featuredPrice ?? DEFAULT_PRICE;

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="group relative z-20 col-span-2 mt-12 rounded-[1.5rem] border border-gold/65 bg-gradient-to-b from-white via-[#faf4e4] to-[#f2e2b6] px-3 pb-4 pt-20 text-center shadow-xl shadow-gold/15 transition-all duration-500 hover:-translate-y-1 hover:border-gold sm:px-4 sm:pt-24 lg:col-span-1"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.5rem]"
      >
        <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-gold/25 blur-2xl" />
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold-light/30 blur-2xl" />
        <div className="inset-x-4 top-6 h-16 rounded-full bg-gold/20 blur-2xl" />
      </div>

      <div
        data-dst={index}
        className="pointer-events-none absolute inset-x-0 -top-10 mx-auto flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32"
      >
        {group.image && (
          <img
            src={group.image}
            alt={title}
            loading="lazy"
            className="h-full w-auto object-contain drop-shadow-[0_14px_14px_rgba(180,145,50,0.25)] md:hidden"
          />
        )}
      </div>

      <h4 className="relative font-serif font-bold font-soft text-sm text-[#5c4614] sm:text-lg">
        {title}
      </h4>
      <p className="relative mt-1 text-[11px] text-[#8a6a1f] sm:text-xs">
        {desc}
      </p>

      <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-gold/35 pt-3">
        <span className="font-serif font-bold font-soft text-base text-gold-gradient sm:text-lg">
          {price}
        </span>
        <button
          type="button"
          onClick={() =>
            onSelectOrder({
              name: title,
              desc,
              unitPrice: price,
              category: groupName,
            })
          }
          className="bg-gold-gradient rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-sm shadow-gold/20 transition hover:brightness-105 sm:px-4 sm:text-[11px]"
        >
          {t(tr.products.orderBtn.en, tr.products.orderBtn.ar)}
        </button>
      </div>
    </div>
  );
}

function MoreProductsButton({ groupName, morePrefix }) {
  return (
    <div className="mt-6 flex justify-end">
      <button
        type="button"
        onClick={() => {}}
        className="group/btn inline-flex items-center gap-2.5 rounded-full border border-gold/45 bg-white/95 px-4 py-2 text-xs font-medium tracking-wide text-[#7a5c17] shadow-md shadow-gold/10 backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-[#fcf8ec] hover:text-[#5c4614]"
      >
        <span>
          {morePrefix} {groupName}
        </span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/20 text-[#7a5c17] transition-colors duration-300 group-hover/btn:bg-gold group-hover/btn:text-white">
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

function OrderModal({ item, onClose, t, tr }) {
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("Home Delivery (Sweida)");
  const [notes, setNotes] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!item) return null;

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

  const unitNumeric = parsePriceValue(item.unitPrice);
  const totalNumeric = unitNumeric * quantity;

  const selectedDeliveryLabel =
    deliveryOptionsList.find((opt) => opt.value === deliveryMethod)?.label ||
    deliveryMethod;

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderRecord = {
      id: `ORD-${Date.now().toString().slice(-5)}`,
      name: item.name,
      desc: item.desc,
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
    saveConfirmedOrder(orderRecord);
    setConfirmedOrder(orderRecord);
  };

  const whatsappText = encodeURIComponent(
    `Hello Alhallaj Sweets, Order ${confirmedOrder?.id || ""}: ${item.name} (${
      item.desc ? `${item.desc}, ` : ""
    }Qty: ${quantity}) | Total: ${formatMoney(
      totalNumeric
    )} | Delivery: ${selectedDeliveryLabel} | Address: ${address || "Sweida"}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 px-3 pb-3 pt-16 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[82dvh] w-full max-w-md overflow-y-auto rounded-[1.35rem] border border-gold/50 bg-gradient-to-b from-white via-[#fdfbf5] to-[#f6edd6] p-3.5 text-[#5c4614] shadow-2xl sm:max-h-[90dvh] sm:max-w-lg sm:rounded-[1.75rem] sm:p-6"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order form"
          className="end-3 top-3 sm:end-4 sm:top-4 absolute flex h-7 w-7 items-center justify-center rounded-full border border-gold/40 bg-white text-xs font-bold text-[#8a6a1f] transition hover:border-gold hover:bg-gold hover:text-white sm:h-8 sm:w-8 sm:text-sm"
        >
          ✕
        </button>

        {confirmedOrder ? (
          <div className="py-2 text-center sm:py-3">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-xl text-[#8a6a1f] sm:h-14 sm:w-14 sm:text-2xl">
              ✓
            </div>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7826] sm:mt-3 sm:text-[11px]">
              {t(tr.products.confirmedBadge.en, tr.products.confirmedBadge.ar)} ·{" "}
              {confirmedOrder.id}
            </p>
            <h3
              id="order-modal-title"
              className="mt-1 font-serif text-lg font-bold text-[#5c4614] sm:text-2xl"
            >
              {t(tr.products.confirmedTitle.en, tr.products.confirmedTitle.ar)}
            </h3>
            <p className="mt-1 text-[11px] text-[#7a5c17] sm:text-sm">
              {t(tr.products.confirmedHint.en, tr.products.confirmedHint.ar)}
            </p>

            <div className="mt-3 space-y-1 rounded-xl border border-gold/30 bg-white/95 p-3 text-start text-[11px] text-[#5c4614] sm:mt-4 sm:space-y-1.5 sm:rounded-2xl sm:p-4 sm:text-xs">
              <div className="flex justify-between">
                <span className="text-[#8a6a1f]">
                  {t(tr.products.itemLabel.en, tr.products.itemLabel.ar)}
                </span>
                <span className="font-semibold">
                  {confirmedOrder.name}{" "}
                  {confirmedOrder.desc ? `(${confirmedOrder.desc})` : ""}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a6a1f]">
                  {t(tr.products.unitPriceColon.en, tr.products.unitPriceColon.ar)}
                </span>
                <span className="font-semibold">{confirmedOrder.unitPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a6a1f]">
                  {t(tr.products.quantityColon.en, tr.products.quantityColon.ar)}
                </span>
                <span className="font-semibold">{confirmedOrder.quantity}</span>
              </div>
              <div className="flex justify-between border-t border-gold/20 pt-1 text-xs font-bold text-[#5c4614] sm:pt-1.5 sm:text-sm">
                <span>{t(tr.products.totalColon.en, tr.products.totalColon.ar)}</span>
                <span className="text-gold-gradient">{confirmedOrder.totalPrice}</span>
              </div>
              <div className="flex justify-between pt-0.5 sm:pt-1">
                <span className="text-[#8a6a1f]">
                  {t(tr.products.deliveryColon.en, tr.products.deliveryColon.ar)}
                </span>
                <span className="font-medium">{confirmedOrder.deliveryMethod}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="shrink-0 text-[#8a6a1f]">
                  {t(tr.products.addressColon.en, tr.products.addressColon.ar)}
                </span>
                <span className="truncate font-medium">{confirmedOrder.address}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:mt-5 sm:gap-3">
              <a
                href={`https://wa.me/${PHONE}?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="bg-gold-gradient rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm transition hover:brightness-105 sm:px-5 sm:py-2 sm:text-xs"
              >
                {t(tr.products.sendWhatsapp.en, tr.products.sendWhatsapp.ar)}
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-gold/50 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7a5c17] transition hover:bg-[#fcf8ec] sm:px-5 sm:py-2 sm:text-xs"
              >
                {t(tr.products.done.en, tr.products.done.ar)}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3.5">
            <div className="pe-8">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#9b7826] sm:text-[10px]">
                {t(tr.products.modalEyebrow.en, tr.products.modalEyebrow.ar)}
              </span>
              <h3
                id="order-modal-title"
                className="mt-0.5 font-serif text-base font-bold text-[#5c4614] sm:text-2xl"
              >
                {item.name}
              </h3>
              {item.desc && (
                <p className="text-[11px] text-[#8a6a1f] sm:text-xs">{item.desc}</p>
              )}
            </div>

            <div className="grid grid-cols-3 items-center gap-2 rounded-xl border border-gold/30 bg-white/95 p-2.5 sm:gap-3 sm:rounded-2xl sm:p-3.5">
              <div>
                <p className="text-[10px] text-[#8a6a1f] sm:text-[11px]">
                  {t(tr.products.unitPriceLabel.en, tr.products.unitPriceLabel.ar)}
                </p>
                <p className="font-serif text-xs font-bold text-[#5c4614] sm:text-base">
                  {formatMoney(unitNumeric)}
                </p>
              </div>

              <div className="text-center">
                <label className="mb-0.5 block text-[10px] text-[#8a6a1f] sm:text-[11px]">
                  {t(tr.products.quantityLabel.en, tr.products.quantityLabel.ar)}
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
                  {t(tr.products.totalPriceLabel.en, tr.products.totalPriceLabel.ar)}
                </p>
                <p className="font-serif text-sm font-bold text-gold-gradient sm:text-lg">
                  {formatMoney(totalNumeric)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
              <div>
                <label className="mb-0.5 block text-[11px] font-medium text-[#6b5117] sm:text-xs">
                  {t(tr.products.fullName.en, tr.products.fullName.ar)}
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t(
                    tr.products.fullNamePlaceholder.en,
                    tr.products.fullNamePlaceholder.ar
                  )}
                  className="w-full rounded-lg border border-gold/35 bg-white px-3 py-1.5 text-[11px] text-[#5c4614] placeholder-[#9b7826]/40 outline-none focus:border-gold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs"
                />
              </div>

              <div>
                <label className="mb-0.5 block text-[11px] font-medium text-[#6b5117] sm:text-xs">
                  {t(tr.products.phoneNumber.en, tr.products.phoneNumber.ar)}
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder={t(
                    tr.products.phonePlaceholder.en,
                    tr.products.phonePlaceholder.ar
                  )}
                  className="w-full rounded-lg border border-gold/35 bg-white px-3 py-1.5 text-[11px] text-[#5c4614] placeholder-[#9b7826]/40 outline-none focus:border-gold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs"
                />
              </div>
            </div>

            <div>
              <label className="mb-0.5 block text-[11px] font-medium text-[#6b5117] sm:text-xs">
                {t(tr.products.locationAddress.en, tr.products.locationAddress.ar)}
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={t(
                  tr.products.addressPlaceholder.en,
                  tr.products.addressPlaceholder.ar
                )}
                className="w-full rounded-lg border border-gold/35 bg-white px-3 py-1.5 text-[11px] text-[#5c4614] placeholder-[#9b7826]/40 outline-none focus:border-gold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs"
              />
            </div>

            <div>
              <label className="mb-0.5 block text-[11px] font-medium text-[#6b5117] sm:text-xs">
                {t(tr.products.deliveryMethod.en, tr.products.deliveryMethod.ar)}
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
                {t(tr.products.additionalNotes.en, tr.products.additionalNotes.ar)}
              </label>
              <textarea
                rows={1}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t(
                  tr.products.notesPlaceholder.en,
                  tr.products.notesPlaceholder.ar
                )}
                className="w-full rounded-lg border border-gold/35 bg-white px-3 py-1.5 text-[11px] text-[#5c4614] placeholder-[#9b7826]/40 outline-none focus:border-gold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs"
              />
            </div>

            <button
              type="submit"
              className="bg-gold-gradient w-full rounded-full py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-md shadow-gold/20 transition hover:brightness-105 sm:py-2.5 sm:text-xs"
            >
              {t(tr.products.confirmOrderBtn.en, tr.products.confirmOrderBtn.ar)} ·{" "}
              {formatMoney(totalNumeric)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Products() {
  const { lang, t, tr } = useLanguage();
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section
      id="collection"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#fdfbf5] to-white px-4 pb-20 pt-10 text-[#5c4614] sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-light/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-gold-light/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl space-y-12 sm:space-y-16">
        {groups.map((g, i) => {
          const { groupName, morePrefix } = resolveGroupText(g, lang, tr);
          const bigTitle = getBigTitle(g, lang, tr);

          return (
            <div key={g.id} id={g.id} className="relative scroll-mt-24">
              <div className="pointer-events-none relative z-0 flex h-28 items-center justify-center sm:h-36">
                <span
                  aria-hidden="true"
                  className="big-word select-none whitespace-nowrap font-serif font-black font-soft uppercase leading-none tracking-[0.04em] text-[clamp(3.2rem,15vw,8.5rem)]"
                >
                  {bigTitle}
                </span>
                <h3 className="sr-only">{bigTitle}</h3>
              </div>

              <div
                dir="ltr"
                className="relative grid grid-cols-2 gap-x-3 gap-y-2 sm:gap-x-5 lg:grid-cols-5"
              >
                {g.products.map((p) => (
                  <ProductCard
                    key={p.name}
                    p={p}
                    onSelectOrder={setSelectedItem}
                    t={t}
                    tr={tr}
                    lang={lang}
                  />
                ))}
                <FeaturedCategoryCard
                  group={g}
                  index={i}
                  onSelectOrder={setSelectedItem}
                  t={t}
                  tr={tr}
                  lang={lang}
                />
              </div>

              <MoreProductsButton
                groupName={groupName}
                morePrefix={morePrefix}
              />
            </div>
          );
        })}
      </div>

      <OrderModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        t={t}
        tr={tr}
      />
    </section>
  );
}