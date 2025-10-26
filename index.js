// Tab switching
function showTab(tabId) {
  document.querySelectorAll(".content-section").forEach((el) => {
    el.classList.remove("active");
  });
  document.querySelectorAll(".tab-button").forEach((btn) => {
    btn.classList.remove("active");
  });
  document.getElementById(tabId).classList.add("active");
  event.currentTarget.classList.add("active");
}

// Toast helper
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3000);
}

// Simple AI demo (no API key needed)
async function callDemoAI(userQuery) {
  // Fake delay like API call
  await new Promise((r) => setTimeout(r, 1000));
  return `🌱 आपके इनपुट "${userQuery}" के आधार पर सलाह: 
- मिट्टी की उर्वरता बनाए रखने के लिए जैविक खाद डालें।
- मौसम को ध्यान में रखते हुए सिंचाई की योजना बनाएं।
- रोग एवं कीट नियंत्रण के लिए समय-समय पर निरीक्षण करें।`;
}

// Advice button
document
  .getElementById("get-advice-btn")
  .addEventListener("click", async () => {
    const location =
      document.getElementById("location-select").value || "आपका क्षेत्र";
    const soil = document.getElementById("soil-select").value || "मिट्टी";
    const season = document.getElementById("season-select").value || "मौसम";

    const query = `${location}, ${soil}, ${season} के लिए कृषि सलाह दें।`;

    const btn = document.getElementById("get-advice-btn");
    btn.disabled = true;
    btn.textContent = "⏳ सलाह तैयार हो रही है...";

    const advice = await callDemoAI(query);

    btn.disabled = false;
    btn.textContent = "सलाह पाएं";

    const result = document.getElementById("advice-result");
    result.textContent = advice;
    result.classList.remove("hidden");
    document.getElementById("advice-actions").classList.remove("hidden");
  });

// Reset button
document.getElementById("reset-btn").addEventListener("click", () => {
  document.getElementById("advice-result").classList.add("hidden");
  document.getElementById("advice-actions").classList.add("hidden");
});

// Listen button (TTS demo)
document.getElementById("listen-advice-btn").addEventListener("click", () => {
  const advice = document.getElementById("advice-result").textContent;
  const utterance = new SpeechSynthesisUtterance(advice);
  utterance.lang = "hi-IN";
  speechSynthesis.speak(utterance);
});

// Fill dropdowns with demo data
const locations = ["दिल्ली", "लखनऊ", "भोपाल", "जयपुर"];
const soils = ["दोमट", "काली", "बलुई"];
const seasons = ["ग्रीष्म", "वर्षा", "शीत"];

locations.forEach((l) => {
  const opt = document.createElement("option");
  opt.value = l;
  opt.textContent = l;
  document.getElementById("location-select").appendChild(opt);
});
soils.forEach((s) => {
  const opt = document.createElement("option");
  opt.value = s;
  opt.textContent = s;
  document.getElementById("soil-select").appendChild(opt);
});
seasons.forEach((se) => {
  const opt = document.createElement("option");
  opt.value = se;
  opt.textContent = se;
  document.getElementById("season-select").appendChild(opt);
});
async function getWeather() {
  const location = document.getElementById("weather-location-select").value;
  if (!location) {
    showToast(strings[currentLang].selectLocation);
    return;
  }
  const btn = document.getElementById("get-weather-btn");
  const resultDiv = document.getElementById("weather-result");

  btn.disabled = true;
  btn.textContent = strings[currentLang].dataLoading;
  resultDiv.innerHTML = "";
  resultDiv.classList.add("hidden");

  // Mock delay to simulate API call
  await new Promise((r) => setTimeout(r, 1000));

  resultDiv.innerHTML = `
        <p>🌤️ ${location}: आज का तापमान 30°C, आंशिक बादल, वर्षा की संभावना 10%।<br>
        📅 अगले 7 दिनों में तापमान 28°C से 34°C के बीच रहेगा।</p>
    `;
  resultDiv.classList.remove("hidden");
  btn.disabled = false;
  btn.textContent = strings[currentLang].getWeatherBtn;
}

// जब डॉक्यूमेंट पूरी तरह से लोड हो जाए तब यह स्क्रिप्ट चलती है।
document.addEventListener("DOMContentLoaded", () => {
  // सभी टैब बटन और कंटेंट सेक्शन को सेलेक्ट करें।
  const tabButtons = document.querySelectorAll(".tab-button");
  const contentSections = document.querySelectorAll(".content-section");
  const modal = document.getElementById("details-modal"); // Updated ID
  const mandiItemModal = document.getElementById("item-modal");
  const toast = document.getElementById("toast");

  // सभी डेटा
  const schemesData = [
    {
      name: {
        hi: "प्रधानमंत्री किसान सम्मान निधि योजना",
        en: "PM Kisan Samman Nidhi Yojana",
      },
      description: {
        hi: "इस योजना के तहत, छोटे और सीमांत किसानों को प्रति वर्ष ₹6,000 की वित्तीय सहायता मिलती है, जो तीन किस्तों में दी जाती है।",
        en: "Under this scheme, small and marginal farmers get financial assistance of ₹6,000 per year, which is given in three installments.",
      },
      link: "https://pmkisan.gov.in/",
    },
    {
      name: { hi: "प्रधानमंत्री फसल बीमा योजना", en: "PM Fasal Bima Yojana" },
      description: {
        hi: "यह योजना प्राकृतिक आपदाओं से फसल को होने वाले नुकसान के लिए किसानों को बीमा कवरेज प्रदान करती है।",
        en: "This scheme provides insurance coverage to farmers for crop losses due to natural calamities.",
      },
      link: "https://pmfby.gov.in/",
    },
    {
      name: { hi: "किसान क्रेडिट कार्ड (KCC)", en: "Kisan Credit Card (KCC)" },
      description: {
        hi: "यह योजना किसानों को कम ब्याज दरों पर ऋण प्रदान करती है ताकि वे अपनी खेती की ज़रूरतों को पूरा कर सकें।",
        en: "This scheme provides loans to farmers at low interest rates to meet their farming needs.",
      },
      link: "https://www.india.gov.in/spotlight/kisan-credit-card-scheme",
    },
    {
      name: {
        hi: "परंपरागत कृषि विकास योजना",
        en: "Paramparagat Krishi Vikas Yojana",
      },
      description: {
        hi: "यह योजना जैविक खेती को बढ़ावा देती है और किसानों को जैविक उत्पादों के उत्पादन के लिए प्रोत्साहित करती है।",
        en: "This scheme promotes organic farming and encourages farmers to produce organic products.",
      },
      link: "https://pgsindia-ncof.gov.in/pkvy.aspx",
    },
    {
      name: {
        hi: "राष्ट्रीय कृषि विकास योजना",
        en: "Rashtriya Krishi Vikas Yojana",
      },
      description: {
        hi: "यह योजना कृषि और उससे संबंधित क्षेत्रों में समग्र विकास सुनिश्चित करने के लिए राज्यों को सहायता प्रदान करती है।",
        en: "This scheme provides assistance to states to ensure holistic development in agriculture and allied fields.",
      },
      link: "https://rkvy.nic.in/",
    },
    {
      name: {
        hi: "प्रधानमंत्री कृषि सिंचाई योजना",
        en: "PM Krishi Sinchai Yojana",
      },
      description: {
        hi: "इसका उद्देश्य 'हर खेत को पानी' सुनिश्चित करना और सिंचाई की दक्षता में सुधार करना है।",
        en: "Its objective is to ensure 'water to every field' and to improve irrigation efficiency.",
      },
      link: "https://pmksy.gov.in/",
    },
  ];

  const mandiRates = [
    {
      name: { hi: "गेहूं", en: "Wheat" },
      type: "crop",
      price: 2200,
      unit: "quintal",
      icon: "🌾",
    },
    {
      name: { hi: "चावल", en: "Rice" },
      type: "crop",
      price: 3500,
      unit: "quintal",
      icon: "🍚",
    },
    {
      name: { hi: "मक्का", en: "Maize" },
      type: "crop",
      price: 1950,
      unit: "quintal",
      icon: "🌽",
    },
    {
      name: { hi: "चना", en: "Chickpea" },
      type: "crop",
      price: 5400,
      unit: "quintal",
      icon: "🌱",
    },
    {
      name: { hi: "टमाटर", en: "Tomato" },
      type: "vegetable",
      price: 200,
      unit: "quintal",
      icon: "🍅",
    },
    {
      name: { hi: "प्याज", en: "Onion" },
      type: "vegetable",
      price: 150,
      unit: "quintal",
      icon: "🧅",
    },
    {
      name: { hi: "आलू", en: "Potato" },
      type: "vegetable",
      price: 180,
      unit: "quintal",
      icon: "🥔",
    },
    {
      name: { hi: "अदरक", en: "Ginger" },
      type: "vegetable",
      price: 450,
      unit: "quintal",
      icon: "🫚",
    },
    {
      name: { hi: "केला", en: "Banana" },
      type: "fruit",
      price: 50,
      unit: "dozen",
      icon: "🍌",
    },
    {
      name: { hi: "सेब", en: "Apple" },
      type: "fruit",
      price: 150,
      unit: "kg",
      icon: "🍎",
    },
    {
      name: { hi: "आम", en: "Mango" },
      type: "fruit",
      price: 80,
      unit: "kg",
      icon: "🥭",
    },
    {
      name: { hi: "नींबू", en: "Lemon" },
      type: "fruit",
      price: 30,
      unit: "kg",
      icon: "🍋",
    },
    {
      name: { hi: "सरसों का तेल", en: "Mustard Oil" },
      type: "other",
      price: 140,
      unit: "liter",
      icon: "💧",
    },
    {
      name: { hi: "यूरिया", en: "Urea" },
      type: "fertilizer",
      price: 266,
      unit: "bag",
      icon: "🧪",
    },
    {
      name: { hi: "DAP", en: "DAP" },
      type: "fertilizer",
      price: 1350,
      unit: "bag",
      icon: "🧪",
    },
    {
      name: { hi: "पोटेशियम", en: "Potassium" },
      type: "fertilizer",
      price: 1700,
      unit: "bag",
      icon: "🧪",
    },
    {
      name: { hi: "नीम कोटेड यूरिया", en: "Neem Coated Urea" },
      type: "fertilizer",
      price: 280,
      unit: "bag",
      icon: "🧪",
    },
    {
      name: { hi: "नारियल", en: "Coconut" },
      type: "fruit",
      price: 30,
      unit: "piece",
      icon: "🥥",
    },
    {
      name: { hi: "लहसुन", en: "Garlic" },
      type: "vegetable",
      price: 80,
      unit: "kg",
      icon: "🧄",
    },
    {
      name: { hi: "धनिया", en: "Coriander" },
      type: "spice",
      price: 60,
      unit: "kg",
      icon: "🌿",
    },
    {
      name: { hi: "हल्दी", en: "Turmeric" },
      type: "spice",
      price: 120,
      unit: "kg",
      icon: "🌼",
    },
    {
      name: { hi: "जीरा", en: "Cumin" },
      type: "spice",
      price: 250,
      unit: "kg",
      icon: "🧂",
    },
  ];
  const locations = [
    { hi: "पंजाब", en: "Punjab" },
    { hi: "हरियाणा", en: "Haryana" },
    { hi: "उत्तर प्रदेश", en: "Uttar Pradesh" },
    { hi: "महाराष्ट्र", en: "Maharashtra" },
    { hi: "बिहार", en: "Bihar" },
    { hi: "मध्य प्रदेश", en: "Madhya Pradesh" },
    { hi: "राजस्थान", en: "Rajasthan" },
    { hi: "गुजरात", en: "Gujarat" },
    { hi: "कर्नाटक", en: "Karnataka" },
   
  ];
  const soilTypes = [
    { hi: "रेतीली मिट्टी", en: "Sandy Soil" },
    { hi: "दोमट मिट्टी", en: "Loamy Soil" },
    { hi: "चिकनी मिट्टी", en: "Clayey Soil" },
  ];
  const seasons = [
    { hi: "खरीफ (गर्मी)", en: "Kharif (Summer)" },
    { hi: "रबी (सर्दी)", en: "Rabi (Winter)" },
    { hi: "ज़ायद (वसंत)", en: "Zaid (Spring)" },
  ];

  // भाषा बदलने के लिए
  const langSelector = document.getElementById("language-selector");
  let currentLang = "hi";
  const strings = {
    hi: {
      schemesHeader: "सरकारी योजनाएं",
      mandiHeader: "मंडी के भाव",
      adviceHeader: "फसल सलाह",
      getAdviceBtn: "✨ सलाह पाएं ✨",
      resetBtn: "रीसेट",
      devName: "BBPS BRIJ VIHAR",
      developerLabel: "Developer",
      branchLabel: "Bal Bharati Public School",
      collegeLabel: "School: Bal Bharati Public School, Brij Vihar",
      demoLabel: "डेमो",
      schemesNav: "योजनाएं",
      mandiNav: "मंडी भाव",
      adviceNav: "सलाह",
      weatherNav: "मौसम",
      weatherHeader: "मौसम का पूर्वानुमान",
      getWeatherBtn: "पूर्वानुमान पाएं",
      aboutNav: "About",
      aboutHeader: "About",
      selectLocation: "स्थान चुनें",
      selectSoil: "मिट्टी का प्रकार चुनें",
      selectSeason: "मौसम चुनें",
      adviceHeading: "सलाह:",
      modalLink: "अधिक जानें",
      modalLinkAria:
        "इस योजना के बारे में और जानने के लिए आधिकारिक वेबसाइट पर जाएं",
      modalError: "कृपया सभी विकल्प चुनें।",
      fetchingAdvice: "सलाह ली जा रही है...",
      adviceFailed: "सलाह प्राप्त नहीं हो पाई। कृपया पुनः प्रयास करें।",
      dateLabel: "दिनांक:",
      closeBtn: "बंद करें",
      pricePerBag: " / बैग",
      pricePerQuintal: " / क्विंटल",
      pricePerDoz: " / दर्जन",
      pricePerKg: " / किलो",
      pricePerLiter: " / लीटर",
      pricePerPcs: " / पीस",
      dataLoading: "डेटा लोड हो रहा है...",
      dataEmpty: "कोई डेटा नहीं मिला।",
      selectWeatherLocation: "स्थान चुनें",
      newsHeader: "ताज़ा किसान समाचार",
      getNewsBtn: "✨ समाचार प्राप्त करें ✨",
      fetchingNews: "समाचार प्राप्त हो रहे हैं...",
      newsFailed: "समाचार प्राप्त नहीं हो पाए। कृपया पुनः प्रयास करें।",
    },
    en: {
      schemesHeader: "Government Schemes",
      mandiHeader: "Market Rates",
      adviceHeader: "Crop Advisory",
      getAdviceBtn: "✨ Get Advice ✨",
      resetBtn: "Reset",
      devName: "BBPS TEAM",
      developerLabel: "Developer",
      branchLabel: "Branch: BRIJ VIHAR",
      collegeLabel: "School: Bal Bharati Public School, Brij Vihar",
      demoLabel: "Demo",
      schemesNav: "Schemes",
      mandiNav: "Mandi Rates",
      adviceNav: "Advice",
      weatherNav: "Weather",
      weatherHeader: "Weather Forecast",
      getWeatherBtn: "Get Forecast",
      aboutNav: "About",
      aboutHeader: "About",
      selectLocation: "Select Location",
      selectSoil: "Select Soil Type",
      selectSeason: "Select Season",
      adviceHeading: "Advisory:",
      modalLink: "Learn More",
      modalLinkAria:
        "Visit the official website to learn more about this scheme",
      modalError: "Please select all options.",
      fetchingAdvice: "Fetching advice...",
      adviceFailed: "Failed to fetch advice. Please try again.",
      dateLabel: "Date:",
      closeBtn: "Close",
      pricePerBag: " / Bag",
      pricePerQuintal: " / Quintal",
      pricePerDoz: " / Dozen",
      pricePerKg: " / Kg",
      pricePerLiter: " / Liter",
      pricePerPcs: " / Pc",
      dataLoading: "Loading data...",
      dataEmpty: "No data found.",
      selectWeatherLocation: "Select Location",
      newsHeader: "Latest Farming News",
      getNewsBtn: "✨ Get News ✨",
      fetchingNews: "Fetching news...",
      newsFailed: "Failed to fetch news. Please try again.",
    },
    ta: { // Tamil translations
    schemesHeader: 'அரசுத் திட்டங்கள்',
    mandiHeader: 'சந்தை விகிதங்கள்',
    adviceHeader: 'பயிர் ஆலோசனை',
    getAdviceBtn: 'ஆலோசனை பெறுக',
    resetBtn: 'மீட்டமை',
    devName: 'உங்கள் பெயர்', // Replace with correct team/author name
    developerLabel: 'டெவலப்பர்',
    branchLabel: 'கிளை',
    collegeLabel: 'கல்லூரி / பள்ளி',
    demoLabel: 'டெமோ',
    schemesNav: 'திட்டங்கள்',
    mandiNav: 'சந்தை விகிதங்கள்',
    adviceNav: 'ஆலோசனை',
    weatherNav: 'வானிலை',
    weatherHeader: 'வானிலை முன்னறிவு',
    getWeatherBtn: 'முன்னறிவியை பெறுக',
    aboutNav: 'பற்றி',
    aboutHeader: 'பற்றி',
    selectLocation: 'இடத்தை தேர்ந்தெடுக்கவும்',
    selectSoil: 'மண் வகை தேர்ந்தெடுக்கவும்',
    selectSeason: 'வருடா பருவம் தேர்ந்தெடுக்கவும்',
    adviceHeading: 'ஆலோசனை',
    modalLink: 'மேலும் அறியலாம்',
    modalLinkAria: 'இந்த திட்டத்தை பற்றி மேலும் அறிய அதிகாரப்பூர்வ இணையதளத்திற்கு செல்லவும்',
    modalError: 'தயவுசெய்து அனைத்து விருப்பங்களையும் தேர்ந்தெடுக்கவும்.',
    fetchingAdvice: 'ஆலோசனை பெறுகிறது...',
    adviceFailed: 'ஆலோசனை பெற முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
    dateLabel: 'நாள்',
    closeBtn: 'மூடு',
    pricePerBag: 'பை',
    pricePerQuintal: 'குவிண்டல்',
    pricePerDoz: 'டஜன்',
    pricePerKg: 'கிலோ',
    pricePerLiter: 'லிட்டர்',
    pricePerPcs: 'துண்டு',
    dataLoading: 'தரவு ஏற்றப்படுகிறது...',
    dataEmpty: 'இங்கு எந்த தரவும் கிடைக்கவில்லை.',
    selectWeatherLocation: 'இடத்தை தேர்ந்தெடுக்கவும்',
    newsHeader: 'சமீபத்திய விவசாய செய்தி',
    getNewsBtn: 'செய்தியை பெறுக',
    fetchingNews: 'செய்தியை பெறுகிறது...',
    newsFailed: 'செய்தியை பெற முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
  }
};

  function updateContent() {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (strings[currentLang] && strings[currentLang][key]) {
        element.textContent = strings[currentLang][key];
      }
    });
    // Update select options
    populateDropdowns();
    populateWeatherDropdown();
    renderSchemes();
    renderMandiRates();
  }

  langSelector.addEventListener("change", (e) => {
    currentLang = e.target.value;
    updateContent();
  });

  // टैब स्विचिंग फ़ंक्शन
  window.showTab = function (tabId) {
    document.querySelectorAll(".content-section").forEach((el) => {
      el.classList.remove("active");
    });
    document.querySelectorAll(".tab-button").forEach((btn) => {
      btn.classList.remove("active");
    });
    document.getElementById(tabId).classList.add("active");
    event.currentTarget.classList.add("active");
  };

  // टोस्ट दिखाने के लिए फ़ंक्शन
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.remove("hidden");
    setTimeout(() => {
      toast.classList.add("hidden");
    }, 3000);
  }

  // ड्रॉपडाउन भरने के लिए
  function populateDropdowns() {
    const locationSelect = document.getElementById("location-select");
    const soilSelect = document.getElementById("soil-select");
    const seasonSelect = document.getElementById("season-select");
    locationSelect.innerHTML = `<option value="" disabled selected>${strings[currentLang].selectLocation}</option>`;
    soilSelect.innerHTML = `<option value="" disabled selected>${strings[currentLang].selectSoil}</option>`;
    seasonSelect.innerHTML = `<option value="" disabled selected>${strings[currentLang].selectSeason}</option>`;

    locations.forEach((l) => {
      const opt = document.createElement("option");
      opt.value = l.en;
      opt.textContent = l[currentLang];
      locationSelect.appendChild(opt);
    });
    soilTypes.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.en;
      opt.textContent = s[currentLang];
      soilSelect.appendChild(opt);
    });
    seasons.forEach((se) => {
      const opt = document.createElement("option");
      opt.value = se.en;
      opt.textContent = se[currentLang];
      seasonSelect.appendChild(opt);
    });
  }

  function populateWeatherDropdown() {
    const weatherLocationSelect = document.getElementById(
      "weather-location-select"
    );
    weatherLocationSelect.innerHTML = `<option value="" disabled selected>${strings[currentLang].selectLocation}</option>`;
    locations.forEach((l) => {
      const opt = document.createElement("option");
      opt.value = l.en;
      opt.textContent = l[currentLang];
      weatherLocationSelect.appendChild(opt);
    });
  }

  // योजनाएं रेंडर करने के लिए
  function renderSchemes() {
    const schemesList = document.getElementById("schemes-list");
    schemesList.innerHTML = "";
    schemesData.forEach((scheme, index) => {
      // Added index parameter
      const card = document.createElement("div");
      card.className =
        "scheme-card bg-white rounded-xl shadow-md p-4 transition-all duration-300 transform hover:scale-105 cursor-pointer";
      card.innerHTML = `
                        <h3 class="text-xl font-semibold text-green-700 mb-2">${scheme.name[currentLang]}</h3>
                        <p class="text-sm text-gray-600 mb-2">${scheme.description[currentLang]}</p>
                        <a href="${scheme.link}" target="_blank" class="text-green-600 font-bold hover:underline" data-i18n="modalLink">${strings[currentLang].modalLink}</a>
                    `;
      schemesList.appendChild(card);
    });
  }

  // मंडी भाव रेंडर करने के लिए
  function renderMandiRates() {
    const mandiList = document.getElementById("mandi-list");
    mandiList.innerHTML = "";
    mandiRates.forEach((item, index) => {
      // Added index parameter
      const card = document.createElement("div");
      card.className =
        "mandi-card bg-white rounded-xl shadow-md p-4 text-center transition-all duration-300 transform hover:scale-105 cursor-pointer";
      card.innerHTML = `
                        <div class="text-3xl mb-2">${item.icon}</div>
                        <h3 class="text-lg font-semibold text-green-700">${
                          item.name[currentLang]
                        }</h3>
                        <p class="text-sm text-gray-500">${item.price} ₹${
        strings[currentLang][
          `pricePer${item.unit.charAt(0).toUpperCase() + item.unit.slice(1)}`
        ] || ""
      }</p>
                    `;
      card.onclick = () => showMandiItemModal(item);
      mandiList.appendChild(card);
    });
  }

  // मोडल दिखाने के लिए
  window.showModal = function (scheme) {
    document.getElementById("modal-title").textContent =
      scheme.name[currentLang];
    document.getElementById("modal-description").textContent =
      scheme.description[currentLang];
    document.getElementById("modal-link").href = scheme.link;
    modal.classList.remove("hidden");
    setTimeout(() => {
      document
        .getElementById("modal-content")
        .classList.remove("scale-95", "opacity-0");
    }, 10);
  };

  window.hideModal = function () {
    document
      .getElementById("modal-content")
      .classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      modal.classList.add("hidden");
    }, 300);
  };

  window.showMandiItemModal = function (item) {
    document.getElementById("item-modal-title").textContent =
      item.name[currentLang];
    document.getElementById("item-modal-date").textContent = `${
      strings[currentLang].dateLabel
    } ${new Date().toLocaleDateString()}`;

    let unitText;
    switch (item.unit) {
      case "quintal":
        unitText = strings[currentLang].pricePerQuintal;
        break;
      case "bag":
        unitText = strings[currentLang].pricePerBag;
        break;
      case "kg":
        unitText = strings[currentLang].pricePerKg;
        break;
      case "dozen":
        unitText = strings[currentLang].pricePerDoz;
        break;
      case "liter":
        unitText = strings[currentLang].pricePerLiter;
        break;
      case "piece":
        unitText = strings[currentLang].pricePerPcs;
        break;
      default:
        unitText = "";
    }

    document.getElementById(
      "item-modal-price"
    ).textContent = `${item.price} ₹${unitText}`;
    mandiItemModal.classList.remove("hidden");
  };

  window.hideItemModal = function () {
    mandiItemModal.classList.add("hidden");
  };

  // Gemini API call for dynamic advice
  async function getAdvice() {
    const location = document.getElementById("location-select").value;
    const soil = document.getElementById("soil-select").value;
    const season = document.getElementById("season-select").value;

    if (!location || !soil || !season) {
      showToast(strings[currentLang].modalError);
      return;
    }

    const btn = document.getElementById("get-advice-btn");
    const resultDiv = document.getElementById("advice-result");

    btn.disabled = true;
    btn.textContent = strings[currentLang].fetchingAdvice;
    resultDiv.textContent = "";
    resultDiv.classList.add("hidden");

    const userQuery =
      currentLang === "hi"
        ? `मैं ${location} में ${soil} मिट्टी में ${season} मौसम के लिए खेती की सलाह चाहता हूँ। कृपया मुझे फसल, सिंचाई और पोषण प्रबंधन के बारे में विस्तृत सलाह दें।`
        : `I want crop advisory for ${location} in ${soil} soil for the ${season} season. Please provide detailed advice on crop selection, irrigation, and nutrient management.`;

    const systemPrompt =
      currentLang === "hi"
        ? "एक अनुभवी कृषि विशेषज्ञ के रूप में कार्य करें। किसानों को विशिष्ट, व्यावहारिक और वैज्ञानिक रूप से सटीक सलाह प्रदान करें। अपनी प्रतिक्रिया को स्पष्ट, संक्षिप्त और आसानी से समझने योग्य भाषा में लिखें, जो किसानों के लिए उपयुक्त हो।"
        : "Act as a seasoned agricultural expert. Provide specific, practical, and scientifically accurate advice to farmers. Write your response in clear, concise, and easy-to-understand language suitable for a general audience of farmers. Avoid jargon and focus on actionable steps.";

    try {
      const apiKey = "";
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

      const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
      };

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API response was not ok: ${response.statusText}`);
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];

      if (candidate && candidate.content?.parts?.[0]?.text) {
        const adviceText = candidate.content.parts[0].text;
        resultDiv.innerHTML = `<h3 class="font-bold mb-2 text-green-700">${strings[currentLang].adviceHeading}</h3><p>${adviceText}</p>`;
        resultDiv.classList.remove("hidden");
      } else {
        showToast(strings[currentLang].adviceFailed);
      }
    } catch (error) {
      console.error("Error fetching advice:", error);
      showToast(strings[currentLang].adviceFailed);
    } finally {
      btn.disabled = false;
      btn.textContent = strings[currentLang].getAdviceBtn;
    }
  }

  // Gemini API call for weather forecast with grounding
  async function getWeather() {
    const location = document.getElementById("weather-location-select").value;

    if (!location) {
      showToast(strings[currentLang].modalError);
      return;
    }

    const btn = document.getElementById("get-weather-btn");
    const resultDiv = document.getElementById("weather-result");

    btn.disabled = true;
    btn.textContent = strings[currentLang].dataLoading;
    resultDiv.textContent = "";
    resultDiv.classList.add("hidden");

    const userQuery =
      currentLang === "hi"
        ? `मुझे ${location} के लिए आज के मौसम का पूर्वानुमान बताएं, जिसमें तापमान, वर्षा की संभावना, और हवा की गति शामिल हो।`
        : `Provide today's weather forecast for ${location}, including temperature, chance of precipitation, and wind speed.`;

    const systemPrompt =
      currentLang === "hi"
        ? "एक मौसम विज्ञानी के रूप में कार्य करें। गूगल सर्च का उपयोग करके नवीनतम मौसम का पूर्वानुमान प्राप्त करें। पूर्वानुमान को स्पष्ट और संक्षिप्त भाषा में प्रस्तुत करें।"
        : "Act as a meteorologist. Use Google Search to get the latest weather forecast. Present the forecast in a clear and concise manner. Include temperature, precipitation chance, and wind speed. Add citations if available from the provided search results.";

    try {
      const apiKey = "";
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

      const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        tools: [{ google_search: {} }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
      };

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API response was not ok: ${response.statusText}`);
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];

      if (candidate && candidate.content?.parts?.[0]?.text) {
        const weatherText = candidate.content.parts[0].text;
        let citationsHtml = "";
        const groundingMetadata = candidate.groundingMetadata;
        if (groundingMetadata && groundingMetadata.groundingAttributions) {
          const sources = groundingMetadata.groundingAttributions
            .map((attribution) => ({
              uri: attribution.web?.uri,
              title: attribution.web?.title,
            }))
            .filter((source) => source.uri && source.title);

          if (sources.length > 0) {
            citationsHtml = `<div class="mt-4 text-xs text-gray-500">
                                    <strong>Citations:</strong>
                                    ${sources
                                      .map(
                                        (s) =>
                                          `<a href="${s.uri}" target="_blank" class="text-blue-500 hover:underline">${s.title}</a>`
                                      )
                                      .join(", ")}
                                </div>`;
          }
        }
        resultDiv.innerHTML = `<h3 class="font-bold mb-2 text-green-700">${strings[currentLang].weatherHeader}</h3><p>${weatherText}</p>${citationsHtml}`;
        resultDiv.classList.remove("hidden");
      } else {
        showToast(strings[currentLang].dataEmpty);
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
      showToast(strings[currentLang].dataEmpty);
    } finally {
      btn.disabled = false;
      btn.textContent = strings[currentLang].getWeatherBtn;
    }
  }

  // Gemini API call for news with grounding
  async function getNews() {
    const btn = document.getElementById("get-news-btn");
    const resultDiv = document.getElementById("news-result");

    btn.disabled = true;
    btn.textContent = strings[currentLang].fetchingNews;
    resultDiv.textContent = "";
    resultDiv.classList.add("hidden");

    const userQuery =
      currentLang === "hi"
        ? "कृषि और किसानों से संबंधित 5 सबसे महत्वपूर्ण ताज़ा समाचारों का सारांश दें।"
        : "Summarize the 5 most important latest news headlines related to agriculture and farmers.";

    const systemPrompt =
      currentLang === "hi"
        ? "एक पत्रकार के रूप में कार्य करें। गूगल सर्च का उपयोग करके कृषि समाचारों को संक्षेप में प्रस्तुत करें। प्रत्येक समाचार को एक छोटे पैराग्राफ में बताएं और प्रासंगिक लिंक शामिल करें।"
        : "Act as a journalist. Use Google Search to summarize agricultural news. Provide a short, easy-to-read summary for farmers. Include citations if available.";

    try {
      const apiKey = "gemini-2.5-pro";
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${
        gemini - 2.5 - pro
      }`;

      const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        tools: [{ google_search: {} }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
      };

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API response was not ok: ${response.statusText}`);
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];

      if (candidate && candidate.content?.parts?.[0]?.text) {
        const newsText = candidate.content.parts[0].text;
        resultDiv.innerHTML = `<h3 class="font-bold mb-2 text-yellow-900">${strings[currentLang].newsHeader}</h3><p>${newsText}</p>`;
        resultDiv.classList.remove("hidden");
      } else {
        showToast(strings[currentLang].newsFailed);
      }
    } catch (error) {
      console.error("Error fetching news:", error);
      showToast(strings[currentLang].newsFailed);
    } finally {
      btn.disabled = false;
      btn.textContent = strings[currentLang].getNewsBtn;
    }
  }

  // Event Listeners for the new buttons
  document
    .getElementById("get-advice-btn")
    .addEventListener("click", getAdvice);
  document.getElementById("reset-btn").addEventListener("click", () => {
    document.getElementById("advice-result").innerHTML = "";
    document.getElementById("advice-result").classList.add("hidden");
    document.getElementById("location-select").selectedIndex = 0;
    document.getElementById("soil-select").selectedIndex = 0;
    document.getElementById("season-select").selectedIndex = 0;
  });
  document
    .getElementById("get-weather-btn")
    .addEventListener("click", getWeather);
  document.getElementById("reset-weather-btn").addEventListener("click", () => {
    document.getElementById("weather-result").innerHTML = "";
    document.getElementById("weather-result").classList.add("hidden");
    document.getElementById("weather-location-select").selectedIndex = 0;
  });
  document.getElementById("get-news-btn").addEventListener("click", getNews);

  // Initial content render
  updateContent();
});
