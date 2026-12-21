(() => {
  "use strict";

  const WHATSAPP_NUMBER = "971566222566";
  const stayId = document.body.getAttribute("data-stay-id") || "marbella-1";

  const stayMedia = {
    "marbella-1": [
      { type: "video", src: "assets/marbella-1/video.mp4", poster: "assets/marbella-1/photo-1.jpg", alt: "Marbella 1 Video" },
      { type: "image", src: "assets/marbella-1/photo-1.jpg", alt: "Marbella 1 Private Pool" },
      { type: "image", src: "assets/marbella-1/photo-2.jpg", alt: "Marbella 1 Outdoor Seating" },
      { type: "image", src: "assets/marbella-1/photo-3.jpg", alt: "Marbella 1 Shaded Kids Area" },
      { type: "image", src: "assets/marbella-1/photo-4.jpg", alt: "Marbella 1 Living Room" },
      { type: "image", src: "assets/marbella-1/photo-5.jpg", alt: "Marbella 1 Pergola Lighting" },
      { type: "image", src: "assets/marbella-1/photo-6.jpg", alt: "Marbella 1 Pool Waterfall" },
      { type: "image", src: "assets/marbella-1/photo-7.jpg", alt: "Marbella 1 Sunken Lounge" },
      { type: "image", src: "assets/marbella-1/photo-8.jpg", alt: "Marbella 1 Pool Deck" },
      { type: "image", src: "assets/marbella-1/photo-9.jpg", alt: "Marbella 1 Play Area" }
    ],
    "marbella-2": [
      { type: "video", src: "assets/marbella-2/video.mp4", poster: "assets/marbella-2/photo-4.jpg", alt: "Marbella 2 Video" },
      { type: "image", src: "assets/marbella-2/photo-4.jpg", alt: "Marbella 2 Private Pool" },
      { type: "image", src: "assets/marbella-2/photo-6.jpg", alt: "Marbella 2 Dining and Kitchen" },
      { type: "image", src: "assets/marbella-2/photo-8.jpg", alt: "Marbella 2 Living Area" },
      { type: "image", src: "assets/marbella-2/photo-1.jpg", alt: "Marbella 2 Bedroom" },
      { type: "image", src: "assets/marbella-2/photo-2.jpg", alt: "Marbella 2 En-suite Bathroom" },
      { type: "image", src: "assets/marbella-2/photo-3.jpg", alt: "Marbella 2 Outdoor Seating" },
      { type: "image", src: "assets/marbella-2/photo-5.jpg", alt: "Marbella 2 Outdoor Shower" },
      { type: "image", src: "assets/marbella-2/photo-7.jpg", alt: "Marbella 2 Stone Feature" },
      { type: "image", src: "assets/marbella-2/photo-9.png", alt: "Marbella 2 Play Area" },
      { type: "image", src: "assets/marbella-2/photo-10.png", alt: "Marbella 2 Spacious Majlis" },
      { type: "image", src: "assets/marbella-2/photo-11.png", alt: "Marbella 2 Preparation Kitchen" }
    ],
    "marbella-3": [
      { type: "video", src: "assets/marbella-3/video.mp4", poster: "assets/marbella-3/photo-1.jpg", alt: "Marbella 3 Video" },
      { type: "image", src: "assets/marbella-3/photo-1.jpg", alt: "Marbella 3 Evening Pool" },
      { type: "image", src: "assets/marbella-3/photo-2.jpg", alt: "Marbella 3 Pool Waterfall" },
      { type: "image", src: "assets/marbella-3/photo-3.jpg", alt: "Marbella 3 Evening Majlis" },
      { type: "image", src: "assets/marbella-3/photo-4.jpg", alt: "Marbella 3 Sunset Pool" },
      { type: "image", src: "assets/marbella-2/photo-4.jpg", alt: "Marbella 3 Private Pool" },
      { type: "image", src: "assets/marbella-2/photo-6.jpg", alt: "Marbella 3 Dining and Kitchen" },
      { type: "image", src: "assets/marbella-2/photo-8.jpg", alt: "Marbella 3 Living Area" },
      { type: "image", src: "assets/marbella-2/photo-1.jpg", alt: "Marbella 3 Bedroom" },
      { type: "image", src: "assets/marbella-2/photo-2.jpg", alt: "Marbella 3 En-suite Bathroom" },
      { type: "image", src: "assets/marbella-2/photo-3.jpg", alt: "Marbella 3 Outdoor Seating" },
      { type: "image", src: "assets/marbella-2/photo-5.jpg", alt: "Marbella 3 Outdoor Shower" },
      { type: "image", src: "assets/marbella-2/photo-7.jpg", alt: "Marbella 3 Stone Feature" },
      { type: "image", src: "assets/marbella-2/photo-9.png", alt: "Marbella 3 Play Area" },
      { type: "image", src: "assets/marbella-2/photo-10.png", alt: "Marbella 3 Spacious Majlis" },
      { type: "image", src: "assets/marbella-2/photo-11.png", alt: "Marbella 3 Preparation Kitchen" }
    ]
  };

  const stayData = {
    "marbella-1": {
      en: {
        name: "Marbella 1",
        pageTitle: "Marbella 1 | Marbella Resort Al Ain",
        location: "Al Ain, Al Dhahirah Area / Al Wagan Road",
        capacity: "Up to 30 guests",
        features: [
          "4 bedrooms, each with a private bathroom",
          "Spacious living room with sofas, dining table, and preparation kitchen",
          "Ground-floor lounge with large-screen TV",
          "3 outdoor seating areas, children's play area, BBQ station, and mist cooling",
          "Private swimming pool with gradual depth (1.25 m to 1.85 m)",
          "Poolside bathroom, changing room, and outdoor shower",
          "Fully equipped outdoor kitchen and private parking"
        ],
        rates: [
          { group: "Weekdays", label: "Day Use (No Overnight)", price: "AED 1,500" },
          { group: "Weekdays", label: "Overnight Stay", price: "AED 1,800" },
          { group: "Weekdays", label: "Two Weekdays (2 Nights)", price: "AED 3,240" },
          { group: "Weekends (Fri - Sat)", label: "Day Use (No Overnight)", price: "AED 1,800" },
          { group: "Weekends (Fri - Sat)", label: "Overnight Stay", price: "AED 2,100" },
          { group: "Weekends (Fri - Sat)", label: "Two-Night Weekend", price: "AED 3,750" },
          { group: "Events and Parties", label: "Private Event Booking", price: "AED 3,000" }
        ],
        packages: [
          { value: "Weekday Day Use (AED 1,500)", label: "Weekday Day Use (AED 1,500)" },
          { value: "Weekday Overnight (AED 1,800)", label: "Weekday Overnight (AED 1,800)" },
          { value: "Two Weekdays (AED 3,240)", label: "Two Weekdays (AED 3,240)" },
          { value: "Weekend Day Use (AED 1,800)", label: "Weekend Day Use (AED 1,800)" },
          { value: "Weekend Overnight (AED 2,100)", label: "Weekend Overnight (AED 2,100)" },
          { value: "Two-Night Weekend (AED 3,750)", label: "Two-Night Weekend (AED 3,750)" },
          { value: "Events and Parties (AED 3,000)", label: "Events and Parties (AED 3,000)" }
        ]
      },
      ar: {
        name: "ماربيلا 1",
        pageTitle: "ماربيلا 1 | استراحات ماربيلا العين",
        location: "العين، منطقة الظاهرة / طريق الوقن",
        capacity: "حتى 30 ضيف",
        features: [
          "4 غرف نوم، كل غرفة بحمام خاص",
          "صالة بكنبات وطاولة طعام ومطبخ تحضيري",
          "صالة أرضية مع تلفاز بشاشة كبيرة",
          "3 جلسات خارجية وألعاب أطفال ومحطة شواء ونظام رذاذ",
          "مسبح خاص بعمق تدريجي (125 إلى 185 سم)",
          "حمام خاص للمسبح وغرفة تبديل ملابس وشاور خارجي",
          "مطبخ خارجي مجهز بالكامل ومدخل ومواقف خاصة"
        ],
        rates: [
          { group: "أيام الأسبوع", label: "بدون مبيت", price: "1,500 درهم" },
          { group: "أيام الأسبوع", label: "مع مبيت", price: "1,800 درهم" },
          { group: "أيام الأسبوع", label: "حجز يومين أيام الأسبوع", price: "3,240 درهم" },
          { group: "الويكند (الجمعة - السبت)", label: "بدون مبيت", price: "1,800 درهم" },
          { group: "الويكند (الجمعة - السبت)", label: "مع مبيت", price: "2,100 درهم" },
          { group: "الويكند (الجمعة - السبت)", label: "حجز يومين الويكند", price: "3,750 درهم" },
          { group: "الحفلات والمناسبات", label: "حجز مناسبات وحفلات", price: "3,000 درهم" }
        ],
        packages: [
          { value: "أيام الأسبوع بدون مبيت (1,500 درهم)", label: "أيام الأسبوع بدون مبيت (1,500 درهم)" },
          { value: "أيام الأسبوع مع مبيت (1,800 درهم)", label: "أيام الأسبوع مع مبيت (1,800 درهم)" },
          { value: "حجز يومين أيام الأسبوع (3,240 درهم)", label: "حجز يومين أيام الأسبوع (3,240 درهم)" },
          { value: "الويكند بدون مبيت (1,800 درهم)", label: "الويكند بدون مبيت (1,800 درهم)" },
          { value: "الويكند مع مبيت (2,100 درهم)", label: "الويكند مع مبيت (2,100 درهم)" },
          { value: "حجز يومين الويكند (3,750 درهم)", label: "حجز يومين الويكند (3,750 درهم)" },
          { value: "الحفلات والمناسبات (3,000 درهم)", label: "الحفلات والمناسبات (3,000 درهم)" }
        ]
      }
    },
    "marbella-2": {
      en: {
        name: "Marbella 2",
        pageTitle: "Marbella 2 | Marbella Resort Al Ain",
        location: "Al Ain, Al Dhahirah Area / Al Wagan Road",
        capacity: "Up to 30 guests",
        features: [
          "2 bedrooms, each with a private en-suite bathroom",
          "Spacious living room (5 x 15 m)",
          "Preparation kitchen",
          "2 outdoor seating areas and BBQ station",
          "Private men's majlis with separate entrance",
          "Private swimming pool (1.5 m depth)",
          "Children's play area and outdoor shower"
        ],
        rates: [
          { group: "Weekdays", label: "Day Use (No Overnight)", price: "AED 1,200" },
          { group: "Weekdays", label: "Overnight Stay", price: "AED 1,600" },
          { group: "Weekends (Fri - Sat)", label: "Day Use (No Overnight)", price: "AED 1,500" },
          { group: "Weekends (Fri - Sat)", label: "Overnight Stay", price: "AED 1,900" }
        ],
        packages: [
          { value: "Weekday Day Use (AED 1,200)", label: "Weekday Day Use (AED 1,200)" },
          { value: "Weekday Overnight (AED 1,600)", label: "Weekday Overnight (AED 1,600)" },
          { value: "Weekend Day Use (AED 1,500)", label: "Weekend Day Use (AED 1,500)" },
          { value: "Weekend Overnight (AED 1,900)", label: "Weekend Overnight (AED 1,900)" }
        ]
      },
      ar: {
        name: "ماربيلا 2",
        pageTitle: "ماربيلا 2 | استراحات ماربيلا العين",
        location: "العين، منطقة الظاهرة / طريق الوقن",
        capacity: "حتى 30 ضيف",
        features: [
          "غرفتا نوم، كل غرفة بحمام خاص",
          "صالة كبيرة (5 × 15 متر)",
          "مطبخ تحضيري",
          "جلستان خارجيتان ومحطة شواء",
          "مجلس للرجال بمدخل منفصل",
          "مسبح خاص بعمق 150 سم",
          "منطقة لعب للأطفال وشاور خارجي"
        ],
        rates: [
          { group: "أيام الأسبوع", label: "بدون مبيت", price: "1,200 درهم" },
          { group: "أيام الأسبوع", label: "مع مبيت", price: "1,600 درهم" },
          { group: "الويكند (الجمعة - السبت)", label: "بدون مبيت", price: "1,500 درهم" },
          { group: "الويكند (الجمعة - السبت)", label: "مع مبيت", price: "1,900 درهم" }
        ],
        packages: [
          { value: "أيام الأسبوع بدون مبيت (1,200 درهم)", label: "أيام الأسبوع بدون مبيت (1,200 درهم)" },
          { value: "أيام الأسبوع مع مبيت (1,600 درهم)", label: "أيام الأسبوع مع مبيت (1,600 درهم)" },
          { value: "الويكند بدون مبيت (1,500 درهم)", label: "الويكند بدون مبيت (1,500 درهم)" },
          { value: "الويكند مع مبيت (1,900 درهم)", label: "الويكند مع مبيت (1,900 درهم)" }
        ]
      }
    },
    "marbella-3": {
      en: {
        name: "Marbella 3",
        pageTitle: "Marbella 3 | Marbella Resort Al Ain",
        location: "Al Ain, Al Dhahirah Area / Al Wagan Road",
        capacity: "Up to 30 guests",
        features: [
          "2 bedrooms, each with a private en-suite bathroom",
          "Spacious living room (5 x 15 m)",
          "Preparation kitchen",
          "2 outdoor seating areas and BBQ station",
          "Private men's majlis with separate entrance",
          "Private swimming pool (1.5 m depth)",
          "Children's play area and outdoor shower"
        ],
        rates: [
          { group: "Weekdays", label: "Day Use (No Overnight)", price: "AED 1,200" },
          { group: "Weekdays", label: "Overnight Stay", price: "AED 1,600" },
          { group: "Weekends (Fri - Sat)", label: "Day Use (No Overnight)", price: "AED 1,500" },
          { group: "Weekends (Fri - Sat)", label: "Overnight Stay", price: "AED 1,900" }
        ],
        packages: [
          { value: "Weekday Day Use (AED 1,200)", label: "Weekday Day Use (AED 1,200)" },
          { value: "Weekday Overnight (AED 1,600)", label: "Weekday Overnight (AED 1,600)" },
          { value: "Weekend Day Use (AED 1,500)", label: "Weekend Day Use (AED 1,500)" },
          { value: "Weekend Overnight (AED 1,900)", label: "Weekend Overnight (AED 1,900)" }
        ]
      },
      ar: {
        name: "ماربيلا 3",
        pageTitle: "ماربيلا 3 | استراحات ماربيلا العين",
        location: "العين، منطقة الظاهرة / طريق الوقن",
        capacity: "حتى 30 ضيف",
        features: [
          "غرفتا نوم، كل غرفة بحمام خاص",
          "صالة كبيرة (5 × 15 متر)",
          "مطبخ تحضيري",
          "جلستان خارجيتان ومحطة شواء",
          "مجلس للرجال بمدخل منفصل",
          "مسبح خاص بعمق 150 سم",
          "منطقة لعب للأطفال وشاور خارجي"
        ],
        rates: [
          { group: "أيام الأسبوع", label: "بدون مبيت", price: "1,200 درهم" },
          { group: "أيام الأسبوع", label: "مع مبيت", price: "1,600 درهم" },
          { group: "الويكند (الجمعة - السبت)", label: "بدون مبيت", price: "1,500 درهم" },
          { group: "الويكند (الجمعة - السبت)", label: "مع مبيت", price: "1,900 درهم" }
        ],
        packages: [
          { value: "أيام الأسبوع بدون مبيت (1,200 درهم)", label: "أيام الأسبوع بدون مبيت (1,200 درهم)" },
          { value: "أيام الأسبوع مع مبيت (1,600 درهم)", label: "أيام الأسبوع مع مبيت (1,600 درهم)" },
          { value: "الويكند بدون مبيت (1,500 درهم)", label: "الويكند بدون مبيت (1,500 درهم)" },
          { value: "الويكند مع مبيت (1,900 درهم)", label: "الويكند مع مبيت (1,900 درهم)" }
        ]
      }
    }
  };

  const uiText = {
    en: {
      brandName: "Marbella Resort",
      navHome: "Home",
      navDetails: "Details",
      navPrices: "Prices",
      navBook: "Reserve",
      backHome: "All Stays",
      noticesBtn: "Important Notices",
      detailsTitle: "Details",
      pricesTitle: "Prices",
      bookingTitle: "Check Availability and Book",
      labelPackage: "Booking Type",
      labelCheckIn: "Check-in Date",
      labelCheckOut: "Check-out Date",
      labelGuests: "Guests (Max 30)",
      submitBooking: "Confirm via WhatsApp",
      modalTitle: "Important Notices",
      modalClose: "Close",
      notices: [
        { title: "Check-in", value: "3:00 PM" },
        { title: "Overnight Check-out", value: "11:00 AM to 11:30 AM" },
        { title: "Day Use Check-out (No Overnight)", value: "3:00 AM" },
        { title: "Refundable Security Deposit", value: "AED 500" },
        { title: "Maximum Capacity", value: "30 guests maximum to protect the property from damage" },
        { title: "Property Policy", value: "Any damages or exceeding the maximum guest limit will be deducted from the security deposit" }
      ],
      footerPlace: "Al Ain, Abu Dhabi",
      footerLicense: "Licensed by DCT Abu Dhabi",
      footerCopy: "© 2026 Marbella Resort",
      waAria: "Chat on WhatsApp",
      errDatesRequired: "Please select check-in and check-out dates.",
      errDateOrder: "Check-out date must be on or after check-in date.",
      errGuests: "Please enter between 1 and 30 guests.",
      waGreeting: "Hello Marbella Resort, I would like to check availability and reserve:",
      waStay: "Villa",
      waPackage: "Option",
      waCheckIn: "Check-in",
      waCheckOut: "Check-out",
      waGuests: "Guests"
    },
    ar: {
      brandName: "استراحات ماربيلا",
      navHome: "الرئيسية",
      navDetails: "التفاصيل",
      navPrices: "الأسعار",
      navBook: "احجز الآن",
      backHome: "جميع الاستراحات",
      noticesBtn: "التنبيهات والشروط",
      detailsTitle: "التفاصيل",
      pricesTitle: "الأسعار",
      bookingTitle: "التواريخ المتاحة والحجز",
      labelPackage: "نوع الحجز",
      labelCheckIn: "تاريخ الدخول",
      labelCheckOut: "تاريخ الخروج",
      labelGuests: "عدد الضيوف (الحد الأقصى 30)",
      submitBooking: "تأكيد عبر واتساب",
      modalTitle: "التنبيهات والشروط",
      modalClose: "إغلاق",
      notices: [
        { title: "وقت الدخول", value: "3:00 مساء" },
        { title: "وقت الخروج مع مبيت", value: "11:00 إلى 11:30 صباحا" },
        { title: "وقت الخروج بدون مبيت", value: "3:00 صباحا" },
        { title: "تأمين مسترد", value: "500 درهم" },
        { title: "الحد الأقصى للضيوف", value: "لا يتجاوز العدد 30 شخص تحسبا للأضرار" },
        { title: "سياسة الأضرار", value: "أي أضرار أو تجاوز الحد الأقصى للضيوف يتم خصمها من مبلغ التأمين" }
      ],
      footerPlace: "العين، أبوظبي",
      footerLicense: "مرخص من دائرة الثقافة والسياحة أبوظبي",
      footerCopy: "© 2026 استراحات ماربيلا",
      waAria: "تواصل عبر واتساب",
      errDatesRequired: "يرجى اختيار تاريخ الدخول وتاريخ الخروج.",
      errDateOrder: "يجب أن يكون تاريخ الخروج في نفس يوم الدخول أو بعده.",
      errGuests: "يرجى إدخال عدد ضيوف بين 1 و 30.",
      waGreeting: "مرحبا استراحات ماربيلا، أرغب في الاستفسار عن التوفر والحجز:",
      waStay: "الاستراحة",
      waPackage: "نوع الحجز",
      waCheckIn: "تاريخ الدخول",
      waCheckOut: "تاريخ الخروج",
      waGuests: "عدد الضيوف"
    }
  };

  let currentLang = "en";

  const htmlEl = document.documentElement;
  const bodyEl = document.body;
  const navbar = document.getElementById("navbar");
  const langButtons = document.querySelectorAll("[data-lang]");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const stayTitleEl = document.getElementById("stayTitle");
  const stayLocationEl = document.getElementById("stayLocation");
  const stayCapacityEl = document.getElementById("stayCapacity");
  const featuresListEl = document.getElementById("featuresList");
  const ratesGridEl = document.getElementById("ratesGrid");
  const packageSelect = document.getElementById("packageSelect");

  const noticesOpenBtn = document.getElementById("noticesOpenBtn");
  const noticesModal = document.getElementById("noticesModal");
  const noticesCloseBtn = document.getElementById("noticesCloseBtn");
  const noticesListEl = document.getElementById("noticesList");

  const bookingForm = document.getElementById("stayBookingForm");
  const checkInInput = document.getElementById("checkIn");
  const checkOutInput = document.getElementById("checkOut");
  const guestsInput = document.getElementById("guests");
  const guestsMinus = document.getElementById("guestsMinus");
  const guestsPlus = document.getElementById("guestsPlus");
  const formError = document.getElementById("formError");

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("marbella_lang");
      if (saved === "ar" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("marbella_lang", lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  function renderStayContent(lang) {
    const stay = (stayData[stayId] || stayData["marbella-1"])[lang];
    const ui = uiText[lang] || uiText.en;

    document.title = stay.pageTitle;
    if (stayTitleEl) stayTitleEl.textContent = (stayData[stayId] || stayData["marbella-1"]).en.name;
    if (stayLocationEl) stayLocationEl.textContent = stay.location;
    if (stayCapacityEl) stayCapacityEl.textContent = stay.capacity;

    if (featuresListEl) {
      featuresListEl.innerHTML = "";
      stay.features.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        featuresListEl.appendChild(li);
      });
    }

    if (ratesGridEl) {
      ratesGridEl.innerHTML = "";
      stay.rates.forEach((rate) => {
        const card = document.createElement("div");
        card.className = "rate-card";

        const groupEl = document.createElement("span");
        groupEl.className = "rate-group";
        groupEl.textContent = rate.group;

        const labelEl = document.createElement("span");
        labelEl.className = "rate-label";
        labelEl.textContent = rate.label;

        const priceEl = document.createElement("strong");
        priceEl.className = "rate-price";
        priceEl.textContent = rate.price;

        card.appendChild(groupEl);
        card.appendChild(labelEl);
        card.appendChild(priceEl);
        ratesGridEl.appendChild(card);
      });
    }

    if (packageSelect) {
      const prevIdx = packageSelect.selectedIndex >= 0 ? packageSelect.selectedIndex : 0;
      packageSelect.innerHTML = "";
      stay.packages.forEach((pkg) => {
        const opt = document.createElement("option");
        opt.value = pkg.value;
        opt.textContent = pkg.label;
        packageSelect.appendChild(opt);
      });
      packageSelect.selectedIndex = Math.min(prevIdx, stay.packages.length - 1);
    }

    if (noticesListEl) {
      noticesListEl.innerHTML = "";
      ui.notices.forEach((item) => {
        const li = document.createElement("li");
        li.className = "notice-item";

        const titleEl = document.createElement("strong");
        titleEl.className = "notice-item-title";
        titleEl.textContent = item.title;

        const valueEl = document.createElement("span");
        valueEl.className = "notice-item-value";
        valueEl.textContent = item.value;

        li.appendChild(titleEl);
        li.appendChild(valueEl);
        noticesListEl.appendChild(li);
      });
    }
  }

  function applyLanguage(lang, animate) {
    const ui = uiText[lang] || uiText.en;
    currentLang = lang;

    const updateDom = () => {
      htmlEl.lang = lang;
      htmlEl.dir = lang === "ar" ? "rtl" : "ltr";

      langButtons.forEach((btn) => {
        const isActive = btn.getAttribute("data-lang") === lang;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key && ui[key]) {
          el.textContent = ui[key];
        }
      });

      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria");
        if (key && ui[key]) {
          el.setAttribute("aria-label", ui[key]);
        }
      });

      renderStayContent(lang);
      if (formError) formError.textContent = "";
    };

    if (animate) {
      bodyEl.classList.add("lang-switching");
      window.setTimeout(() => {
        updateDom();
        bodyEl.classList.remove("lang-switching");
      }, 140);
    } else {
      updateDom();
    }

    saveLang(lang);
  }

  // Language buttons
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  });

  // Full-screen glass mobile menu
  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    bodyEl.classList.toggle("menu-open", open);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768 && mobileMenu.classList.contains("is-open")) {
        setMobileMenu(false);
      }
    });
  }

  // Notices Modal
  function setNoticesModal(open) {
    if (!noticesModal) return;
    noticesModal.classList.toggle("is-open", open);
    noticesModal.setAttribute("aria-hidden", String(!open));
    bodyEl.classList.toggle("menu-open", open);
  }

  if (noticesOpenBtn && noticesModal) {
    noticesOpenBtn.addEventListener("click", () => setNoticesModal(true));
  }

  if (noticesCloseBtn && noticesModal) {
    noticesCloseBtn.addEventListener("click", () => setNoticesModal(false));
  }

  if (noticesModal) {
    noticesModal.addEventListener("click", (event) => {
      if (event.target === noticesModal) setNoticesModal(false);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (noticesModal && noticesModal.classList.contains("is-open")) {
        setNoticesModal(false);
      } else if (mobileMenu && mobileMenu.classList.contains("is-open")) {
        setMobileMenu(false);
      }
    }
  });

  // Navbar scroll shadow
  function handleScroll() {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Dates setup
  function formatDateISO(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  if (checkInInput && checkOutInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(today.getDate() + 2);

    const todayStr = formatDateISO(today);
    checkInInput.min = todayStr;
    checkOutInput.min = todayStr;
    checkInInput.value = formatDateISO(tomorrow);
    checkOutInput.value = formatDateISO(dayAfter);

    checkInInput.addEventListener("change", () => {
      if (!checkInInput.value) return;
      checkOutInput.min = checkInInput.value;
      if (!checkOutInput.value || checkOutInput.value < checkInInput.value) {
        checkOutInput.value = checkInInput.value;
      }
      if (formError) formError.textContent = "";
    });

    checkOutInput.addEventListener("change", () => {
      if (formError) formError.textContent = "";
    });
  }

  // Guests stepper (max 30)
  function adjustGuests(delta) {
    if (!guestsInput) return;
    const min = Number(guestsInput.min) || 1;
    const max = Number(guestsInput.max) || 30;
    const current = parseInt(guestsInput.value, 10) || min;
    const next = Math.min(max, Math.max(min, current + delta));
    guestsInput.value = String(next);
  }

  if (guestsMinus) guestsMinus.addEventListener("click", () => adjustGuests(-1));
  if (guestsPlus) guestsPlus.addEventListener("click", () => adjustGuests(1));

  // WhatsApp reservation submit
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const ui = uiText[currentLang] || uiText.en;
      const stay = (stayData[stayId] || stayData["marbella-1"])[currentLang];

      const checkIn = checkInInput ? checkInInput.value : "";
      const checkOut = checkOutInput ? checkOutInput.value : "";
      const guests = guestsInput ? parseInt(guestsInput.value, 10) : 0;
      const pkg = packageSelect ? packageSelect.value : "";

      if (!checkIn || !checkOut) {
        if (formError) formError.textContent = ui.errDatesRequired;
        return;
      }

      if (checkOut < checkIn) {
        if (formError) formError.textContent = ui.errDateOrder;
        return;
      }

      if (!guests || guests < 1 || guests > 30) {
        if (formError) formError.textContent = ui.errGuests;
        return;
      }

      if (formError) formError.textContent = "";

      const lines = [
        ui.waGreeting,
        `${ui.waStay}: ${stay.name}`,
        `${ui.waPackage}: ${pkg}`,
        `${ui.waCheckIn}: ${checkIn}`,
        `${ui.waCheckOut}: ${checkOut}`,
        `${ui.waGuests}: ${guests}`
      ];

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  // Professional Media Stage + Horizontal Thumbnail Strip
  const mediaItems = stayMedia[stayId] || stayMedia["marbella-1"];
  const stageVideo = document.getElementById("stageVideo");
  const stageImg = document.getElementById("stageImg");
  const mediaCounter = document.getElementById("mediaCounter");
  const mediaThumbs = document.getElementById("mediaThumbs");
  const mediaPrev = document.getElementById("mediaPrev");
  const mediaNext = document.getElementById("mediaNext");
  const mediaStage = document.getElementById("mediaStage");
  let activeMediaIndex = 0;

  function renderActiveMedia(index, shouldScrollThumb) {
    if (!mediaItems.length) return;
    activeMediaIndex = (index + mediaItems.length) % mediaItems.length;
    const item = mediaItems[activeMediaIndex];

    if (item.type === "video") {
      if (stageImg) stageImg.hidden = true;
      if (stageVideo) {
        stageVideo.hidden = false;
        if (stageVideo.getAttribute("data-src") !== item.src) {
          stageVideo.src = item.src;
          stageVideo.poster = item.poster || "";
          stageVideo.setAttribute("data-src", item.src);
          stageVideo.load();
        }
      }
    } else {
      if (stageVideo) {
        stageVideo.pause();
        stageVideo.hidden = true;
      }
      if (stageImg) {
        stageImg.classList.add("is-fading");
        stageImg.hidden = false;
        stageImg.src = item.src;
        stageImg.alt = item.alt;
        window.requestAnimationFrame(() => {
          stageImg.classList.remove("is-fading");
        });
      }
    }

    if (mediaCounter) {
      mediaCounter.textContent = `${activeMediaIndex + 1} / ${mediaItems.length}`;
    }

    if (mediaThumbs) {
      const buttons = mediaThumbs.querySelectorAll(".media-thumb");
      buttons.forEach((btn, idx) => {
        const isActive = idx === activeMediaIndex;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
        if (isActive && shouldScrollThumb) {
          const targetLeft = btn.offsetLeft - (mediaThumbs.clientWidth / 2) + (btn.clientWidth / 2);
          mediaThumbs.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
        }
      });
    }
  }

  if (mediaThumbs && mediaItems.length > 0) {
    mediaThumbs.innerHTML = "";
    mediaItems.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "media-thumb" + (idx === 0 ? " is-active" : "");
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.setAttribute("aria-label", item.alt);

      const thumbImg = document.createElement("img");
      thumbImg.src = item.type === "video" ? item.poster : item.src;
      thumbImg.alt = item.alt;
      thumbImg.loading = "lazy";
      btn.appendChild(thumbImg);

      if (item.type === "video") {
        const badge = document.createElement("span");
        badge.className = "media-thumb-play";
        badge.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#FFFFFF" d="M8 5v14l11-7z"/></svg>';
        btn.appendChild(badge);
      }

      btn.addEventListener("click", () => renderActiveMedia(idx, true));
      mediaThumbs.appendChild(btn);
    });

    if (mediaPrev) {
      mediaPrev.addEventListener("click", () => renderActiveMedia(activeMediaIndex - 1, true));
    }

    if (mediaNext) {
      mediaNext.addEventListener("click", () => renderActiveMedia(activeMediaIndex + 1, true));
    }

    document.addEventListener("keydown", (event) => {
      if (noticesModal && noticesModal.classList.contains("is-open")) return;
      if (event.key === "ArrowRight") renderActiveMedia(activeMediaIndex + 1, true);
      if (event.key === "ArrowLeft") renderActiveMedia(activeMediaIndex - 1, true);
    });

    if (mediaStage) {
      let touchStartX = 0;
      mediaStage.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      mediaStage.addEventListener("touchend", (e) => {
        const deltaX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 45) {
          if (deltaX < 0) renderActiveMedia(activeMediaIndex + 1, true);
          else renderActiveMedia(activeMediaIndex - 1, true);
        }
      }, { passive: true });
    }

    renderActiveMedia(0, false);
  }

  // Scroll reveal observer
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  applyLanguage(getSavedLang(), false);
})();
