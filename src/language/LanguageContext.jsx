import { createContext, useContext, useEffect, useState } from "react";

const LANG_STORAGE_KEY = "alhallaj_lang";
const LanguageContext = createContext(null);

export const TRANSLATIONS = {
  brandName: {
    en: "Alhallaj Sweets",
    ar: "حلويات الحلاج",
  },
  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    collections: { en: "Collections", ar: "الأصناف" },
    occasions: { en: "Occasions", ar: "المناسبات" },
    story: { en: "Our Story", ar: "قصتنا" },
    visit: { en: "Visit Us", ar: "فروعنا" },
    orderNow: { en: "Order Now", ar: "اطلب الآن" },
    orderShort: { en: "Order", ar: "اطلب" },
    myOrders: { en: "My Orders", ar: "طلباتي" },
    clearAll: { en: "Clear All", ar: "حذف الكل" },
    noOrders: { en: "No confirmed orders yet", ar: "لا توجد طلبات مؤكدة بعد" },
    noOrdersHint: {
      en: "Click the Order button on any sweet to place a new order.",
      ar: "اضغط على زر الطلب في أي حلوى لإضافة طلب جديد.",
    },
    qty: { en: "Qty", ar: "الكمية" },
    delivery: { en: "Delivery", ar: "التوصيل" },
    address: { en: "Address", ar: "العنوان" },
    locationLabel: { en: "Sweida · Syria", ar: "السويداء · سوريا" },
    phoneDisplay: { en: "+963 930 308 800", ar: "+963 930 308 800" },
  },
  hero: {
    titleLine1: { en: "The Art of", ar: "فن" },
    titleAccent: { en: "Sweet Moments", ar: "اللحظات الحلوة" },
    exploreCta: { en: "Explore Collection", ar: "استكشف التشكيلة" },
    visitCta: { en: "Visit Our Store", ar: "تفضل بزيارتنا" },
  },
  categories: {
    eyebrow: { en: "Curated For You", ar: "مختاراتنا لك" },
    titlePrefix: { en: "Taste the", ar: "تذوّق" },
    titleAccent: { en: "Finest", ar: "الأفخم" },
    subtitle: {
      en: "Four signature worlds of sweetness. Choose yours.",
      ar: "عوالم مميزة من الحلاوة والضيافة الفاخرة. اختر ما يناسبك.",
    },
    explore: { en: "Explore", ar: "استكشف" },
    discoverMore: { en: "Discover More", ar: "اكتشف المزيد" },
    groups: {
      baklava: {
        tag: "Crisp & Nutty",
        name: "Baklava",
        blurb: "Golden flaky layers filled with rich nuts and pure ghee.",
      },
      maamoul: {
        tag: "Heritage Craft",
        name: "Ma'amoul",
        blurb: "Tender semolina cookies filled with pistachio, walnut, or date.",
      },
      chocolate: {
        tag: "Velvety & Rich",
        name: "Chocolate",
        blurb: "Smooth handcrafted chocolates made for gifting and celebrations.",
      },
      sweets: {
        tag: "Oriental Classics",
        name: "Sweets",
        blurb: "Timeless eastern and patisserie delicacies prepared fresh daily.",
      },
      donuts: {
        tag: "Fresh Daily",
        name: "Donuts",
        blurb: "Soft golden donuts crafted for sweet moments any time of day.",
      },
    },
  },
  products: {
    sweetItem: { en: "Sweet Item", ar: "صنف حلوى" },
    specialSuffix: { en: "Special", ar: "مميز" },
    orderBtn: { en: "Order", ar: "اطلب" },
    morePrefix: { en: "More", ar: "المزيد من" },
    modalEyebrow: { en: "New Sweet Order · Sweida", ar: "طلب حلوى جديد · السويداء" },
    confirmedBadge: { en: "Order Confirmed", ar: "تم تأكيد الطلب" },
    confirmedTitle: { en: "Your Order Is Confirmed!", ar: "تم تأكيد طلبك بنجاح!" },
    confirmedHint: {
      en: "Your order has been saved. You can review it anytime from the shopping bag icon in the navbar.",
      ar: "تم حفظ طلبك بنجاح ويمكنك مراجعته في أي وقت من أيقونة الطلبات في الشريط العلوي.",
    },
    itemLabel: { en: "Item:", ar: "الصنف:" },
    unitPriceLabel: { en: "Unit Price", ar: "سعر الوحدة" },
    unitPriceColon: { en: "Unit Price:", ar: "سعر الوحدة:" },
    quantityLabel: { en: "Quantity", ar: "الكمية" },
    quantityColon: { en: "Quantity:", ar: "الكمية:" },
    totalPriceLabel: { en: "Total Price", ar: "السعر الإجمالي" },
    totalColon: { en: "Total:", ar: "الإجمالي:" },
    deliveryColon: { en: "Delivery:", ar: "التوصيل:" },
    addressColon: { en: "Address:", ar: "العنوان:" },
    sendWhatsapp: { en: "Send on WhatsApp", ar: "إرسال عبر واتساب" },
    done: { en: "Done", ar: "تم" },
    fullName: { en: "Full Name", ar: "الاسم الكامل" },
    fullNamePlaceholder: { en: "Enter your name", ar: "أدخل اسمك الكامل" },
    phoneNumber: { en: "Phone Number", ar: "رقم الهاتف" },
    phonePlaceholder: { en: "+963 930 ...", ar: "+963 930 ..." },
    locationAddress: { en: "Location & Address", ar: "الموقع والعنوان" },
    addressPlaceholder: {
      en: "Neighborhood, street, or landmark in Sweida...",
      ar: "الحي أو الشارع أو معلم قريب في السويداء...",
    },
    deliveryMethod: { en: "Delivery Method", ar: "طريقة التوصيل" },
    deliveryOptions: {
      home: { en: "Home Delivery (Sweida)", ar: "توصيل منزلي (السويداء)" },
      pickup: { en: "Store Pickup", ar: "استلام من الفرع" },
      event: { en: "Scheduled Event Delivery", ar: "توصيل مجدول للمناسبات" },
    },
    additionalNotes: { en: "Additional Notes", ar: "ملاحظات إضافية" },
    notesPlaceholder: {
      en: "Any preferences on packaging, syrup, or timing...",
      ar: "أي ملاحظات حول التغليف أو القطر أو وقت التسليم...",
    },
    confirmOrderBtn: { en: "Confirm Order", ar: "تأكيد الطلب" },
    items: {
      "Pistachio Baklava": {
        name: "Pistachio Baklava",
        desc: "Crisp golden layers with green pistachios",
      },
      "Walnut Baklava": {
        name: "Walnut Baklava",
        desc: "Roasted walnuts wrapped in delicate pastry",
      },
      "Cashew Fingers": {
        name: "Cashew Fingers",
        desc: "Crunchy cashew rolls lightly glazed",
      },
      "Assorted Baklava Box": {
        name: "Assorted Baklava Box",
        desc: "Balanced mix of classic baklava cuts",
      },
      "Pistachio Ma'amoul": {
        name: "Pistachio Ma'amoul",
        desc: "Rich pistachio filling in tender dough",
      },
      "Walnut Ma'amoul": {
        name: "Walnut Ma'amoul",
        desc: "Fragrant walnut filling with gentle spice",
      },
      "Date Ma'amoul": {
        name: "Date Ma'amoul",
        desc: "Soft date filling baked to golden warmth",
      },
      "Festive Ma'amoul Tray": {
        name: "Festive Ma'amoul Tray",
        desc: "Assorted ma'amoul ready for gatherings",
      },
      "Praline Chocolate": {
        name: "Praline Chocolate",
        desc: "Silky chocolate with roasted nut praline",
      },
      "Hazelnut Truffles": {
        name: "Hazelnut Truffles",
        desc: "Smooth cocoa centers with hazelnut notes",
      },
      "Caramel Ganache": {
        name: "Caramel Ganache",
        desc: "Velvety golden caramel inside fine chocolate",
      },
      "Gift Chocolate Box": {
        name: "Gift Chocolate Box",
        desc: "Curated chocolates for special occasions",
      },
      "Kunafa Cream": {
        name: "Kunafa Cream",
        desc: "Crisp spun pastry with rich clotted cream",
      },
      "Barazek Sesame": {
        name: "Barazek Sesame",
        desc: "Toasted sesame and pistachio crunch",
      },
      "Petit Four Assortment": {
        name: "Petit Four Assortment",
        desc: "Delicate bite-sized pastries with jam & cream",
      },
      "Royal Sweet Platter": {
        name: "Royal Sweet Platter",
        desc: "Generous selection for family hosting",
      },
      "Classic Glazed Donut": {
        name: "Classic Glazed Donut",
        desc: "Soft pillowy ring with sweet glaze",
      },
      "Pistachio Cream Donut": {
        name: "Pistachio Cream Donut",
        desc: "Filled with smooth pistachio cream",
      },
      "Chocolate Drizzle Donut": {
        name: "Chocolate Drizzle Donut",
        desc: "Rich chocolate finish on tender dough",
      },
      "Box of 6 Donuts": {
        name: "Box of 6 Donuts",
        desc: "Assorted fresh donuts for sharing",
      },
    },
  },
  whyUs: {
    eyebrow: { en: "Why Alhallaj Sweets", ar: "لماذا حلويات الحلاج" },
    titlePrefix: { en: "Crafted Layer by Layer,", ar: "طبقة تلو الأخرى،" },
    titleAccent: { en: "Beyond Compare", ar: "بإتقان لا يُضاهى" },
    subtitle: {
      en: "Authentic Arabic ghee, pure nuts, and generations of Syrian pastry mastery in every single slice.",
      ar: "سمن عربي أصيل، ومكسرات نقية، وخبرة متوارثة في صناعة الحلويات الشامية في كل قطعة.",
    },
    videoAria: { en: "Baklava preparation", ar: "تحضير البقلاوة" },
    imgAlt: {
      en: "Exploded 3D layers of Alhallaj Baklava",
      ar: "طبقات بقلاوة الحلاج المفصّلة",
    },
    layers: [
      {
        title: { en: "Hand-Rolled Golden Phyllo", ar: "عجين رقائق ممدود يدوياً" },
        description: {
          en: "Ultra-thin, flaky sheets brushed generously with pure Arabic ghee.",
          ar: "رقائق رقيقة ومقرمشة مدهونة بسخاء بالسمن العربي الأصيل.",
        },
      },
      {
        title: { en: "100% Pure Aleppo Pistachios", ar: "فستق حلبي نقي 100%" },
        description: {
          en: "Authentic vibrant green pistachios—never mixed with artificial fillers.",
          ar: "فستق أخضر طبيعي فاخر دون أي إضافات أو حشوات صناعية.",
        },
      },
      {
        title: { en: "Artisanal Crisp Core", ar: "قلب مقرمش متقن" },
        description: {
          en: "Delicate middle pastry layers baked to golden perfection for a crisp bite.",
          ar: "طبقات وسطى مخبوزة بعناية حتى تصل إلى القرمشة الذهبية المثالية.",
        },
      },
      {
        title: { en: "Roasted Premium Walnuts", ar: "جوز محمّص مختار" },
        description: {
          en: "Hand-picked crunchy walnuts lightly infused with blossom syrup.",
          ar: "حبات جوز مختارة ومحمّصة بنفحة خفيفة من القطر المعطّر.",
        },
      },
      {
        title: { en: "Honey-Kissed Foundation", ar: "قاعدة ذهبية مكرملة" },
        description: {
          en: "Slow-baked caramelized base offering balanced, light sweetness.",
          ar: "قاعدة مخبوزة بهدوء تمنح توازناً رائعاً وحلاوة خفيفة.",
        },
      },
    ],
  },
  occasions: {
    eyebrow: { en: "Special Occasions", ar: "المناسبات الخاصة" },
    titlePrefix: { en: "Every Gathering,", ar: "كل لمة وضيافة،" },
    titleAccent: { en: "Elevated", ar: "بلمسة أفخم" },
    inquireBtn: { en: "Inquire", ar: "استفسر" },
    orderBtn: { en: "Order", ar: "اطلب" },
    addedBadge: { en: "Added to Bag", ar: "أُضيف إلى الطلبات" },
    confirmedTitle: { en: "Your Order Is Confirmed!", ar: "تم تأكيد طلبك بنجاح!" },
    confirmedHint: {
      en: "Your order has been added to your orders bag in the navbar.",
      ar: "تمت إضافة طلبك إلى قائمة طلباتك في الشريط العلوي.",
    },
    packageColon: { en: "Package:", ar: "الباقة:" },
    tabs: {
      gatherings: {
        badge: { en: "Family & Eid", ar: "العائلة والأعياد" },
        subtitle: {
          en: "Crisp trays and sweet pastries prepared fresh for family visits, holidays, and shared tables.",
          ar: "صواني مقرمشة وحلويات تُحضّر طازجة للزيارات العائلية والأعياد وموائد الضيافة.",
        },
      },
      gifts: {
        badge: { en: "Gifting & VIP", ar: "الهدايا والمناسبات" },
        subtitle: {
          en: "Neat, presentation-ready sweet boxes for weddings, engagements, host gifts, and special visits.",
          ar: "علب حلويات أنيقة وجاهزة للتقديم للأعراس والخطوبة وهدايا الضيافة والزيارات المميزة.",
        },
      },
      corporate: {
        badge: { en: "Meetings & Events", ar: "الاجتماعات والفعاليات" },
        subtitle: {
          en: "Clean portioning and dependable sweet trays for meetings, openings, and guest receptions.",
          ar: "تقديم مرتب وحصص مدروسة وصواني موثوقة للاجتماعات والافتتاحات واستقبال الضيوف.",
        },
      },
    },
    packages: {
      "Royal Majlis Tray": {
        name: "Royal Majlis Tray",
        tag: "Most Requested",
        pieces: "Assorted Baklava",
        servesText: "Serves around 5–6 people",
        desc: "Golden layered baklava with crisp pastry and rich nut filling for family tables.",
        detailedInfo:
          "Hand-layered golden pastry baked with pure Arabic ghee and generous nut fillings, balanced with light syrup so every piece stays crisp and rich on family and holiday tables.",
        note: "Table-ready tray",
      },
      "Evening Tea Box": {
        name: "Evening Tea Box",
        tag: "Daily Favorite",
        pieces: "Tea & Oriental Sweets",
        servesText: "Serves around 5–6 people",
        desc: "A delightful selection of traditional sweets, perfect for sharing over tea or coffee.",
        detailedInfo:
          "A curated assortment of traditional oriental sweets crafted for relaxed evening gatherings, offering variety in texture and flavor alongside hot tea or Arabic coffee.",
        note: "Perfect with tea",
      },
      "Grand Celebration Platter": {
        name: "Grand Celebration Platter",
        tag: "Large Crowd",
        pieces: "Cake & Sweet Selection",
        servesText: "Serves around 6–8 people",
        desc: "An elegant celebration cake surrounded by delicious pistachio pastries for special family occasions.",
        detailedInfo:
          "Prepared for joyful family moments with a centerpiece celebration cake paired with delicate pistachio sweets, arranged neatly so it is ready to serve right away.",
        note: "Custom tray sizes",
      },
      "Golden Heritage Box": {
        name: "Golden Heritage Box",
        tag: "Signature Gift",
        pieces: "Premium Baklava Collection",
        servesText: "Serves around 5–6 people",
        desc: "A luxurious assortment of golden and pistachio baklava, beautifully arranged for memorable gifting.",
        detailedInfo:
          "Designed as a refined gift box combining golden and pistachio baklava pieces in a clean, presentable layout suited for host visits, milestones, and special guests.",
        note: "Gift presentation",
      },
      "Bridal & Engagement Edition": {
        name: "Bridal & Engagement Edition",
        tag: "Special Event",
        pieces: "Elegant Celebration Cake",
        servesText: "Serves around 6–8 people",
        desc: "Beautifully decorated cakes and delicate sweets for engagements, weddings, and unforgettable celebrations.",
        detailedInfo:
          "Crafted for engagements, weddings, and celebratory visits with soft cake layers and refined sweet pieces that look elegant on any reception table.",
        note: "Advance order option",
      },
      "Connoisseur Tasting Box": {
        name: "Connoisseur Tasting Box",
        tag: "Pure Nuts",
        pieces: "Deluxe Oriental Sweets",
        servesText: "Serves around 5–6 people",
        desc: "A refined selection of premium nut-filled pastries, carefully arranged in an elegant gift box.",
        detailedInfo:
          "A balanced tasting box filled with nut-rich oriental sweets made for guests who appreciate authentic ingredients and a clean, memorable presentation.",
        note: "Pure nut filling",
      },
      "Executive Hospitality Box": {
        name: "Executive Hospitality Box",
        tag: "Meetings",
        pieces: "Individual Sweet Selection",
        servesText: "Serves around 5–6 people",
        desc: "Elegant individual pastries and miniature desserts, ideal for business meetings and client visits.",
        detailedInfo:
          "Portioned neatly for business meetings, office sessions, and guest welcomes so serving is effortless, tidy, and welcoming for everyone attending.",
        note: "Clean serving",
      },
      "Opening & Reception Trays": {
        name: "Opening & Reception Trays",
        tag: "Events",
        pieces: "Luxury Dessert Buffet",
        servesText: "Serves around 6–8 people",
        desc: "A generous dessert display with traditional sweets and pastries for openings and special events.",
        detailedInfo:
          "A rich selection of sweets and pastries arranged to bring warmth and hospitality to shop openings, receptions, and special gatherings.",
        note: "Tailored quantities",
      },
      "Client Appreciation Hamper": {
        name: "Client Appreciation Hamper",
        tag: "VIP Clients",
        pieces: "Premium Gift Collection",
        servesText: "Serves around 5–6 people",
        desc: "A beautifully presented collection of premium sweets, perfect for thanking partners and valued guests.",
        detailedInfo:
          "A thoughtful assortment of handcrafted sweets presented in a clean box for thanking partners, team members, or valued visitors.",
        note: "Custom inquiry",
      },
    },
  },
  testimonials: {
    eyebrow: { en: "Testimonials", ar: "آراء العملاء" },
    titlePrefix: { en: "Words From", ar: "كلمات من" },
    titleAccent: { en: "Our Guests", ar: "ضيوفنا" },
    subtitle: {
      en: "Impressions from gatherings, celebrations, and sweet boxes shared around the table.",
      ar: "انطباعات من اللقاءات والمناسبات وعلب الضيافة التي تُشارك على المائدة.",
    },
    passTitle: { en: "Guest Appreciation Pass", ar: "بطاقة ضيافة مميزة" },
    passRating: { en: "5.0 ★ Rated Craft", ar: "تقييم 5.0 ★ في الإتقان" },
    passMeta: { en: "Fresh Trays • Pure Nuts", ar: "صواني طازجة • مكسرات نقية" },
    passCodePrefix: { en: "Pass", ar: "بطاقة" },
    items: [
      {
        name: { en: "Nour Al-Mansoor", ar: "نور المنصور" },
        role: { en: "Family Gathering", ar: "لمة عائلية" },
        rating: { en: "5.0 ★", ar: "5.0 ★" },
        badge: { en: "Verified Tray", ar: "صينية مؤكدة" },
        quote: {
          en: "The baklava arrived crisp and fragrant, and the pistachio balance felt genuinely handcrafted. Everyone at the table asked where it was from.",
          ar: "وصلت البقلاوة مقرمشة وعبقة، وتوازن الفستق فيها واضح أنه شغل يدوي أصيل. الكل على المائدة سأل من أين أحضرناها.",
        },
      },
      {
        name: { en: "Tariq Haddad", ar: "طارق حداد" },
        role: { en: "Gift Box Order", ar: "طلب علبة هدية" },
        rating: { en: "5.0 ★", ar: "5.0 ★" },
        badge: { en: "Verified Gift", ar: "هدية مؤكدة" },
        quote: {
          en: "Clean presentation, rich flavors without being overly heavy, and reliable timing. Ideal when you want a gift box that looks special.",
          ar: "تقديم مرتب، ونكهات غنية دون ثقل زائد، ودقة في الموعد. خيار مثالي عندما تريد علبة هدية تليق بالمناسبة.",
        },
      },
      {
        name: { en: "Lina Kassis", ar: "لينا قسيس" },
        role: { en: "Event Hosting", ar: "استضافة مناسبة" },
        rating: { en: "5.0 ★", ar: "5.0 ★" },
        badge: { en: "Verified Event", ar: "مناسبة مؤكدة" },
        quote: {
          en: "From assorted trays to patisserie bites, every piece tasted fresh and well-balanced. It immediately became our go-to for hosting.",
          ar: "من الصواني المشكلة إلى قطع الحلويات الصغيرة، كل قطعة كانت طازجة ومتوازنة. أصبحت خيارنا الأول في كل استضافة.",
        },
      },
    ],
  },
  story: {
    eyebrow: { en: "Our Story of Success", ar: "قصتنا في صناعة الحلوى" },
    headingPrefix: { en: "Crafting", ar: "نصنع" },
    headingAccent: { en: "Sweetness", ar: "الحلاوة" },
    headingSuffix: { en: "Together", ar: "معاً" },
    body: {
      en: "Through the shared dedication and teamwork of everyone here, we craft delicious sweets that win people's hearts and deliver an unforgettable taste—this is our story of success. Every piece is made to turn moments with loved ones into lasting memories.",
      ar: "بفضل شغف فريقنا وتعاونه اليومي، نصنع أشهى الحلويات بطعم لا يُنسى يربح قلوب الناس—هذه هي قصتنا. كل قطعة تُحضّر لتجعل لحظاتكم مع من تحبون ذكريات تدوم.",
    },
    cta: { en: "Visit Our Store", ar: "تفضل بزيارتنا" },
    location: { en: "Sweida · Syria", ar: "السويداء · سوريا" },
  },
  footer: {
    products: { en: "Products", ar: "المنتجات" },
    occasions: { en: "Occasions", ar: "المناسبات" },
    story: { en: "Story", ar: "قصتنا" },
    reviews: { en: "Reviews", ar: "الآراء" },
    visit: { en: "Visit", ar: "فروعنا" },
    dailyHospitality: { en: "Daily Hospitality", ar: "ضيافة يومية" },
    freshTraysGifts: {
      en: "Fresh Trays • Gift Boxes",
      ar: "صواني طازجة • علب هدايا",
    },
    rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
    craftedGathering: {
      en: "Crafted for every gathering",
      ar: "صُنعت لكل لمة وضيافة",
    },
    scrollTopAria: { en: "Scroll to top", ar: "العودة للأعلى" },
  },
};

function normalizeKey(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function getByPath(obj, path) {
  if (!obj || !path) return undefined;
  return String(path)
    .split(".")
    .reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === "ar" ? "ar" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }

    const isArabic = lang === "ar";
    document.documentElement.lang = isArabic ? "ar" : "en";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [lang]);

  const isArabic = lang === "ar";

  const t = (enText, arText) => {
    if (typeof enText === "string") {
      const fromPath = getByPath(TRANSLATIONS, enText);
      if (fromPath && typeof fromPath === "object" && ("en" in fromPath || "ar" in fromPath)) {
        return isArabic ? fromPath.ar ?? fromPath.en ?? "" : fromPath.en ?? fromPath.ar ?? "";
      }
    }

    if (enText && typeof enText === "object" && ("en" in enText || "ar" in enText)) {
      return isArabic
        ? arText ?? enText.ar ?? enText.en ?? ""
        : enText.en ?? enText.ar ?? "";
    }

    if (isArabic) {
      if (typeof arText === "string" && arText.trim().length > 0) {
        return arText;
      }
      return enText ?? "";
    }

    return enText ?? arText ?? "";
  };

  const getProductTranslation = (itemName) => {
    const items = TRANSLATIONS.products?.items || {};
    if (!itemName) return null;
    if (items[itemName]) return items[itemName];
    const target = normalizeKey(itemName);
    const match = Object.entries(items).find(([key]) => normalizeKey(key) === target);
    return match ? match[1] : null;
  };

  const getGroupTranslation = (groupId) => {
    const groupsMap = TRANSLATIONS.categories?.groups || {};
    if (!groupId) return null;
    if (groupsMap[groupId]) return groupsMap[groupId];
    const target = normalizeKey(groupId);
    const match = Object.entries(groupsMap).find(([key]) => normalizeKey(key) === target);
    return match ? match[1] : null;
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isArabic,
        setLang,
        t,
        tr: TRANSLATIONS,
        getProductTranslation,
        getGroupTranslation,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return ctx;
}