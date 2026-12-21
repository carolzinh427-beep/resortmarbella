(() => {
  "use strict";

  const WHATSAPP_NUMBER = "971566222566";

  const translations = {
    en: {
      pageTitle: "Marbella Resort | Al Ain, Abu Dhabi",
      pageDescription: "Marbella Resort in Al Ain, Abu Dhabi. Three private resorts with private pools, living areas, and event space.",
      brandName: "Marbella Resort",
      navStays: "Our Stays",
      navBook: "Reserve",
      navGallery: "Gallery",
      navSocial: "Platforms",
      navLocation: "Location",
      langButton: "العربية",
      heroTitle: "Marbella Resort",
      heroBook: "Book",
      heroLocation: "Location",
      staysTitle: "Our Stays",
      stay1Name: "Marbella 1",
      stay2Name: "Marbella 2",
      stay3Name: "Marbella 3",
      featPool: "Private Pools",
      featLiving: "Living Areas",
      featEvents: "Event Space",
      selectStay: "Reserve",
      licenseNote: "Licensed by the Department of Culture and Tourism, Abu Dhabi, Al Ain",
      bookingTitle: "Make a Reservation",
      labelStay: "Select Stay",
      labelCheckIn: "Check-in Date",
      labelCheckOut: "Check-out Date",
      labelGuests: "Guests",
      submitBooking: "Book via WhatsApp",
      galleryTitle: "Gallery",
      reviewsTitle: "What Our Guests Say",
      reviewGuest: "Verified Guest",
      review1: "The place is truly beautiful, spacious, and comfortable. The seating areas, hospitality, cleanliness, and organization are unmatched. We will definitely come back.",
      review2: "Thank you for such a wonderful chalet. Everyone keeps asking about it.",
      review3: "Thank you so much for everything. We will certainly be returning guests.",
      review4: "One of the finest and most elegant resorts I have ever visited. The organization, decor, and hospitality are exceptional. Everything exceeded expectations.",
      review5: "The place is really nice and we really enjoyed staying the night. Many thanks for helping whenever we had questions, and thank you for the thoughtful welcome.",
      socialTitle: "Follow and Book",
      btnAirbnb: "Airbnb",
      btnInstagram: "Instagram",
      locationTitle: "Location",
      btnMaps: "Open in Google Maps",
      footerPlace: "Al Ain, Abu Dhabi",
      footerLicense: "Licensed by DCT Abu Dhabi",
      footerCopy: "© 2026 Marbella Resort",
      waAria: "Chat on WhatsApp",
      errDatesRequired: "Please select check-in and check-out dates.",
      errDateOrder: "Check-out date must be after check-in date.",
      errGuests: "Please enter a valid number of guests.",
      waGreeting: "Hello Marbella Resort, I would like to request a reservation:",
      waStay: "Stay",
      waCheckIn: "Check-in",
      waCheckOut: "Check-out",
      waGuests: "Guests"
    },
    ar: {
      pageTitle: "استراحات ماربيلا | العين، أبوظبي",
      pageDescription: "استراحات ماربيلا في العين، أبوظبي. ثلاث استراحات خاصة بمسابح خاصة ومجالس ومساحة للمناسبات.",
      brandName: "استراحات ماربيلا",
      navStays: "استراحاتنا",
      navBook: "احجز إقامتك",
      navGallery: "معرض الصور",
      navSocial: "تابعنا واحجز",
      navLocation: "الموقع",
      langButton: "English",
      heroTitle: "استراحات ماربيلا",
      heroBook: "احجز",
      heroLocation: "الموقع",
      staysTitle: "استراحاتنا",
      stay1Name: "ماربيلا 1",
      stay2Name: "ماربيلا 2",
      stay3Name: "ماربيلا 3",
      featPool: "مسابح خاصة",
      featLiving: "مجالس ومناطق جلوس",
      featEvents: "مساحة للمناسبات",
      selectStay: "احجز",
      licenseNote: "مرخصة من دائرة الثقافة والسياحة، أبوظبي، العين",
      bookingTitle: "احجز إقامتك",
      labelStay: "اختر الاستراحة",
      labelCheckIn: "تاريخ الدخول",
      labelCheckOut: "تاريخ الخروج",
      labelGuests: "عدد الضيوف",
      submitBooking: "احجز عبر واتساب",
      galleryTitle: "معرض الصور",
      reviewsTitle: "آراء ضيوفنا",
      reviewGuest: "ضيف ماربيلا",
      review1: "صراحة المكان جدا جميل وشرح ومريح، والجلسات والضيافة ولا أروع، غير النظافة والترتيب. لفينا مزارع كثير بس ما شاء الله مزرعتكم غير وأكيد رح نعيدها.",
      review2: "جزاك الله خير على الشاليه الأكثر من رائع، والكل يسأل عنه.",
      review3: "مشكور وجزاك الله خير يا خوي، وإن شاء الله رح نكون زبائن دائمين عندك.",
      review4: "من أحلى وأرقى المزارع اللي رحتها في حياتي، الترتيب والتنظيم والديكور يفتح النفس، وتعامل أكثر من رائع. كل شيء كان أجمل مما تخيلت.",
      review5: "المكان جميل جدا واستمتعنا كثيرا بالمبيت. شكرا جزيلا على المساعدة الدائمة وعلى الضيافة اللطيفة.",
      socialTitle: "تابعنا واحجز",
      btnAirbnb: "Airbnb",
      btnInstagram: "Instagram",
      locationTitle: "الموقع",
      btnMaps: "افتح في خرائط جوجل",
      footerPlace: "العين، أبوظبي",
      footerLicense: "مرخص من دائرة الثقافة والسياحة أبوظبي",
      footerCopy: "© 2026 استراحات ماربيلا",
      waAria: "تواصل عبر واتساب",
      errDatesRequired: "يرجى اختيار تاريخ الدخول وتاريخ الخروج.",
      errDateOrder: "يجب أن يكون تاريخ الخروج بعد تاريخ الدخول.",
      errGuests: "يرجى إدخال عدد ضيوف صحيح.",
      waGreeting: "مرحبا استراحات ماربيلا، أرغب في طلب حجز:",
      waStay: "الاستراحة",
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
  const bookingForm = document.getElementById("bookingForm");
  const staySelect = document.getElementById("staySelect");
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
      // Ignore storage errors in private browsing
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

  function applyLanguage(lang, animate) {
    const dict = translations[lang] || translations.en;
    currentLang = lang;

    const updateDom = () => {
      htmlEl.lang = lang;
      htmlEl.dir = lang === "ar" ? "rtl" : "ltr";
      document.title = dict.pageTitle;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", dict.pageDescription);

      langButtons.forEach((btn) => {
        const isActive = btn.getAttribute("data-lang") === lang;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key && dict[key]) {
          el.textContent = dict[key];
        }
      });

      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria");
        if (key && dict[key]) {
          el.setAttribute("aria-label", dict[key]);
        }
      });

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

  // Language switcher (EN / العربية)
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  });

  // Full-screen glass mobile menu toggle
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

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMobileMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768 && mobileMenu.classList.contains("is-open")) {
        setMobileMenu(false);
      }
    });
  }

  // Navbar scroll shadow
  function handleScroll() {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Select stay from cards -> prefill form and scroll to booking
  document.querySelectorAll("[data-select-stay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stayValue = btn.getAttribute("data-select-stay");
      if (staySelect && stayValue) {
        staySelect.value = stayValue;
      }
      const bookingSection = document.getElementById("booking");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Date defaults and constraints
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
    checkOutInput.min = formatDateISO(tomorrow);

    checkInInput.value = formatDateISO(tomorrow);
    checkOutInput.value = formatDateISO(dayAfter);

    checkInInput.addEventListener("change", () => {
      if (!checkInInput.value) return;
      const inDate = new Date(checkInInput.value + "T00:00:00");
      const nextDay = new Date(inDate);
      nextDay.setDate(inDate.getDate() + 1);
      const nextDayStr = formatDateISO(nextDay);
      checkOutInput.min = nextDayStr;
      if (!checkOutInput.value || checkOutInput.value <= checkInInput.value) {
        checkOutInput.value = nextDayStr;
      }
      if (formError) formError.textContent = "";
    });

    checkOutInput.addEventListener("change", () => {
      if (formError) formError.textContent = "";
    });
  }

  // Guests stepper
  function adjustGuests(delta) {
    if (!guestsInput) return;
    const min = Number(guestsInput.min) || 1;
    const max = Number(guestsInput.max) || 50;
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
      const dict = translations[currentLang] || translations.en;

      const checkIn = checkInInput ? checkInInput.value : "";
      const checkOut = checkOutInput ? checkOutInput.value : "";
      const guests = guestsInput ? parseInt(guestsInput.value, 10) : 0;

      if (!checkIn || !checkOut) {
        if (formError) formError.textContent = dict.errDatesRequired;
        return;
      }

      if (checkOut <= checkIn) {
        if (formError) formError.textContent = dict.errDateOrder;
        return;
      }

      if (!guests || guests < 1) {
        if (formError) formError.textContent = dict.errGuests;
        return;
      }

      if (formError) formError.textContent = "";

      const selectedOption = staySelect ? staySelect.options[staySelect.selectedIndex] : null;
      const stayLabel = selectedOption ? selectedOption.textContent : "Marbella 1";

      const messageLines = [
        dict.waGreeting,
        `${dict.waStay}: ${stayLabel}`,
        `${dict.waCheckIn}: ${checkIn}`,
        `${dict.waCheckOut}: ${checkOut}`,
        `${dict.waGuests}: ${guests}`
      ];

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageLines.join("\n"))}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  // Playful 2x2 auto-rotating gallery (every 2 seconds)
  const galleryPhotos = [
    { src: "assets/gallery-1.jpg", alt: "Marbella Resort Pool" },
    { src: "assets/gallery-2.jpg", alt: "Marbella Resort Night Arch" },
    { src: "assets/gallery-3.jpg", alt: "Marbella Resort Arabian Horse" },
    { src: "assets/gallery-4.jpg", alt: "Marbella Resort Amenities" },
    { src: "assets/gallery-5.jpg", alt: "Marbella Resort Courtyard" },
    { src: "assets/gallery-6.jpg", alt: "Marbella Resort Lounge" },
    { src: "assets/gallery-7.jpg", alt: "Marbella Resort Poolside" }
  ];

  // Preload gallery images for instant 2-second swaps
  galleryPhotos.forEach((photo) => {
    const preload = new Image();
    preload.src = photo.src;
  });

  const galleryImgs = document.querySelectorAll("#galleryGrid .gallery-img");
  if (galleryImgs.length === 4) {
    let galleryOffset = 0;

    function renderGallerySlots() {
      galleryImgs.forEach((img, slotIndex) => {
        const photo = galleryPhotos[(galleryOffset + slotIndex) % galleryPhotos.length];
        window.setTimeout(() => {
          img.classList.add("is-swapping");
          window.setTimeout(() => {
            img.src = photo.src;
            img.alt = photo.alt;
            img.classList.remove("is-swapping");
          }, 220);
        }, slotIndex * 70);
      });
    }

    // Set initial 4 distinct photos
    galleryImgs.forEach((img, slotIndex) => {
      const photo = galleryPhotos[slotIndex % galleryPhotos.length];
      img.src = photo.src;
      img.alt = photo.alt;
    });

    window.setInterval(() => {
      galleryOffset = (galleryOffset + 2) % galleryPhotos.length;
      renderGallerySlots();
    }, 2000);
  }

  // Guest reviews auto-sliding horizontal carousel
  const reviewsTrack = document.getElementById("reviewsTrack");
  const reviewDots = document.querySelectorAll("#reviewsDots .review-dot");
  const reviewsSlider = document.getElementById("reviewsSlider");
  let reviewIndex = 0;
  let reviewTimer = null;

  function updateReviewsPosition() {
    if (!reviewsTrack) return;
    const isRtl = htmlEl.dir === "rtl";
    const shift = isRtl ? reviewIndex * 100 : -reviewIndex * 100;
    reviewsTrack.style.transform = `translateX(${shift}%)`;
    reviewDots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === reviewIndex);
    });
  }

  function startReviewsAutoSlide() {
    if (!reviewsTrack || reviewDots.length === 0) return;
    if (reviewTimer) window.clearInterval(reviewTimer);
    reviewTimer = window.setInterval(() => {
      reviewIndex = (reviewIndex + 1) % reviewDots.length;
      updateReviewsPosition();
    }, 3500);
  }

  if (reviewsTrack && reviewDots.length > 0) {
    reviewDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.getAttribute("data-slide"), 10);
        if (!Number.isNaN(idx)) {
          reviewIndex = idx;
          updateReviewsPosition();
          startReviewsAutoSlide();
        }
      });
    });

    if (reviewsSlider) {
      reviewsSlider.addEventListener("mouseenter", () => {
        if (reviewTimer) window.clearInterval(reviewTimer);
      });
      reviewsSlider.addEventListener("mouseleave", startReviewsAutoSlide);
    }

    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        window.setTimeout(updateReviewsPosition, 160);
      });
    });

    updateReviewsPosition();
    startReviewsAutoSlide();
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
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // Initialize language
  applyLanguage(getSavedLang(), false);
})();
