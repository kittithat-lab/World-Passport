(() => {
  "use strict";

  const STORAGE_KEY = "krupao_world_passport_v1";

  const COUNTRIES = [
    {
      id: "thailand",
      code: "TH",
      country: "Thailand",
      countryTh: "ประเทศไทย",
      nationality: "Thai",
      nationalityTh: "ชาวไทย",
      group: "irregular",
      continent: "Asia",
      capital: "Bangkok",
      language: "Thai",
      greeting: "Sawasdee!",
      greetingNote: "Put palms together in a Wai.",
      greetingNoteTh: "พนมมือไหว้พร้อมยิ้มอย่างสุภาพ",
      food: "Pad Thai & Mango Sticky Rice",
      landmark: "Grand Palace & Wat Arun",
      festival: "Songkran (Water Festival)",
      etiquette: "Remove shoes before entering homes or temples, and use a polite 'Wai' to greet elders.",
      etiquetteTh: "ถอดรองเท้าก่อนเข้าบ้านหรือวัด และไหว้เพื่อแสดงความเคารพ",
      miniQuestion: "How do Thai people greet politely?",
      miniOptions: ["By bowing deeply", "By doing a Wai", "By kissing cheeks"],
      miniAnswer: 1,
      pin: { x: 73, y: 48 }
    },
    {
      id: "japan",
      code: "JP",
      country: "Japan",
      countryTh: "ประเทศญี่ปุ่น",
      nationality: "Japanese",
      nationalityTh: "ชาวญี่ปุ่น",
      group: "-ese",
      continent: "Asia",
      capital: "Tokyo",
      language: "Japanese",
      greeting: "Konnichiwa!",
      greetingNote: "Bow politely when greeting.",
      greetingNoteTh: "โค้งคำนับอย่างสุภาพเมื่อทักทาย",
      food: "Sushi & Ramen",
      landmark: "Mount Fuji",
      festival: "Hanami (Cherry Blossom)",
      etiquette: "Do not stick chopsticks upright in a bowl of rice, and always take off shoes at the entrance.",
      etiquetteTh: "ไม่ปักตะเกียบลงในชามข้าว และถอดรองเท้าก่อนเข้าบ้านเสมอ",
      miniQuestion: "Which famous mountain is a symbol of Japan?",
      miniOptions: ["Mount Fuji", "Big Ben", "Eiffel Tower"],
      miniAnswer: 0,
      pin: { x: 86, y: 31 }
    },
    {
      id: "korea",
      code: "KR",
      country: "South Korea",
      countryTh: "ประเทศเกาหลีใต้",
      nationality: "Korean",
      nationalityTh: "ชาวเกาหลี",
      group: "-ian / -an",
      continent: "Asia",
      capital: "Seoul",
      language: "Korean",
      greeting: "Annyeonghaseyo!",
      greetingNote: "Bow slightly and use two hands when receiving gifts.",
      greetingNoteTh: "โค้งเล็กน้อย และใช้สองมือรับของจากผู้ใหญ่",
      food: "Kimchi & Bibimbap",
      landmark: "Gyeongbokgung Palace",
      festival: "Chuseok (Harvest Festival)",
      etiquette: "Use two hands when giving or receiving something from an older person to show respect.",
      etiquetteTh: "ใช้สองมือในการรับหรือส่งของให้ผู้อาวุโสเพื่อแสดงความเคารพ",
      miniQuestion: "What is the capital city of South Korea?",
      miniOptions: ["Tokyo", "Seoul", "Beijing"],
      miniAnswer: 1,
      pin: { x: 80.5, y: 35 }
    },
    {
      id: "china",
      code: "CN",
      country: "China",
      countryTh: "ประเทศจีน",
      nationality: "Chinese",
      nationalityTh: "ชาวจีน",
      group: "-ese",
      continent: "Asia",
      capital: "Beijing",
      language: "Mandarin Chinese",
      greeting: "Ni hao!",
      greetingNote: "A polite nod or handshake is common.",
      greetingNoteTh: "พยักหน้ายิ้มหรือจับมือทักทายอย่างสุภาพ",
      food: "Dumplings & Peking Duck",
      landmark: "The Great Wall of China",
      festival: "Chinese New Year",
      etiquette: "Red is considered a lucky color; elders give red envelopes (Angpao) during New Year.",
      etiquetteTh: "สีแดงเป็นสีมงคล ผู้ใหญ่จะมอบซองแดง (อั่งเปา) ในวันตรุษจีน",
      miniQuestion: "Which color means good luck in Chinese culture?",
      miniOptions: ["Red", "Black", "Grey"],
      miniAnswer: 0,
      pin: { x: 72, y: 33 }
    },
    {
      id: "uk",
      code: "UK",
      country: "United Kingdom",
      countryInSentence: "the United Kingdom",
      countryTh: "สหราชอาณาจักร",
      nationality: "British",
      nationalityTh: "ชาวบริติช (อังกฤษ)",
      group: "-ish / -ch",
      continent: "Europe",
      capital: "London",
      language: "English",
      greeting: "Hello! Nice to meet you.",
      greetingNote: "Say 'Please' and 'Thank you' often.",
      greetingNoteTh: "มักพูดคำว่า Please และ Thank you อยู่เสมอ",
      food: "Fish and Chips",
      landmark: "Big Ben & Tower Bridge",
      festival: "Afternoon Tea Tradition",
      etiquette: "Always wait patiently in a queue (line) and remember cars drive on the left side of the road.",
      etiquetteTh: "เข้าคิวอย่างเป็นระเบียบเสมอ และขับรถชิดซ้ายเหมือนประเทศไทย",
      miniQuestion: "What is a popular traditional meal in the UK?",
      miniOptions: ["Tacos", "Fish and Chips", "Pad Thai"],
      miniAnswer: 1,
      pin: { x: 44.5, y: 19 }
    },
    {
      id: "usa",
      code: "US",
      country: "United States",
      countryInSentence: "the United States",
      countryTh: "สหรัฐอเมริกา",
      nationality: "American",
      nationalityTh: "ชาวอเมริกัน",
      group: "-ian / -an",
      continent: "North America",
      capital: "Washington, D.C.",
      language: "English",
      greeting: "Hi there! How's it going?",
      greetingNote: "A friendly smile and firm handshake.",
      greetingNoteTh: "ยิ้มทักทายอย่างเป็นกันเองหรือจับมือ",
      food: "Burgers & Apple Pie",
      landmark: "Statue of Liberty",
      festival: "Thanksgiving",
      etiquette: "Tipping (around 15–20%) at restaurants is an important custom in the United States.",
      etiquetteTh: "การให้ทิปพนักงานในร้านอาหารเป็นธรรมเนียมสำคัญของอเมริกา",
      miniQuestion: "Where can you see the Statue of Liberty?",
      miniOptions: ["In the United States", "In France", "In Australia"],
      miniAnswer: 0,
      pin: { x: 18.5, y: 33 }
    },
    {
      id: "france",
      code: "FR",
      country: "France",
      countryTh: "ประเทศฝรั่งเศส",
      nationality: "French",
      nationalityTh: "ชาวฝรั่งเศส",
      group: "-ish / -ch",
      continent: "Europe",
      capital: "Paris",
      language: "French",
      greeting: "Bonjour!",
      greetingNote: "Friends greet with light cheek kisses (la bise).",
      greetingNoteTh: "เพื่อนสนิทมักทักทายด้วยการแตะแก้มเบาๆ",
      food: "Croissant & Crêpes",
      landmark: "Eiffel Tower & Louvre Museum",
      festival: "Bastille Day",
      etiquette: "Always say 'Bonjour' when entering a shop before asking a question.",
      etiquetteTh: "ควรกล่าวคำว่า Bonjour ทุกครั้งเมื่อเดินเข้าร้านค้า",
      miniQuestion: "What does 'Bonjour' mean in French?",
      miniOptions: ["Goodbye", "Hello / Good day", "Thank you"],
      miniAnswer: 1,
      pin: { x: 50.5, y: 24 }
    },
    {
      id: "italy",
      code: "IT",
      country: "Italy",
      countryTh: "ประเทศอิตาลี",
      nationality: "Italian",
      nationalityTh: "ชาวอิตาลี",
      group: "-ian / -an",
      continent: "Europe",
      capital: "Rome",
      language: "Italian",
      greeting: "Ciao!",
      greetingNote: "Italians often talk warmly with hand gestures.",
      greetingNoteTh: "ชาวอิตาลีมักใช้ภาษามือประกอบการพูดอย่างเป็นกันเอง",
      food: "Pizza & Pasta",
      landmark: "Colosseum & Venice Canals",
      festival: "Venice Carnival",
      etiquette: "In Italy, people usually drink cappuccino only in the morning, not after dinner.",
      etiquetteTh: "ชาวอิตาลีมักดื่มกาแฟคาปูชิโนเฉพาะช่วงเช้าเท่านั้น",
      miniQuestion: "Which city in Italy is famous for its canals and gondolas?",
      miniOptions: ["Venice", "Madrid", "Cairo"],
      miniAnswer: 0,
      pin: { x: 54.5, y: 31 }
    },
    {
      id: "spain",
      code: "ES",
      country: "Spain",
      countryTh: "ประเทศสเปน",
      nationality: "Spanish",
      nationalityTh: "ชาวสเปน",
      group: "-ish / -ch",
      continent: "Europe",
      capital: "Madrid",
      language: "Spanish",
      greeting: "Hola!",
      greetingNote: "Warm and cheerful conversations.",
      greetingNoteTh: "ทักทายด้วยคำว่า Hola อย่างร่าเริงเป็นกันเอง",
      food: "Paella & Churros",
      landmark: "Sagrada Família",
      festival: "La Tomatina & Flamenco",
      etiquette: "Dinner in Spain is eaten quite late—often around 9:00 PM or 10:00 PM!",
      etiquetteTh: "ชาวสเปนมักรับประทานอาหารเย็นค่อนข้างดึก ประมาณ 3–4 ทุ่ม",
      miniQuestion: "What is the famous traditional dance of Spain?",
      miniOptions: ["Samba", "Flamenco", "Hula"],
      miniAnswer: 1,
      pin: { x: 45.5, y: 32 }
    },
    {
      id: "australia",
      code: "AU",
      country: "Australia",
      countryTh: "ประเทศออสเตรเลีย",
      nationality: "Australian",
      nationalityTh: "ชาวออสเตรเลีย",
      group: "-ian / -an",
      continent: "Oceania",
      capital: "Canberra",
      language: "English",
      greeting: "G'day, mate!",
      greetingNote: "Relaxed and friendly outdoor culture.",
      greetingNoteTh: "วัฒนธรรมสบายๆ เป็นกันเอง และรักกิจกรรมกลางแจ้ง",
      food: "Meat Pie & Lamington",
      landmark: "Sydney Opera House",
      festival: "Surfing & Beach Culture",
      etiquette: "Australians love nature and wildlife—remember to protect beaches and native animals like koalas.",
      etiquetteTh: "ชาวออสเตรเลียให้ความสำคัญกับการอนุรักษ์ธรรมชาติและสัตว์ป่าพื้นเมือง",
      miniQuestion: "Which unique animals live in Australia?",
      miniOptions: ["Kangaroos and Koalas", "Pandas and Tigers", "Penguins and Polar Bears"],
      miniAnswer: 0,
      pin: { x: 82.5, y: 74 }
    },
    {
      id: "brazil",
      code: "BR",
      country: "Brazil",
      countryTh: "ประเทศบราซิล",
      nationality: "Brazilian",
      nationalityTh: "ชาวบราซิล",
      group: "-ian / -an",
      continent: "South America",
      capital: "Brasília",
      language: "Portuguese",
      greeting: "Olá!",
      greetingNote: "Friendly hugs or handshakes.",
      greetingNoteTh: "ทักทายด้วยรอยยิ้มอบอุ่นและเป็นมิตร",
      food: "Feijoada & Cheese Bread",
      landmark: "Christ the Redeemer",
      festival: "Rio Carnival (Samba)",
      etiquette: "Football (soccer) is the heart of Brazilian culture—almost everyone has a favorite team!",
      etiquetteTh: "กีฬาฟุตบอลคือกีฬายอดนิยมอันดับหนึ่งของชาวบราซิล",
      miniQuestion: "Which language do Brazilian people speak?",
      miniOptions: ["Spanish", "Portuguese", "French"],
      miniAnswer: 1,
      pin: { x: 29.5, y: 68 }
    },
    {
      id: "egypt",
      code: "EG",
      country: "Egypt",
      countryTh: "ประเทศอียิปต์",
      nationality: "Egyptian",
      nationalityTh: "ชาวอียิปต์",
      group: "-ian / -an",
      continent: "Africa",
      capital: "Cairo",
      language: "Arabic",
      greeting: "Ahlan!",
      greetingNote: "Guests are always welcomed with tea.",
      greetingNoteTh: "ต้อนรับแขกผู้มาเยือนด้วยความอบอุ่นและน้ำชา",
      food: "Koshari & Falafel",
      landmark: "Pyramids of Giza & The Sphinx",
      festival: "Sham El-Nessim (Spring)",
      etiquette: "Egyptian hospitality is famous—always accept a cup of tea politely when offered as a guest.",
      etiquetteTh: "ชาวอียิปต์ขึ้นชื่อเรื่องการต้อนรับแขกและมักเสิร์ฟน้ำชาให้ผู้มาเยือน",
      miniQuestion: "What ancient wonders are located in Egypt?",
      miniOptions: ["Pyramids of Giza", "Great Wall", "Colosseum"],
      miniAnswer: 0,
      pin: { x: 55.5, y: 45 }
    }
  ];

  // Crisp inline SVG flags so they render identically on Windows/Mac/Mobile
  function getFlagSvg(id) {
    const flags = {
      thailand: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#A51931"/><rect y="6.6" width="60" height="26.8" fill="#F4F5F8"/><rect y="13.3" width="60" height="13.4" fill="#2D2A4A"/></svg>`,
      japan: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#FFFFFF"/><circle cx="30" cy="20" r="11" fill="#BC002D"/></svg>`,
      korea: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#FFFFFF"/><circle cx="30" cy="20" r="9" fill="#CD2E3A"/><path d="M21,20 A9,9 0 0,0 39,20 A4.5,4.5 0 0,0 30,20 A4.5,4.5 0 0,1 21,20 Z" fill="#0047A0"/><g stroke="#111" stroke-width="1.8"><line x1="12" y1="8" x2="18" y2="12"/><line x1="10" y1="11" x2="16" y2="15"/><line x1="42" y1="12" x2="48" y2="8"/><line x1="44" y1="15" x2="50" y2="11"/><line x1="10" y1="29" x2="16" y2="25"/><line x1="12" y1="32" x2="18" y2="28"/><line x1="42" y1="28" x2="48" y2="32"/><line x1="44" y1="25" x2="50" y2="29"/></g></svg>`,
      china: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#DE2910"/><polygon points="12,6 13.8,11.2 19,11.2 14.8,14.4 16.4,19.6 12,16.4 7.6,19.6 9.2,14.4 5,11.2 10.2,11.2" fill="#FFDE00"/><circle cx="23" cy="6" r="1.6" fill="#FFDE00"/><circle cx="26" cy="10" r="1.6" fill="#FFDE00"/><circle cx="26" cy="15" r="1.6" fill="#FFDE00"/><circle cx="23" cy="19" r="1.6" fill="#FFDE00"/></svg>`,
      uk: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" stroke-width="7"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="3.5"/><path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" stroke-width="11"/><path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="6"/></svg>`,
      usa: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#FFFFFF"/><g fill="#B22234"><rect y="0" width="60" height="3.1"/><rect y="6.2" width="60" height="3.1"/><rect y="12.4" width="60" height="3.1"/><rect y="18.6" width="60" height="3.1"/><rect y="24.8" width="60" height="3.1"/><rect y="31" width="60" height="3.1"/><rect y="37" width="60" height="3"/></g><rect width="26" height="21.7" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="5" cy="5" r="1.2"/><circle cx="11" cy="5" r="1.2"/><circle cx="17" cy="5" r="1.2"/><circle cx="22" cy="5" r="1.2"/><circle cx="8" cy="10.5" r="1.2"/><circle cx="14" cy="10.5" r="1.2"/><circle cx="20" cy="10.5" r="1.2"/><circle cx="5" cy="16" r="1.2"/><circle cx="11" cy="16" r="1.2"/><circle cx="17" cy="16" r="1.2"/><circle cx="22" cy="16" r="1.2"/></g></svg>`,
      france: `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#0055A4"/><rect x="20" width="20" height="40" fill="#FFFFFF"/><rect x="40" width="20" height="40" fill="#EF4135"/></svg>`,
      italy: `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#FFFFFF"/><rect x="40" width="20" height="40" fill="#CE2B37"/></svg>`,
      spain: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#AA151B"/><rect y="10" width="60" height="20" fill="#F1BF00"/><rect x="13" y="14" width="7" height="10" rx="2" fill="#AA151B" stroke="#7A1C1C" stroke-width="1"/></svg>`,
      australia: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#00008B"/><rect width="28" height="19" fill="#012169"/><path d="M0,0 L28,19 M28,0 L0,19" stroke="#FFF" stroke-width="3.2"/><path d="M0,0 L28,19 M28,0 L0,19" stroke="#C8102E" stroke-width="1.5"/><path d="M14,0 V19 M0,9.5 H28" stroke="#FFF" stroke-width="5"/><path d="M14,0 V19 M0,9.5 H28" stroke="#C8102E" stroke-width="2.6"/><circle cx="14" cy="29" r="3.2" fill="#FFF"/><circle cx="44" cy="10" r="2" fill="#FFF"/><circle cx="51" cy="17" r="1.8" fill="#FFF"/><circle cx="40" cy="20" r="1.8" fill="#FFF"/><circle cx="46" cy="29" r="2.2" fill="#FFF"/></svg>`,
      brazil: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#009C3B"/><polygon points="30,5 53,20 30,35 7,20" fill="#FFDF00"/><circle cx="30" cy="20" r="8.5" fill="#002776"/><path d="M22,19 Q30,16 38,21" stroke="#FFFFFF" stroke-width="2" fill="none"/></svg>`,
      egypt: `<svg viewBox="0 0 60 40"><rect width="60" height="13.3" fill="#CE1126"/><rect y="13.3" width="60" height="13.4" fill="#FFFFFF"/><rect y="26.7" width="60" height="13.3" fill="#000000"/><polygon points="30,15 33,21 30,24 27,21" fill="#C09300"/></svg>`
    };
    return flags[id] || "";
  }

  function displayCountryName(item) {
    return item.country;
  }

  function sentenceFor(item) {
    const c = item.countryInSentence || item.country;
    return `I'm from ${c}. I'm ${item.nationality}.`;
  }

  // Persistent State
  const defaultState = {
    score: 0,
    stamps: [],
    studentName: "",
    showThai: true,
    soundOn: true
  };

  let state = loadState();
  let currentMode = "study";
  let studyFilter = "all";
  let selectedCultureId = "thailand";

  // Match game state
  let matchSubMode = "pair";
  let matchRoundCountries = [];
  let selectedCountryId = null;
  let selectedNatId = null;
  let matchedIds = new Set();
  let matchMoves = 0;
  let matchStreak = 0;
  let matchSeconds = 0;
  let matchTimerHandle = null;
  let memoryCards = [];
  let flippedIndices = [];
  let memoryLock = false;

  // Quiz state
  let quizQuestions = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  // AudioContext for lightweight chimes
  let audioCtx = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        stamps: Array.isArray(parsed.stamps) ? parsed.stamps : []
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function playTone(type) {
    if (!state.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes =
        type === "correct" ? [523.25, 659.25] :
        type === "win" ? [523.25, 659.25, 783.99, 1046.5] :
        type === "wrong" ? [240, 190] :
        [440];

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === "wrong" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.11, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.18);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.2);
      });
    } catch {
      // Ignore audio errors
    }
  }

  function speakEnglish(text) {
    if (!state.soundOn || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore TTS errors
    }
  }

  function addScore(points) {
    state.score += points;
    saveState();
    updateHud();
  }

  function unlockStamp(countryId) {
    if (!state.stamps.includes(countryId)) {
      state.stamps.push(countryId);
      saveState();
      updateHud();
      return true;
    }
    return false;
  }

  function updateHud() {
    document.getElementById("hud-stamps").textContent = state.stamps.length;
    document.getElementById("hud-score").textContent = state.score;

    const thaiBtn = document.getElementById("btn-thai-toggle");
    document.getElementById("thai-state").textContent = state.showThai ? "ON" : "OFF";
    thaiBtn.classList.toggle("active", state.showThai);
    thaiBtn.setAttribute("aria-pressed", String(state.showThai));
    document.body.classList.toggle("hide-thai", !state.showThai);

    const soundBtn = document.getElementById("btn-sound-toggle");
    document.getElementById("sound-state").textContent = state.soundOn ? "ON" : "OFF";
    soundBtn.classList.toggle("active", state.soundOn);
    soundBtn.setAttribute("aria-pressed", String(state.soundOn));
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Navigation
  function switchMode(mode) {
    currentMode = mode;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    document.querySelectorAll(".mode-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `mode-${mode}`);
    });

    if (mode === "match" && matchRoundCountries.length === 0) {
      startNewMatchRound();
    }
    if (mode === "culture") {
      renderCultureExplorer();
    }
    if (mode === "quiz" && quizQuestions.length === 0) {
      startNewQuiz();
    }
    if (mode === "passport") {
      renderPassport();
    }
  }

  // ==================== MODE 1: STUDY CARDS ====================
  function renderStudyCards() {
    const grid = document.getElementById("study-grid");
    const items = studyFilter === "all"
      ? COUNTRIES
      : COUNTRIES.filter((c) => c.group === studyFilter);

    grid.innerHTML = items.map((item) => `
      <div class="study-card" data-country-id="${item.id}" tabindex="0" role="button" aria-label="Listen to ${item.country} and ${item.nationality}">
        <div class="study-card-top">
          <div class="flag-box">${getFlagSvg(item.id)}</div>
          <span class="suffix-tag">${item.group === "irregular" ? "Special" : item.group}</span>
        </div>
        <div class="study-pair">
          <div class="country-name">${displayCountryName(item)}</div>
          <div class="nationality-name">${item.nationality}</div>
          <div class="thai-country-sub th-hint">${item.countryTh} • ${item.nationalityTh}</div>
        </div>
        <div class="study-example">
          "${sentenceFor(item)}"
        </div>
        <div class="study-card-actions">
          <span class="meta-pill">🌐 ${item.continent}</span>
          <button type="button" class="mini-speak-btn" data-speak="${item.id}">🔊 Speak</button>
        </div>
      </div>
    `).join("");

    grid.querySelectorAll(".study-card").forEach((card) => {
      const id = card.dataset.countryId;
      const item = COUNTRIES.find((c) => c.id === id);
      const speakItem = () => {
        playTone("click");
        speakEnglish(`${item.country}. ${item.nationality}. ${sentenceFor(item)}`);
      };
      card.addEventListener("click", speakItem);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          speakItem();
        }
      });
    });
  }

  // ==================== MODE 2: MATCH GAMES ====================
  function stopMatchTimer() {
    if (matchTimerHandle) {
      clearInterval(matchTimerHandle);
      matchTimerHandle = null;
    }
  }

  function startMatchTimer() {
    stopMatchTimer();
    matchSeconds = 0;
    updateMatchStatsUi();
    matchTimerHandle = setInterval(() => {
      matchSeconds += 1;
      updateMatchStatsUi();
    }, 1000);
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateMatchStatsUi() {
    document.getElementById("match-timer").textContent = formatTime(matchSeconds);
    document.getElementById("match-streak").textContent = matchStreak;
    document.getElementById("match-progress").textContent = `${matchedIds.size}/${matchRoundCountries.length}`;
    document.getElementById("match-moves").textContent = matchMoves;
  }

  function setMatchFeedback(html, status = "") {
    const el = document.getElementById("match-feedback");
    el.className = `feedback-banner ${status}`.trim();
    el.innerHTML = html;
  }

  function startNewMatchRound() {
    matchRoundCountries = shuffle(COUNTRIES).slice(0, 6);
    selectedCountryId = null;
    selectedNatId = null;
    matchedIds = new Set();
    matchMoves = 0;
    matchStreak = 0;
    flippedIndices = [];
    memoryLock = false;
    startMatchTimer();

    if (matchSubMode === "pair") {
      setMatchFeedback(
        `Select a <strong>Country</strong> and its matching <strong>Nationality</strong>! <span class="th-hint">เลือกประเทศแล้วกดจับคู่กับสัญชาติให้ถูกต้อง</span>`
      );
      renderTapPairBoard();
    } else {
      setMatchFeedback(
        `Flip two cards to match <strong>Country + Flag</strong> with <strong>Nationality</strong>! <span class="th-hint">เปิดป้ายความจำ 2 ใบเพื่อจับคู่ประเทศกับสัญชาติ</span>`
      );
      renderMemoryBoard();
    }
    updateMatchStatsUi();
  }

  function renderTapPairBoard() {
    const board = document.getElementById("match-board");
    const leftList = shuffle(matchRoundCountries);
    const rightList = shuffle(matchRoundCountries);

    board.innerHTML = `
      <div class="pair-columns">
        <div>
          <div class="pair-col-title">🏳️ Countries <span class="th-hint">(ประเทศ)</span></div>
          <div class="pair-list" id="pair-countries">
            ${leftList.map((item) => `
              <button type="button" class="match-tile" data-side="country" data-id="${item.id}">
                <span class="flag-box" style="width:44px;height:30px;">${getFlagSvg(item.id)}</span>
                <span>${item.country}</span>
              </button>
            `).join("")}
          </div>
        </div>
        <div>
          <div class="pair-col-title">🪪 Nationalities <span class="th-hint">(สัญชาติ)</span></div>
          <div class="pair-list" id="pair-nationalities">
            ${rightList.map((item) => `
              <button type="button" class="match-tile" data-side="nat" data-id="${item.id}">
                <span>✨ ${item.nationality}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </div>
      <div id="match-complete-area"></div>
    `;

    board.querySelectorAll(".match-tile").forEach((btn) => {
      btn.addEventListener("click", () => handlePairTileClick(btn));
    });
  }

  function handlePairTileClick(btn) {
    const side = btn.dataset.side;
    const id = btn.dataset.id;
    if (matchedIds.has(id)) return;

    playTone("click");
    if (side === "country") {
      selectedCountryId = id;
    } else {
      selectedNatId = id;
    }

    document.querySelectorAll(`.match-tile[data-side="${side}"]`).forEach((el) => {
      el.classList.toggle("selected", el.dataset.id === id);
    });

    if (selectedCountryId && selectedNatId) {
      matchMoves += 1;
      const cId = selectedCountryId;
      const nId = selectedNatId;
      selectedCountryId = null;
      selectedNatId = null;

      if (cId === nId) {
        matchedIds.add(cId);
        matchStreak += 1;
        const item = COUNTRIES.find((c) => c.id === cId);
        const pts = 10 + Math.min(matchStreak * 2, 10);
        addScore(pts);
        const newlyStamped = unlockStamp(cId);
        playTone("correct");
        speakEnglish(`${item.country}, ${item.nationality}`);

        document.querySelectorAll(`.match-tile[data-id="${cId}"]`).forEach((el) => {
          el.classList.remove("selected");
          el.classList.add("matched");
          el.disabled = true;
        });

        setMatchFeedback(
          `✅ Great! <strong>${item.country} → ${item.nationality}</strong> (+${pts} pts${newlyStamped ? " • 🛂 Stamp unlocked!" : ""})`,
          "success"
        );
        updateMatchStatsUi();

        if (matchedIds.size === matchRoundCountries.length) {
          finishMatchRound();
        }
      } else {
        matchStreak = 0;
        playTone("wrong");
        const wrongC = document.querySelector(`.match-tile[data-side="country"][data-id="${cId}"]`);
        const wrongN = document.querySelector(`.match-tile[data-side="nat"][data-id="${nId}"]`);
        [wrongC, wrongN].forEach((el) => {
          if (!el) return;
          el.classList.remove("selected");
          el.classList.add("wrong");
          setTimeout(() => el.classList.remove("wrong"), 380);
        });
        setMatchFeedback(
          `❌ Not quite! Try checking the country and nationality ending again. <span class="th-hint">ยังไม่ตรง ลองดูคำลงท้ายสัญชาติใหม่อีกครั้งนะ</span>`,
          "error"
        );
        updateMatchStatsUi();
      }
    }
  }

  function renderMemoryBoard() {
    const board = document.getElementById("match-board");
    const cards = [];
    matchRoundCountries.forEach((item) => {
      cards.push({ id: item.id, kind: "country", label: item.country });
      cards.push({ id: item.id, kind: "nat", label: item.nationality });
    });
    memoryCards = shuffle(cards);

    board.innerHTML = `
      <div class="memory-grid">
        ${memoryCards.map((card, idx) => `
          <button type="button" class="memory-card" data-idx="${idx}" aria-label="Memory card ${idx + 1}">
            <div class="memory-inner">
              <div class="memory-face memory-front">
                <span>🌍</span>
                <small>TAP</small>
              </div>
              <div class="memory-face memory-back">
                ${card.kind === "country"
                  ? `<div class="flag-box" style="width:48px;height:32px;">${getFlagSvg(card.id)}</div><span>${card.label}</span>`
                  : `<span style="color:var(--primary);font-size:1.08rem;">${card.label}</span><small style="color:var(--ink-muted);">Nationality</small>`
                }
              </div>
            </div>
          </button>
        `).join("")}
      </div>
      <div id="match-complete-area"></div>
    `;

    board.querySelectorAll(".memory-card").forEach((btn) => {
      btn.addEventListener("click", () => handleMemoryClick(Number(btn.dataset.idx)));
    });
  }

  function handleMemoryClick(idx) {
    if (memoryLock) return;
    const card = memoryCards[idx];
    if (matchedIds.has(card.id) || flippedIndices.includes(idx)) return;

    playTone("click");
    const cardEl = document.querySelector(`.memory-card[data-idx="${idx}"]`);
    cardEl.classList.add("flipped");
    flippedIndices.push(idx);

    if (flippedIndices.length === 2) {
      matchMoves += 1;
      memoryLock = true;
      const [i1, i2] = flippedIndices;
      const c1 = memoryCards[i1];
      const c2 = memoryCards[i2];

      if (c1.id === c2.id && c1.kind !== c2.kind) {
        matchedIds.add(c1.id);
        matchStreak += 1;
        const item = COUNTRIES.find((c) => c.id === c1.id);
        addScore(15);
        const newlyStamped = unlockStamp(c1.id);
        playTone("correct");
        speakEnglish(`${item.country}, ${item.nationality}`);

        document.querySelector(`.memory-card[data-idx="${i1}"]`).classList.add("matched");
        document.querySelector(`.memory-card[data-idx="${i2}"]`).classList.add("matched");
        flippedIndices = [];
        memoryLock = false;

        setMatchFeedback(
          `✅ Matched <strong>${item.country} ↔ ${item.nationality}</strong>! (+15 pts${newlyStamped ? " • 🛂 Stamp unlocked!" : ""})`,
          "success"
        );
        updateMatchStatsUi();

        if (matchedIds.size === matchRoundCountries.length) {
          finishMatchRound();
        }
      } else {
        matchStreak = 0;
        playTone("wrong");
        updateMatchStatsUi();
        setTimeout(() => {
          document.querySelector(`.memory-card[data-idx="${i1}"]`)?.classList.remove("flipped");
          document.querySelector(`.memory-card[data-idx="${i2}"]`)?.classList.remove("flipped");
          flippedIndices = [];
          memoryLock = false;
        }, 720);
      }
    }
  }

  function finishMatchRound() {
    stopMatchTimer();
    playTone("win");
    const bonus = Math.max(10, 40 - matchMoves * 2);
    addScore(bonus);
    const area = document.getElementById("match-complete-area");
    if (area) {
      area.innerHTML = `
        <div class="match-complete-card">
          <h3>🎉 Round Complete! ยอดเยี่ยมมาก!</h3>
          <p>Time: <strong>${formatTime(matchSeconds)}</strong> • Moves: <strong>${matchMoves}</strong> • Speed Bonus: <strong>+${bonus} ⭐</strong></p>
          <button type="button" class="action-btn" id="btn-play-again-match">Play Another Round 🔄</button>
        </div>
      `;
      document.getElementById("btn-play-again-match").addEventListener("click", startNewMatchRound);
    }
  }

  // ==================== MODE 3: CULTURE EXPLORER ====================
  function renderCultureExplorer() {
    const pinsLayer = document.getElementById("map-pins-layer");
    const strip = document.getElementById("culture-country-strip");

    pinsLayer.innerHTML = COUNTRIES.map((item) => {
      const explored = state.stamps.includes(item.id);
      const active = item.id === selectedCultureId;
      return `
        <button
          type="button"
          class="map-pin ${explored ? "explored" : ""} ${active ? "active" : ""}"
          style="left:${item.pin.x}%; top:${item.pin.y}%;"
          data-id="${item.id}"
          title="${item.country} (${item.nationality})"
        >
          <span>${item.code}</span>
        </button>
      `;
    }).join("");

    strip.innerHTML = COUNTRIES.map((item) => `
      <button type="button" class="strip-btn ${item.id === selectedCultureId ? "active" : ""}" data-id="${item.id}">
        <span class="strip-flag">${getFlagSvg(item.id)}</span>
        <span>${item.code}</span>
      </button>
    `).join("");

    pinsLayer.querySelectorAll(".map-pin").forEach((btn) => {
      btn.addEventListener("click", () => selectCultureCountry(btn.dataset.id));
    });
    strip.querySelectorAll(".strip-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectCultureCountry(btn.dataset.id));
    });

    renderCultureDetail(selectedCultureId);
  }

  function selectCultureCountry(id) {
    selectedCultureId = id;
    playTone("click");
    renderCultureExplorer();
  }

  function renderCultureDetail(id) {
    const item = COUNTRIES.find((c) => c.id === id) || COUNTRIES[0];
    const isStamped = state.stamps.includes(item.id);
    const detail = document.getElementById("culture-detail");

    detail.innerHTML = `
      <div class="culture-hero">
        <div class="flag-box">${getFlagSvg(item.id)}</div>
        <div style="flex:1;">
          <h3>${item.country} — ${item.nationality}</h3>
          <div class="thai-country-sub th-hint">${item.countryTh} (${item.nationalityTh})</div>
          <div class="culture-meta-badges">
            <span class="meta-pill">🏛️ Capital: ${item.capital}</span>
            <span class="meta-pill">🗣️ ${item.language}</span>
            <span class="meta-pill">${isStamped ? "✅ Stamped" : "🔒 Not Stamped"}</span>
          </div>
        </div>
        <button type="button" id="btn-culture-speak" class="mini-speak-btn">🔊 Listen</button>
      </div>

      <div class="culture-facts-grid">
        <div class="fact-box">
          <div class="fact-label">👋 Greeting</div>
          <div class="fact-value">"${item.greeting}"</div>
          <div class="th-hint" style="margin-top:4px;margin-left:0;">${item.greetingNoteTh}</div>
        </div>
        <div class="fact-box">
          <div class="fact-label">🍽️ Famous Food</div>
          <div class="fact-value">${item.food}</div>
        </div>
        <div class="fact-box">
          <div class="fact-label">🗼 Landmark</div>
          <div class="fact-value">${item.landmark}</div>
        </div>
        <div class="fact-box">
          <div class="fact-label">🎉 Tradition / Festival</div>
          <div class="fact-value">${item.festival}</div>
        </div>
      </div>

      <div class="etiquette-box">
        <strong>💡 Cultural Etiquette &amp; Fun Fact:</strong><br />
        ${item.etiquette}
        <div class="th-hint" style="margin-top:6px;margin-left:0;">${item.etiquetteTh}</div>
      </div>

      <div class="culture-mini-check">
        <strong>🎯 Quick Culture Check (ตอบถูกเพื่อรับตราประทับ ${item.code}):</strong>
        <p style="margin:6px 0 0;font-weight:700;">${item.miniQuestion}</p>
        <div class="mini-check-options">
          ${item.miniOptions.map((opt, idx) => `
            <button type="button" class="mini-opt-btn" data-opt-idx="${idx}">${opt}</button>
          `).join("")}
        </div>
        <div id="mini-check-msg" style="margin-top:8px;font-weight:700;font-size:0.88rem;"></div>
      </div>
    `;

    document.getElementById("btn-culture-speak").addEventListener("click", () => {
      speakEnglish(`${item.country}. Nationality: ${item.nationality}. Greeting: ${item.greeting}. Famous food: ${item.food}.`);
    });

    detail.querySelectorAll(".mini-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.optIdx);
        const msgEl = document.getElementById("mini-check-msg");
        if (chosen === item.miniAnswer) {
          btn.classList.add("correct");
          detail.querySelectorAll(".mini-opt-btn").forEach((b) => (b.disabled = true));
          playTone("correct");
          const newly = unlockStamp(item.id);
          addScore(newly ? 20 : 5);
          msgEl.style.color = "#166534";
          msgEl.textContent = newly
            ? `🎉 Correct! You earned the ${item.country} Passport Stamp (+20 ⭐)!`
            : `✅ Correct! (+5 ⭐)`;
          renderCultureExplorerPinsOnly();
        } else {
          btn.classList.add("wrong");
          playTone("wrong");
          msgEl.style.color = "#991b1b";
          msgEl.textContent = "❌ Try again! Read the Culture Card above for a clue.";
        }
      });
    });
  }

  function renderCultureExplorerPinsOnly() {
    document.querySelectorAll(".map-pin").forEach((pin) => {
      pin.classList.toggle("explored", state.stamps.includes(pin.dataset.id));
    });
  }

  // ==================== MODE 4: CHALLENGE QUIZ ====================
  function buildQuizPool(topic) {
    const grammarPool = COUNTRIES.map((item) => {
      const distractors = shuffle(COUNTRIES.filter((c) => c.id !== item.id))
        .slice(0, 3)
        .map((d) => d.nationality);
      const options = shuffle([item.nationality, ...distractors]);
      const pronouns = ["He", "She", "I"];
      const p = pronouns[Math.floor(Math.random() * pronouns.length)];
      const verb = p === "I" ? "am" : "is";
      const countryInSent = item.countryInSentence || item.country;
      const prompt = p === "I"
        ? `I'm from ${countryInSent}. I am ____.`
        : `Alex is from ${countryInSent}. ${p === "He" ? "He" : "She"} ${verb} ____.`;

      return {
        type: "grammar",
        prompt,
        thHint: `มาจาก${item.countryTh} → ใช้คำศัพท์สัญชาติใด?`,
        options,
        answer: options.indexOf(item.nationality),
        explain: `"${item.country}" uses the nationality "${item.nationality}".`,
        speak: prompt.replace("____", item.nationality)
      };
    });

    const culturePool = COUNTRIES.map((item) => ({
      type: "culture",
      prompt: `[${item.country}] ${item.miniQuestion}`,
      thHint: `คำถามวัฒนธรรมของ${item.countryTh}`,
      options: item.miniOptions.slice(),
      answer: item.miniAnswer,
      explain: `${item.etiquette}`,
      speak: `${item.miniQuestion} ${item.miniOptions[item.miniAnswer]}`
    }));

    let combined = [];
    if (topic === "grammar") combined = grammarPool;
    else if (topic === "culture") combined = culturePool;
    else combined = [...grammarPool, ...culturePool];

    return shuffle(combined).slice(0, 10);
  }

  function startNewQuiz() {
    const topic = document.getElementById("quiz-topic-select").value;
    quizQuestions = buildQuizPool(topic);
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    renderQuizStep();
  }

  function renderQuizStep() {
    const container = document.getElementById("quiz-container");
    if (quizIndex >= quizQuestions.length) {
      playTone("win");
      const pct = Math.round((quizScore / quizQuestions.length) * 100);
      container.innerHTML = `
        <div class="quiz-summary">
          <div style="font-size:2.8rem;">🏆</div>
          <h3>Quiz Complete!</h3>
          <div class="quiz-big-score">${quizScore} / ${quizQuestions.length} (${pct}%)</div>
          <p>${pct >= 80 ? "Awesome job! You're a World Culture Champion! 🌟" : "Great effort! Try Culture Explorer or Study Cards to review and play again! 💪"}</p>
          <button type="button" id="btn-retry-quiz" class="action-btn">Play Another Quiz 🚀</button>
        </div>
      `;
      document.getElementById("btn-retry-quiz").addEventListener("click", startNewQuiz);
      return;
    }

    const q = quizQuestions[quizIndex];
    const progressPct = ((quizIndex + 1) / quizQuestions.length) * 100;

    container.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-progress-row">
          <span>Question ${quizIndex + 1} of ${quizQuestions.length}</span>
          <span>Quiz Score: ${quizScore} ⭐</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${progressPct}%"></div>
        </div>
        <div class="quiz-question-text">${q.prompt}</div>
        <div class="th-hint" style="margin-left:0;">${q.thHint}</div>

        <div class="quiz-options">
          ${q.options.map((opt, idx) => `
            <button type="button" class="quiz-opt-btn" data-idx="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>
          `).join("")}
        </div>
        <div id="quiz-explain-slot"></div>
      </div>
    `;

    container.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleQuizAnswer(Number(btn.dataset.idx)));
    });
  }

  function handleQuizAnswer(chosenIdx) {
    if (quizAnswered) return;
    quizAnswered = true;
    const q = quizQuestions[quizIndex];
    const isCorrect = chosenIdx === q.answer;

    document.querySelectorAll(".quiz-opt-btn").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add("correct");
      else if (idx === chosenIdx) btn.classList.add("wrong");
    });

    if (isCorrect) {
      quizScore += 1;
      addScore(10);
      playTone("correct");
    } else {
      playTone("wrong");
    }
    speakEnglish(q.speak);

    const slot = document.getElementById("quiz-explain-slot");
    slot.innerHTML = `
      <div class="quiz-explain">
        <div>
          <strong>${isCorrect ? "✅ Correct! (+10 ⭐)" : "❌ Good try!"}</strong>
          <div style="font-size:0.9rem;color:var(--ink-muted);margin-top:2px;">${q.explain}</div>
        </div>
        <button type="button" id="btn-next-question" class="action-btn">
          ${quizIndex + 1 < quizQuestions.length ? "Next Question →" : "See Results 🏆"}
        </button>
      </div>
    `;

    document.getElementById("btn-next-question").addEventListener("click", () => {
      quizIndex += 1;
      quizAnswered = false;
      renderQuizStep();
    });
  }

  // ==================== MODE 5: MY PASSPORT ====================
  function getRank(stampCount) {
    if (stampCount >= 12) return "Global Master 🏆";
    if (stampCount >= 8) return "Culture Ambassador 🌍";
    if (stampCount >= 4) return "World Traveler ✈️";
    return "Explorer Novice 🧭";
  }

  function renderPassport() {
    const count = state.stamps.length;
    document.getElementById("passport-stamp-count").textContent = `${count} / ${COUNTRIES.length}`;
    document.getElementById("passport-rank").textContent = getRank(count);

    const nameInput = document.getElementById("student-name-input");
    if (nameInput.value !== state.studentName) {
      nameInput.value = state.studentName;
    }

    const grid = document.getElementById("passport-stamps-grid");
    grid.innerHTML = COUNTRIES.map((item) => {
      const unlocked = state.stamps.includes(item.id);
      return `
        <div class="stamp-slot ${unlocked ? "unlocked" : ""}">
          <div class="flag-box">${getFlagSvg(item.id)}</div>
          <div style="font-family:'Fredoka',sans-serif;font-size:1.05rem;">${item.country}</div>
          <div style="font-size:0.86rem;font-weight:700;color:var(--primary);">${item.nationality}</div>
          <div class="stamp-seal">${unlocked ? `✓ ${item.code} STAMPED` : "LOCKED"}</div>
        </div>
      `;
    }).join("");
  }

  // ==================== INITIALIZATION ====================
  function init() {
    updateHud();
    renderStudyCards();

    // Navigation tabs
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchMode(tab.dataset.mode));
    });

    // Top bar toggles
    document.getElementById("btn-thai-toggle").addEventListener("click", () => {
      state.showThai = !state.showThai;
      saveState();
      updateHud();
    });

    document.getElementById("btn-sound-toggle").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      saveState();
      updateHud();
    });

    // Study filter chips
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        studyFilter = chip.dataset.filter;
        document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderStudyCards();
      });
    });

    document.getElementById("btn-speak-dialogue").addEventListener("click", () => {
      speakEnglish("Where are you from? I'm from Thailand. I'm Thai.");
    });

    // Match submode & reset
    document.querySelectorAll(".submode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        matchSubMode = btn.dataset.matchType;
        document.querySelectorAll(".submode-btn").forEach((b) => b.classList.toggle("active", b === btn));
        startNewMatchRound();
      });
    });
    document.getElementById("btn-new-match").addEventListener("click", startNewMatchRound);

    // Quiz controls
    document.getElementById("btn-start-quiz").addEventListener("click", startNewQuiz);
    document.getElementById("quiz-topic-select").addEventListener("change", startNewQuiz);

    // Passport student name & reset
    document.getElementById("student-name-input").addEventListener("input", (e) => {
      state.studentName = e.target.value;
      saveState();
    });

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (window.confirm("Reset all Passport Stamps and Score? (รีเซ็ตคะแนนและตราประทับทั้งหมด?)")) {
        state = { ...defaultState, showThai: state.showThai, soundOn: state.soundOn };
        saveState();
        updateHud();
        renderPassport();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
