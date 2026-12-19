import { useState } from "react";
import { useLanguage } from "../language/LanguageContext";

const BRANCHES = [
  {
    id: "arabica",
    name: "Arabica",
    nameAr: "أرابيكا",
    area: "Sweida",
    areaAr: "السويداء",
    address: "Sheikh Othman, west of the Bar Association",
    addressAr: "الشيخ عثمان، غرب نقابة المحامين",
    coords: "32.7089° N, 36.5665° E",
    bbox: "36.5565,32.7019,36.5765,32.7159",
    query: "Sheikh Othman, As-Suwayda, Syria",
  },
  {
    id: "opera",
    name: "Opera",
    nameAr: "أوبرا",
    area: "Sweida",
    areaAr: "السويداء",
    address: "Qanawat Rd, 500m south of the National Museum",
    addressAr: "طريق قنوات، 500م جنوب المتحف الوطني",
    coords: "32.7045° N, 36.5710° E",
    bbox: "36.5610,32.6975,36.5810,32.7115",
    query: "National Museum As-Suwayda, Syria",
  },
  {
    id: "croquant",
    name: "Croquant",
    nameAr: "كروكان",
    area: "Sweida",
    areaAr: "السويداء",
    address: "West of the Municipal Stadium roundabout, 100m",
    addressAr: "غرب دوار الملعب البلدي، 100م",
    coords: "32.7120° N, 36.5590° E",
    bbox: "36.5490,32.7050,36.5690,32.7190",
    query: "As-Suwayda Stadium, As-Suwayda, Syria",
  },
  {
    id: "fiola",
    name: "Fiola",
    nameAr: "فيولا",
    area: "Sweida",
    areaAr: "السويداء",
    address: "Opposite the National Hospital (Martyr Zeid Al-Shraiti Hospital)",
    addressAr: "مقابل المشفى الوطني (مشفى الشهيد زيد الشريطي)",
    coords: "32.7068° N, 36.5625° E",
    bbox: "36.5525,32.6998,36.5725,32.7138",
    query: "National Hospital As-Suwayda, Syria",
  },
  {
    id: "classical",
    name: "Classical",
    nameAr: "كلاسيكال",
    area: "Sweida",
    areaAr: "السويداء",
    address: "Al-Koum Rd, Classical Hotel",
    addressAr: "طريق الكوم، فندق كلاسيكال",
    coords: "32.7142° N, 36.5680° E",
    bbox: "36.5580,32.7072,36.5780,32.7212",
    query: "As-Suwayda, Syria",
  },
  {
    id: "royal",
    name: "Royal",
    nameAr: "رويال",
    area: "Shahba",
    areaAr: "شهبا",
    address: "Next to the Southern Gates",
    addressAr: "بجانب البوابات الجنوبية",
    coords: "32.8520° N, 36.6250° E",
    bbox: "36.6120,32.8430,36.6380,32.8610",
    query: "Shahba, As-Suwayda, Syria",
  },
];

export default function VisitStore() {
  const { lang, t } = useLanguage();
  const isArabic = lang === "ar";
  const [activeId, setActiveId] = useState(BRANCHES[0].id);
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false);

  const activeBranch =
    BRANCHES.find((branch) => branch.id === activeId) ?? BRANCHES[0];

  const getBranchName = (branch) =>
    isArabic ? branch.nameAr || branch.name : branch.name;
  const getBranchArea = (branch) =>
    isArabic ? branch.areaAr || branch.area : branch.area;
  const getBranchAddress = (branch) =>
    isArabic ? branch.addressAr || branch.address : branch.address;

  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    activeBranch.bbox
  )}&layer=mapnik`;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    activeBranch.query
  )}`;

  const handleMobileBranchClick = (branchId) => {
    if (activeId === branchId && mobileDetailsOpen) {
      setMobileDetailsOpen(false);
      return;
    }
    setActiveId(branchId);
    setMobileDetailsOpen(true);
  };

  return (
    <section
      id="visit-store"
      aria-labelledby="visit-store-heading"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative isolate overflow-x-clip bg-white px-4 py-12 text-[#5c4614] sm:px-8 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gold-light/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 border-b border-gold/25 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9b7826]">
                {t("Branches & Map", "الفروع والمواقع")}
              </p>
              <span className="h-px w-8 bg-gold/40" />
            </div>

            <h2
              id="visit-store-heading"
              className="font-serif font-bold font-soft text-2xl leading-tight text-[#5c4614] sm:text-4xl"
            >
              {t("Alhallaj Sweets", "حلويات الحلاج")}{" "}
              <span className="italic text-gold-gradient">
                {t("Branches", "فروعنا")}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#7a5c17]">
            <a
              href="tel:0930308800"
              dir="ltr"
              className="rounded-full border border-gold/40 bg-[#fdfbf5] px-3.5 py-1.5 transition hover:border-gold hover:bg-[#fcf8ec]"
            >
              0930 308 800
            </a>
            <a
              href="tel:016310321"
              dir="ltr"
              className="rounded-full border border-gold/40 bg-[#fdfbf5] px-3.5 py-1.5 transition hover:border-gold hover:bg-[#fcf8ec]"
            >
              016 310 321
            </a>
          </div>
        </div>

        {/* نسخة الموبايل والشاشات الصغيرة: أزرار الفروع + تفاصيل الموقع عند الضغط بدون خريطة مدمجة */}
        <div className="mt-8 w-full rounded-[1.75rem] border border-gold/45 bg-gradient-to-b from-white via-[#fdfbf5] to-[#f6edd6] p-4 shadow-xl shadow-gold/15 lg:hidden">
          <p className="mb-3 text-center text-[11px] font-bold text-[#8a6a1f]">
            {t(
              "Tap a branch to view full location details",
              "اضغط على أي فرع لعرض تفاصيل الموقع كاملة"
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {BRANCHES.map((branch) => {
              const isSelected =
                branch.id === activeBranch.id && mobileDetailsOpen;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => handleMobileBranchClick(branch.id)}
                  className={`flex h-10 items-center justify-center whitespace-nowrap rounded-full border px-4 text-xs font-bold shadow-sm transition-all duration-200 ${
                    isSelected
                      ? "bg-gold-gradient scale-105 border-white text-white ring-2 ring-gold"
                      : "border-gold/70 bg-white text-[#5c4614] hover:border-gold hover:bg-[#fcf8ec]"
                  }`}
                >
                  {getBranchName(branch)}
                </button>
              );
            })}
          </div>

          {mobileDetailsOpen && (
            <div className="mt-4 rounded-2xl border border-gold/50 bg-white p-4 text-start shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7826]">
                    {t("Location Details", "تفاصيل الموقع")}
                  </span>
                  <h3 className="mt-0.5 font-serif text-lg font-bold text-[#5c4614]">
                    {getBranchName(activeBranch)} — {getBranchArea(activeBranch)}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileDetailsOpen(false)}
                  className="rounded-full border border-gold/35 bg-[#fdfbf5] px-2.5 py-1 text-[10px] font-bold text-[#8a6a1f]"
                >
                  {t("Hide", "إخفاء")}
                </button>
              </div>

              <div className="mt-3 space-y-2 border-t border-gold/20 pt-3 text-xs text-[#7a5c17]">
                <p>
                  <span className="font-bold text-[#5c4614]">
                    {t("Address", "العنوان")}:{" "}
                  </span>
                  {getBranchAddress(activeBranch)}
                </p>
                <p>
                  <span className="font-bold text-[#5c4614]">
                    {t("Coordinates", "الإحداثيات")}:{" "}
                  </span>
                  <span dir="ltr">{activeBranch.coords}</span>
                </p>
                <p>
                  <span className="font-bold text-[#5c4614]">
                    {t("Booking", "الحجز")}:{" "}
                  </span>
                  <span dir="ltr">0930 308 800 · 016 310 321</span>
                </p>
              </div>

              <div className="mt-4 flex items-center justify-end">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-gold-gradient rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm transition hover:brightness-105"
                >
                  {t("Open in Google Maps", "فتح في خرائط جوجل")}
                </a>
              </div>
            </div>
          )}
        </div>

        {/* نسخة اللابتوب والشاشات الكبيرة */}
        <div className="mt-8 hidden grid-cols-1 gap-6 lg:grid lg:grid-cols-12 lg:items-stretch">
          <div className="space-y-3 lg:col-span-7">
            {BRANCHES.map((branch) => {
              const selected = branch.id === activeBranch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setActiveId(branch.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-start transition-all duration-300 ${
                    selected
                      ? "border-gold bg-gradient-to-r from-[#fffdf7] via-[#fdf7e4] to-[#f6edd6] shadow-md shadow-gold/15"
                      : "border-gold/30 bg-white hover:border-gold/70 hover:bg-[#fdfbf5]"
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                        selected
                          ? "bg-gold-gradient border-transparent text-white"
                          : "border-gold/40 bg-[#fdfbf5] text-[#8a6a1f]"
                      }`}
                    >
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="font-serif text-base font-bold text-[#5c4614]">
                          {getBranchName(branch)}
                        </h3>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#9b7826]">
                          · {getBranchArea(branch)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#7a5c17]">
                        {getBranchAddress(branch)}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-gold/35 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8a6a1f]">
                    {selected ? t("Pinned", "محدد") : t("Locate", "تحديد")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-gold/45 bg-gradient-to-b from-white via-[#fdfbf5] to-[#f6edd6] p-4 shadow-xl shadow-gold/10 lg:col-span-5">
            <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-gold/35 bg-white sm:h-72">
              <iframe
                key={activeBranch.id}
                title={`Map of ${getBranchName(activeBranch)} in ${getBranchArea(
                  activeBranch
                )}`}
                src={mapEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
              />

              <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center">
                <div className="flex items-center gap-1.5 rounded-full border border-gold bg-white/95 px-3 py-1 text-[11px] font-bold text-[#5c4614] shadow-lg">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  <span>
                    {getBranchName(activeBranch)} · {getBranchArea(activeBranch)}
                  </span>
                </div>
                <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-gold-gradient text-white shadow-md">
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-gold/30 bg-white/95 p-4 text-start">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9b7826]">
                    {t("Pinned Location", "الموقع المحدد")}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-[#5c4614]">
                    {getBranchName(activeBranch)} — {getBranchArea(activeBranch)}
                  </h3>
                </div>
                <span
                  dir="ltr"
                  className="rounded-full bg-[#fcf8ec] px-2.5 py-1 text-[10px] font-semibold text-[#8a6a1f]"
                >
                  {activeBranch.coords}
                </span>
              </div>

              <p className="mt-1.5 text-xs text-[#7a5c17]">
                {getBranchAddress(activeBranch)}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gold/20 pt-3">
                <span className="text-[11px] font-medium text-[#8a6a1f]">
                  {t("Booking", "الحجز")}:{" "}
                  <span dir="ltr">0930 308 800 · 016 310 321</span>
                </span>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-gold-gradient rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm transition hover:brightness-105"
                >
                  {t("Open Map", "فتح الخريطة")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}