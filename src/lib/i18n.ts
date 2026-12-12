// =============================================================================
// Customer-Friendly Bilingual Copy (Simple English + Hinglish | हिन्दी)
// =============================================================================

export type Locale = "en" | "hi";

export const LOCALE_OPTIONS: {
  value: Locale;
  label: string;
  shortLabel: string;
}[] = [
  { value: "en", label: "English", shortLabel: "EN" },
  { value: "hi", label: "हिन्दी", shortLabel: "हिन्दी" },
];

export const TRANSLATIONS = {
  // Navigation
  "nav.home": {
    en: "Home",
    hi: "होम",
  },
  "nav.inventory": {
    en: "All Bikes",
    hi: "सभी बाइक",
  },
  "nav.about": {
    en: "About Us",
    hi: "हमारे बारे में",
  },
  "nav.contact": {
    en: "Contact",
    hi: "संपर्क करें",
  },
  "nav.favourites": {
    en: "Saved Bikes",
    hi: "पसंद की बाइक",
  },
  "nav.compare": {
    en: "Compare Bikes",
    hi: "बाइक तुलना",
  },
  "nav.callNow": {
    en: "Call Now",
    hi: "अभी कॉल करें",
  },

  // Hero Section
  "hero.badgeSuffix": {
    en: "Checked Bikes Ready Today in Muzaffarpur",
    hi: "जाँची हुई बाइक आज मुज़फ़्फ़रपुर में उपलब्ध",
  },
  "hero.subtitle": {
    en: "Har bike mechanic se check hai — smooth engine, pakka RC paper transfer aur seedha showroom rate. Visit Imamganj Naka, Sipahpur.",
    hi: "हर बाइक हमारे मैकेनिक द्वारा जाँची गई है — बढ़िया इंजन, पक्का आरसी पेपर ट्रांसफर और सीधा शोरूम रेट। इमामगंज नाका, सिपाहपुर शोरूम पधारें।",
  },
  "hero.searchPlaceholder": {
    en: 'Search bike e.g. "Honda Shine", "Activa", "150cc"...',
    hi: 'बाइक खोजें जैसे "Honda Shine", "Activa", "150cc"...',
  },
  "hero.searchBtn": {
    en: "Find Bike",
    hi: "बाइक खोजें",
  },
  "hero.callBtn": {
    en: "Call Showroom",
    hi: "शोरूम पर कॉल करें",
  },
  "hero.snapshotTitle": {
    en: "Showroom Info",
    hi: "शोरूम की जानकारी",
  },
  "hero.snapshotPoint1": {
    en: "Take a free test ride before you buy",
    hi: "खरीदने से पहले मुफ़्त टेस्ट राइड लें",
  },
  "hero.snapshotPoint2": {
    en: "Direct showroom price — koi dalal ya extra fee nahi",
    hi: "सीधा शोरूम रेट — कोई बिचौलिया या अतिरिक्त शुल्क नहीं",
  },

  // Homepage Sections
  "home.budgetTag": {
    en: "Easy Search",
    hi: "आसान खोज",
  },
  "home.budgetHeading": {
    en: "Find Bikes by Budget & Need",
    hi: "अपने बजट और ज़रूरत के हिसाब से बाइक चुनें",
  },
  "home.featuredTag": {
    en: "Top Picks",
    hi: "खास पसंद",
  },
  "home.featuredHeading": {
    en: "Featured Best Bikes",
    hi: "बेहतरीन कंडीशन बाइक",
  },
  "home.latestTag": {
    en: "Fresh Stock",
    hi: "नया स्टॉक",
  },
  "home.latestHeading": {
    en: "Latest Arrivals",
    hi: "नई आई हुई बाइक",
  },
  "home.viewAll": {
    en: "See All Bikes",
    hi: "सभी बाइक देखें",
  },
  "home.trust1Title": {
    en: "Pakka RC & Clean Papers",
    hi: "पक्का आरसी और कागज़ात",
  },
  "home.trust1Desc": {
    en: "Original RC book, valid insurance, and road tax status checked cleanly for every bike.",
    hi: "हर बाइक की असली आरसी बुक, बीमा और रोड टैक्स की पूरी जानकारी साफ-साफ दी जाती है।",
  },
  "home.trust2Title": {
    en: "Mechanic Checked Engine",
    hi: "मैकेनिक द्वारा जाँची गई",
  },
  "home.trust2Desc": {
    en: "Engine, brakes, tyres, and battery checked thoroughly before showroom display.",
    hi: "बिक्री से पहले इंजन, ब्रेक, टायर और बैटरी की पूरी जाँच की जाती है।",
  },
  "home.trust3Title": {
    en: "Sahi & Seedha Showroom Price",
    hi: "सही और सीधा दाम",
  },
  "home.trust3Desc": {
    en: "Fair Muzaffarpur showroom pricing with zero hidden charges at Sipahpur.",
    hi: "बिना किसी छुपे हुए शुल्क के सही कीमत — सीधा इमामगंज नाका, सिपाहपुर शोरूम पर।",
  },
  "home.exchangeBadge": {
    en: "Sell or Exchange Old Bike",
    hi: "पुरानी बाइक बेचें या बदलें",
  },
  "home.exchangeTitle": {
    en: "Want to Exchange or Sell Your Old Bike?",
    hi: "क्या आप अपनी पुरानी बाइक बदलना या बेचना चाहते हैं?",
  },
  "home.exchangeDesc": {
    en: "Bring your bike with RC papers to Sipahpur showroom or send photos on WhatsApp for quick fair rate.",
    hi: "अपनी बाइक और आरसी कागज़ सिपाहपुर शोरूम लाएँ या WhatsApp पर फोटो भेजकर तुरंत सही कीमत जानें।",
  },
  "home.exchangeBtn": {
    en: "Get Bike Price on WhatsApp",
    hi: "WhatsApp पर कीमत पूछें",
  },

  // Bike Card & Specs
  "card.rcReady": {
    en: "RC Ready",
    hi: "RC तैयार",
  },
  "card.viewSpecs": {
    en: "View Specs",
    hi: "पूरी जानकारी",
  },
  "card.whatsapp": {
    en: "Enquire on WhatsApp",
    hi: "WhatsApp पर पूछें",
  },
  "card.whatsappShort": {
    en: "WhatsApp",
    hi: "WhatsApp",
  },

  // Bike Detail Page
  "detail.priceLabel": {
    en: "Showroom Price",
    hi: "शोरूम कीमत",
  },
  "detail.odometer": {
    en: "Km Driven",
    hi: "कितनी चली है",
  },
  "detail.engine": {
    en: "Engine Power",
    hi: "इंजन पावर",
  },
  "detail.condition": {
    en: "Condition",
    hi: "बाइक की हालत",
  },
  "detail.owner": {
    en: "Owner",
    hi: "मालिक",
  },
  "detail.checkPhone": {
    en: "Call Showroom to Confirm Bike",
    hi: "फोन पर उपलब्धता पूछें",
  },
  "detail.bookTestRide": {
    en: "Book Free Test Ride / Best Offer",
    hi: "मुफ़्त टेस्ट राइड बुक करें",
  },
  "detail.docsTitle": {
    en: "Kaagaz & Document Check",
    hi: "कागज़ की पक्की जाँच",
  },
  "detail.rcBook": {
    en: "RC Book",
    hi: "RC बुक",
  },
  "detail.insurance": {
    en: "Insurance",
    hi: "बीमा (Insurance)",
  },
  "detail.taxPaid": {
    en: "Road Tax Paid",
    hi: "टैक्स जमा है",
  },
  "detail.fullSpecsTitle": {
    en: "Complete Bike Details",
    hi: "बाइक का पूरा विवरण",
  },
  "detail.similarTitle": {
    en: "More Bikes You May Like",
    hi: "आपको ये बाइक भी पसंद आ सकती हैं",
  },

  // EMI Calculator
  "emi.subtitle": {
    en: "IDFC FIRST Bank & Finance Partner EMI Estimator",
    hi: "IDFC फर्स्ट बैंक और फाइनेंस EMI का हिसाब देखें",
  },
  "emi.downPayment": {
    en: "Down Payment (Shuruati Cash)",
    hi: "शुरुआती नकद राशि (डाउन पेमेंट)",
  },
  "emi.tenure": {
    en: "Loan Time (Months)",
    hi: "लोन की अवधि (महीने)",
  },
  "emi.monthlyLabel": {
    en: "Approx Monthly EMI",
    hi: "अनुमानित मासिक किश्त (EMI)",
  },
  "emi.askWhatsapp": {
    en: "Ask Loan / EMI Options on WhatsApp",
    hi: "WhatsApp पर लोन की जानकारी लें",
  },

  // Recently Viewed
  "recent.title": {
    en: "Bikes You Recently Checked",
    hi: "जो बाइक आपने अभी देखीं",
  },

  // Popular Brands
  "brands.tag": {
    en: "Trusted Two-Wheeler Companies",
    hi: "भरोसेमंद बाइक कंपनियाँ",
  },
  "brands.heading": {
    en: "Popular Bike Brands",
    hi: "लोकप्रिय बाइक ब्रांड्स",
  },
  "brands.viewAll": {
    en: "View All Brands",
    hi: "सभी ब्रांड देखें",
  },
  "brands.bikeSingular": {
    en: "bike",
    hi: "बाइक",
  },
  "brands.bikePlural": {
    en: "bikes",
    hi: "बाइक",
  },

  // Inventory Page (/bikes)
  "bikes.tag": {
    en: "Muzaffarpur Showroom Stock",
    hi: "मुज़फ़्फ़रपुर शोरूम स्टॉक",
  },
  "bikes.heading": {
    en: "Browse Second-Hand Bikes Inventory",
    hi: "सेकंड-हैंड बाइक स्टॉक देखें",
  },
  "bikes.noMatchTitle": {
    en: "No bike found for your filter",
    hi: "आपके चुने हुए फ़िल्टर में अभी कोई बाइक नहीं मिली",
  },
  "bikes.noMatchDesc": {
    en: "Try another model, remove brand filter, or increase budget range.",
    hi: "कृपया दूसरा मॉडल खोजें, ब्रांड फ़िल्टर हटाएँ या बजट बढ़ाएँ।",
  },
  "bikes.suggestionsTitle": {
    en: "Easy Search Tips:",
    hi: "आसान खोज के सुझाव:",
  },
  "bikes.resetFilters": {
    en: "Clear All Filters",
    hi: "सभी फ़िल्टर हटाएँ",
  },
  "bikes.prevPage": {
    en: "Previous",
    hi: "पिछला",
  },
  "bikes.nextPage": {
    en: "Next",
    hi: "अगला",
  },

  // Inventory Filters
  "filters.filtersBtn": {
    en: "Filters",
    hi: "फ़िल्टर",
  },
  "filters.panelTitle": {
    en: "Filter Bikes",
    hi: "बाइक फ़िल्टर करें",
  },
  "filters.clearAll": {
    en: "Clear All",
    hi: "सब साफ करें",
  },
  "filters.reset": {
    en: "Reset",
    hi: "रीसेट करें",
  },
  "filters.availableOnly": {
    en: "Available Bikes Only",
    hi: "केवल उपलब्ध बाइक दिखाएँ",
  },
  "filters.featuredOnly": {
    en: "Featured Best Picks Only",
    hi: "केवल खास पसंद बाइक",
  },
  "filters.brandLabel": {
    en: "Company / Brand",
    hi: "कंपनी / ब्रांड",
  },
  "filters.pricePresets": {
    en: "Budget Options",
    hi: "बजट चुनें",
  },
  "filters.transmission": {
    en: "Gear / Scooter",
    hi: "गियर / स्कूटर",
  },
  "filters.condition": {
    en: "Bike Condition",
    hi: "बाइक की हालत",
  },
  "filters.owner": {
    en: "Owner",
    hi: "मालिक (Owner)",
  },
  "filters.fuelType": {
    en: "Fuel Type",
    hi: "ईंधन (Fuel)",
  },
  "filters.rcOnly": {
    en: "RC Paper Ready Only",
    hi: "केवल पक्के RC कागज़ वाली",
  },

  // Detail Actions & Test Ride Modal
  "detail.save": {
    en: "Save",
    hi: "सेव करें",
  },
  "detail.saved": {
    en: "Saved",
    hi: "सेव हो गई",
  },
  "detail.compare": {
    en: "Compare",
    hi: "तुलना",
  },
  "detail.compared": {
    en: "Compared",
    hi: "तुलना में जुड़ा",
  },
  "detail.share": {
    en: "Share",
    hi: "शेयर करें",
  },
  "detail.copied": {
    en: "Copied",
    hi: "लिंक कॉपी हुआ",
  },
  "detail.fixedPrice": {
    en: "Showroom Price",
    hi: "शोरूम कीमत",
  },
  "detail.callShort": {
    en: "Call",
    hi: "कॉल",
  },
  "testRide.title": {
    en: "Book Free Test Ride",
    hi: "मुफ़्त टेस्ट राइड बुक करें",
  },
  "testRide.nameLabel": {
    en: "Your Name (Optional)",
    hi: "आपका नाम (वैकल्पिक)",
  },
  "testRide.dayLabel": {
    en: "Which Day Will You Visit?",
    hi: "आप किस दिन शोरूम आएँगे?",
  },
  "testRide.slotLabel": {
    en: "Preferred Time",
    hi: "पसंदीदा समय चुनें",
  },
  "testRide.cancel": {
    en: "Cancel",
    hi: "रद्द करें",
  },
  "testRide.confirm": {
    en: "Confirm on WhatsApp",
    hi: "WhatsApp पर बुक करें",
  },

  // Compare Tray & Empty Favourites
  "compareTray.label": {
    en: "Compare",
    hi: "तुलना",
  },
  "fav.heading": {
    en: "Saved Favourites",
    hi: "आपकी पसंद की बाइक",
  },
  "fav.emptyTitle": {
    en: "No saved bikes yet",
    hi: "अभी कोई बाइक सेव नहीं की गई है",
  },
  "fav.emptyDesc": {
    en: "Tap the heart button on any bike to save it here for quick comparison.",
    hi: "किसी भी बाइक के दिल (हार्ट) बटन को दबाकर यहाँ आसानी से सेव करें।",
  },
  "fav.browseCta": {
    en: "Browse All Inventory",
    hi: "सभी बाइक देखें",
  },
  "fav.clearShortlist": {
    en: "Clear Shortlist",
    hi: "लिस्ट साफ करें",
  },
  "compare.heading": {
    en: "Compare Bikes Side-by-Side",
    hi: "बाइक की आमने-सामने तुलना",
  },

  // About & Contact Pages
  "about.tag": {
    en: "Trusted Showroom · Sipahpur, Muzaffarpur",
    hi: "भरोसेमंद शोरूम · सिपाहपुर, मुज़फ़्फ़रपुर",
  },
  "about.headingPrefix": {
    en: "About",
    hi: "जानिए",
  },
  "about.whyTitle": {
    en: "Why Buy From Our Sipahpur Showroom?",
    hi: "हमारे सिपाहपुर शोरूम से बाइक क्यों खरीदें?",
  },
  "about.point1": {
    en: "Test ride any available bike before purchase",
    hi: "खरीदने से पहले किसी भी उपलब्ध बाइक की मुफ़्त टेस्ट राइड लें",
  },
  "about.point2": {
    en: "On-spot RC book & kaagaz verification at showroom",
    hi: "शोरूम पर ही असली आरसी और कागज़ात की पक्की जाँच",
  },
  "about.point3": {
    en: "Hero, Honda, TVS, Bajaj & Royal Enfield in stock",
    hi: "Hero, Honda, TVS, Bajaj और Royal Enfield हमेशा उपलब्ध",
  },
  "about.point4": {
    en: "Direct showroom rate — koi broker ya hidden fee nahi",
    hi: "सीधा शोरूम दाम — कोई दलाल या अतिरिक्त कमीशन नहीं",
  },
  "about.viewBikes": {
    en: "View Available Bikes",
    hi: "उपलब्ध बाइक देखें",
  },
  "about.getDirections": {
    en: "Get Directions",
    hi: "रास्ता देखें (मैप)",
  },

  "contact.tag": {
    en: "Direct Showroom Help",
    hi: "सीधी शोरूम सहायता",
  },
  "contact.headingPrefix": {
    en: "Contact",
    hi: "संपर्क करें —",
  },
  "contact.subtitle": {
    en: "Have a question about any bike, loan/EMI, or RC paper transfer? Call, WhatsApp, or visit us at Imamganj Naka, Sipahpur, Muzaffarpur.",
    hi: "किसी बाइक, लोन/किश्त (EMI) या आरसी ट्रांसफर के बारे में पूछना है? कॉल या WhatsApp करें, या सीधे इमामगंज नाका, सिपाहपुर शोरूम आएँ।",
  },
  "contact.directTitle": {
    en: "Direct Dealership Contacts",
    hi: "शोरूम संपर्क और पता",
  },
  "contact.callNow": {
    en: "Call Now",
    hi: "अभी कॉल करें",
  },
  "contact.chatWhatsapp": {
    en: "Chat on WhatsApp",
    hi: "WhatsApp पर बात करें",
  },
  "contact.formTitle": {
    en: "Send Message on WhatsApp",
    hi: "WhatsApp पर संदेश भेजें",
  },
  "contact.formDesc": {
    en: "Apna naam aur requirement likhein — message seedha WhatsApp par khulega.",
    hi: "नीचे अपना नाम और ज़रूरत लिखें। आपका संदेश सीधे WhatsApp में खुल जाएगा।",
  },
  "contact.nameLabel": {
    en: "Your Name",
    hi: "आपका नाम",
  },
  "contact.mobileLabel": {
    en: "Mobile Number",
    hi: "मोबाइल नंबर",
  },
  "contact.bikeLabel": {
    en: "Which Bike or Budget Do You Need?",
    hi: "आपको कौन-सी बाइक या कितना बजट चाहिए?",
  },
  "contact.messageLabel": {
    en: "Any Question / Visit Time",
    hi: "कोई अन्य सवाल या आने का समय",
  },
  "contact.submitBtn": {
    en: "Send via WhatsApp",
    hi: "WhatsApp पर भेजें",
  },
  "contact.mapHeading": {
    en: "Find Us on Google Maps",
    hi: "Google मैप पर शोरूम देखें",
  },

  // Footer
  "footer.tagline": {
    en: "Muzaffarpur's trusted destination for mechanic-checked second-hand bikes and scooters with pakka RC transfer.",
    hi: "मुज़फ़्फ़रपुर का भरोसेमंद शोरूम — मैकेनिक द्वारा जाँची हुई सेकंड-हैंड बाइक और स्कूटर पक्के आरसी पेपर ट्रांसफर के साथ।",
  },
  "footer.quickNav": {
    en: "Quick Links",
    hi: "त्वरित लिंक",
  },
  "footer.supportLegal": {
    en: "Customer Help & Policy",
    hi: "ग्राहक सहायता और नियम",
  },
  "footer.visitShowroom": {
    en: "Visit Showroom",
    hi: "शोरूम पता और समय",
  },
  "footer.openMaps": {
    en: "Open Google Maps",
    hi: "Google मैप खोलें",
  },
  "footer.privacyLink": {
    en: "Privacy Policy",
    hi: "गोपनीयता नीति",
  },
  "footer.termsLink": {
    en: "Terms & RC Guidelines",
    hi: "नियम और आरसी दिशानिर्देश",
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS;

export function getTranslation(locale: Locale, key: TranslationKey): string {
  const entry = TRANSLATIONS[key];
  return entry[locale] || entry.en;
}
