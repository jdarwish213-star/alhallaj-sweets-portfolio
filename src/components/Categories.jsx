import { groups } from "../data/products";
import { useLanguage } from "../language/LanguageContext";

const FALLBACK_GROUP_TRANSLATIONS = {
  baklava: {
    tag: "قرمشة ومكسرات",
    name: "البقلاوة",
    blurb: "رقائق ذهبية مقرمشة محشوة بأفخر المكسرات والسمن العربي.",
  },
  maamoul: {
    tag: "حرفية أصيلة",
    name: "المعمول",
    blurb: "معمول سميد هش محشو بالفستق أو الجوز أو التمر.",
  },
  chocolate: {
    tag: "قوام مخملي",
    name: "الشوكولاتة",
    blurb: "شوكولاتة فاخرة محضّرة يدوياً للهدايا والمناسبات.",
  },
  sweets: {
    tag: "كلاسيكيات شرقية",
    name: "الحلويات الشرقية",
    blurb: "حلويات شرقية ومعجنات تُحضّر طازجة يومياً.",
  },
  donuts: {
    tag: "طازجة يومياً",
    name: "الدونات",
    blurb: "دونات ذهبية طرية للحظات الحلوة في أي وقت.",
  },
  eclair: {
    tag: "كريمة غنية",
    name: "الإكلير",
    blurb: "كريمة ناعمة داخل عجين هش ومتقن.",
  },
  cake: {
    tag: "طبقات فاخرة",
    name: "الجاتو",
    blurb: "جاتو طري بطبقات غنية ونكهات شهية للمناسبات.",
  },
};

function hasArabic(str) {
  return /[\u0600-\u06FF]/.test(String(str || ""));
}

function normalizeAscii(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function resolveGroupFallback(group) {
  const combined = normalizeAscii(
    `${group.id || ""} ${group.name || ""} ${group.tag || ""} ${group.blurb || ""}`
  );

  if (combined.includes("eclair")) {
    return FALLBACK_GROUP_TRANSLATIONS.eclair;
  }
  if (combined.includes("cake") || combined.includes("gateau")) {
    return FALLBACK_GROUP_TRANSLATIONS.cake;
  }
  if (combined.includes("donut")) {
    return FALLBACK_GROUP_TRANSLATIONS.donuts;
  }
  if (combined.includes("baklava")) {
    return FALLBACK_GROUP_TRANSLATIONS.baklava;
  }
  if (combined.includes("maamoul") || combined.includes("ma'amoul")) {
    return FALLBACK_GROUP_TRANSLATIONS.maamoul;
  }
  if (combined.includes("chocolate")) {
    return FALLBACK_GROUP_TRANSLATIONS.chocolate;
  }
  if (combined.includes("sweet")) {
    return FALLBACK_GROUP_TRANSLATIONS.sweets;
  }

  const cleanId = normalizeAscii(group.id);
  return FALLBACK_GROUP_TRANSLATIONS[cleanId] || {};
}

export default function Categories() {
  const { lang, t, tr } = useLanguage();
  const isArabic = lang === "ar";

  const getGroupTranslation = (group) => {
    const ctxGroup = tr?.categories?.groups?.[group.id];
    const fallbackGroup = resolveGroupFallback(group);

    if (isArabic) {
      return {
        tag:
          (hasArabic(ctxGroup?.tag) && ctxGroup.tag) ||
          fallbackGroup.tag ||
          group.tagAr ||
          "",
        name:
          (hasArabic(ctxGroup?.name) && ctxGroup.name) ||
          fallbackGroup.name ||
          group.nameAr ||
          group.name ||
          "",
        blurb:
          (hasArabic(ctxGroup?.blurb) && ctxGroup.blurb) ||
          fallbackGroup.blurb ||
          group.blurbAr ||
          "",
      };
    }

    return {
      tag: ctxGroup?.tag || group.tag || "",
      name: ctxGroup?.name || group.name || "",
      blurb: ctxGroup?.blurb || group.blurb || "",
    };
  };

  return (
    <section
      id="categories"
      className="relative overflow-x-clip bg-gradient-to-b from-white via-[#fffdf7] to-white px-4 pb-10 pt-16 text-amber-950 sm:px-8 sm:pb-14 sm:pt-20"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.5em] text-amber-700/85 sm:text-xs">
            {t(tr.categories.eyebrow.en, tr.categories.eyebrow.ar)}
          </p>
          <h2 className="mt-4 font-serif font-bold font-soft text-4xl leading-tight text-amber-950 sm:text-5xl md:text-6xl">
            {t(tr.categories.titlePrefix.en, tr.categories.titlePrefix.ar)}{" "}
            <span className="italic text-gold-gradient">
              {t(tr.categories.titleAccent.en, tr.categories.titleAccent.ar)}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm font-normal text-amber-900/70 sm:text-base">
            {t(tr.categories.subtitle.en, tr.categories.subtitle.ar)}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/60 sm:w-16" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px w-10 bg-gold/60 sm:w-16" />
          </div>
        </div>

        <div
          dir="ltr"
          className="mt-20 grid grid-cols-2 gap-x-4 gap-y-20 overflow-x-clip sm:mt-24 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12"
        >
          {groups.map((g, i) => {
            const localized = getGroupTranslation(g);
            const isEclairGroup = normalizeAscii(
              `${g.id || ""} ${g.name || ""}`
            ).includes("eclair");

            return (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="group relative block h-[230px] min-w-0 overflow-visible rounded-[1.75rem] border border-gold/40 bg-gradient-to-b from-white via-[#fffaf0] to-[#f8efd9] shadow-xl shadow-amber-900/10 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-gold/20 sm:h-[285px]"
              >
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem]">
                  <div className="sprinkles absolute inset-0 opacity-50" />
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/20 blur-2xl transition-opacity duration-500 group-hover:bg-gold/35" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#fff8e7]/85 to-transparent" />
                </div>

                <span className="absolute right-4 top-4 font-serif text-xs font-bold tracking-widest text-amber-700/80 sm:text-sm">
                  0{i + 1}
                </span>

                <div
                  data-src={i}
                  className="pointer-events-none absolute inset-x-0 -top-14 flex h-36 items-center justify-center sm:-top-16 sm:h-44"
                >
                  {g.image && (
                    <img
                      src={g.image}
                      alt={localized.name}
                      className={`w-auto shrink-0 object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.22)] md:hidden ${
                        isEclairGroup
                          ? "h-36 max-w-[175px] scale-110 sm:h-auto sm:max-w-none sm:scale-100"
                          : "h-28 sm:h-auto"
                      }`}
                    />
                  )}
                </div>

                <div
                  dir={lang === "ar" ? "rtl" : "ltr"}
                  className="absolute inset-x-0 bottom-0 flex flex-col items-center px-3 pb-4 text-center sm:pb-5"
                >
                  <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-amber-700/85 sm:text-[10px]">
                    {localized.tag}
                  </span>
                  <h3 className="mt-1 font-serif font-bold font-soft text-lg text-amber-950 sm:text-2xl">
                    {localized.name}
                  </h3>
                  <p className="mt-1 hidden text-xs font-normal leading-snug text-amber-900/70 sm:block">
                    {localized.blurb}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 border-t border-gold/35 pt-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-800 transition-all duration-300 group-hover:gap-3 group-hover:text-gold sm:text-xs">
                    {t(tr.categories.explore.en, tr.categories.explore.ar)}{" "}
                    <span>{lang === "ar" ? "←" : "→"}</span>
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        <div data-trigger className="mt-16 flex justify-center sm:mt-20">
          <a
            href="#donuts"
            className="group inline-flex items-center gap-3 rounded-full border border-gold/70 bg-white px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-900 shadow-md shadow-amber-900/10 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-white sm:px-10"
          >
            {t(tr.categories.discoverMore.en, tr.categories.discoverMore.ar)}
            <span className="transition-transform duration-300 group-hover:translate-y-1">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}