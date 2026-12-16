const QUESTIONS = [
  {
    text: "Okuldan eve koşarak geldin, televizyonda ilk hangi çizgi filmi açarsın?",
    options: [
      { label: "Sürekli Dizi — Mordecai ve Rigby kaosunu izlemeden ödev yapılmaz", key: "cartoon", points: { culture: 20, reflex: 10 } },
      { label: "Gumball — absürt mizahıyla akşam yemeğine kadar gülmek", key: "cartoon", points: { culture: 20, patience: 10 } },
      { label: "Ben 10 — saate vurup uzaylıya dönüşme hayali kurmak", key: "gamer", points: { culture: 15, slipper: 15 } },
      { label: "Bakugan / Beyblade — ertesi gün okul bahçesinde kapışmaya hazırlanmak", key: "backrow", points: { economy: 10, reflex: 15 } }
    ]
  },
  {
    text: "Oyun Skor veya Kral Oyun açıldı! Kardeşinle/arkadaşınla tek klavyede ne yapıyorsunuz?",
    options: [
      { label: "Ateş ve Su'da bilerek yanlış tuşa basıp kavgayı başlatırım", key: "gamer", points: { patience: -5, reflex: 20 } },
      { label: "Kafa Topu'nda rakibin yönünü şaşırtmak için taktik kurarım", key: "gamer", points: { reflex: 20, culture: 15 } },
      { label: "Ben oynarken diğerine sadece 'izle ve öğren' görevi veririm", key: "backrow", points: { patience: 15, economy: 10 } },
      { label: "GTA Vice City'de 'PANZER' yazıp bilgisayar donana kadar kaçarım", key: "gamer", points: { slipper: 20, culture: 15 } }
    ]
  },
  {
    text: "2010'larda teneffüs zili çaldı, cebinde son 5 TL var. Kantinde hamlen ne?",
    options: [
      { label: "Ütü tost + ayran alıp sıranın önünde son saniye yerim", key: "canteen", points: { economy: 25, reflex: 10 } },
      { label: "Simit + meyve suyu + kalan bozuklukla cino/jelibon yatırımı", key: "canteen", points: { economy: 30 } },
      { label: "Sırada beklemeyip arkadaştan 'bir ısırık versene' vergisi alırım", key: "backrow", points: { economy: 20, slipper: 10 } },
      { label: "Parayı harcamayıp okul çıkışı internet kafeye saklarım", key: "gamer", points: { economy: 15, culture: 15 } }
    ]
  },
  {
    text: "Teneffüste sınıftaki akıllı tahtadan şarkı/video açtınız, koridordan öğretmen ayak sesi geldi!",
    options: [
      { label: "Alt+F4 refleksiyle 0.4 saniyede masaüstünü açarım", key: "leader", points: { reflex: 30 } },
      { label: "Tahtanın önünü kapatıp 'hocam ödevi açıyorduk' derim", key: "backrow", points: { slipper: 20, reflex: 15 } },
      { label: "Ben masumca sırama oturur, işi başlatana bakarım", key: "canteen", points: { patience: 20, slipper: 10 } },
      { label: "USB belleği çekip cebime atarım, hiçbir kanıt kalmaz", key: "gamer", points: { reflex: 20, slipper: 15 } }
    ]
  },
  {
    text: "Misafir çocuğu odana girdi ve bilgisayarına göz dikti. Savunma stratejin ne?",
    options: [
      { label: "İkinci bozuk kolu/klavyeyi verip 'sen bunu sür' derim", key: "gamer", points: { patience: 20, economy: 15 } },
      { label: "Kayıtlı GTA/PES dosyasını gizleyip yeni boş oyun açarım", key: "leader", points: { patience: 25, reflex: 10 } },
      { label: "Şifre ekranını açıp 'bilgisayar bozuk' yalanına yatarım", key: "backrow", points: { slipper: 20, patience: 15 } },
      { label: "Sabırla izlerim ama içimden anne-babaya işaret gönderirim", key: "canteen", points: { patience: 30 } }
    ]
  },
  {
    text: "Okul gezisi otobüsüne bindiniz. Koltuk ve yolculuk stratejin nedir?",
    options: [
      { label: "En arka beşli! Cips açılır, Bluetooth hoparlörden şarkı çalar", key: "backrow", points: { culture: 20, economy: 10 } },
      { label: "Orta cam kenarı, kulaklık takılı ve çantada gizli bisküvi stoğu", key: "canteen", points: { economy: 20, patience: 15 } },
      { label: "Şoförün arkası; bütün sınıfı gaza getiren marşları başlatırım", key: "leader", points: { culture: 15, reflex: 15 } },
      { label: "Telefon/PSP ile en sevdiğim oyunu bitirip manzarayı boş veririm", key: "gamer", points: { patience: 10, culture: 15 } }
    ]
  },
  {
    text: "Gece saat 23:30, yorganın altında gizlice oyun/video açtın ama koridorda ışık yandı!",
    options: [
      { label: "Cihazı yastığın altına sokup anında derin uyku horultusuna geçerim", key: "backrow", points: { slipper: 30, reflex: 15 } },
      { label: "Ses kısıp ekran parlaklığını sıfıra çekerim, radar gibiyimdir", key: "gamer", points: { reflex: 25, slipper: 15 } },
      { label: "Tuvalete kalkmış gibi yapıp yakalanmayı sıfıra indiririm", key: "leader", points: { slipper: 20, patience: 15 } },
      { label: "Hiç risk almam, erken uyuyup sabah 06:30'da çizgi film açarım", key: "cartoon", points: { culture: 20, patience: 20 } }
    ]
  },
  {
    text: "Karne günü elinde şeffaf poşet dosya ile eve yürüyorsun. İlk hamlen ne?",
    options: [
      { label: "Belgeyi en üste koyup mahalleye göstere göstere eve girerim", key: "leader", points: { economy: 15, culture: 15 } },
      { label: "İyi notları öne katlayıp en kötüsünü son sayfaya saklarım", key: "backrow", points: { slipper: 25, economy: 10 } },
      { label: "Karne hediyesi olarak bakkal/kantin ödülünü önceden pazarlığa açarım", key: "canteen", points: { economy: 25, slipper: 10 } },
      { label: "'Karne önemli değil, yaz tatili başladı!' diye arkadaşlarla koşarım", key: "cartoon", points: { culture: 20, reflex: 15 } }
    ]
  }
];

const PERSONAS = {
  canteen: {
    title: "Kantin Ekonomisti",
    stamp: "ÜSTÜN BAŞARI",
    desc: "5 TL ile koca teneffüsü yöneten efsane sensin. Tost sırasını kokusundan tahmin eder, bozuk parayı milimetrik hesaplarsın."
  },
  backrow: {
    title: "Arka Sıra Efsanesi",
    stamp: "ONUR BELGESİ",
    desc: "Okul gezisinin en arka beşlisi, sınıfın kriz yöneticisi! Öğretmen ayak sesini 15 metreden duyar, her yakalanmadan kahkaha çıkarırsın."
  },
  gamer: {
    title: "Oyun Skor Şampiyonu",
    stamp: "TAKDİR",
    desc: "Ateş ve Su'da tek klavye savaşçısı, GTA şifrelerinin yürüyen ansiklopedisisin. Misafir çocuğuna karşı 3 katmanlı savunman var."
  },
  leader: {
    title: "Teneffüs Lideri",
    stamp: "TAKDİR",
    desc: "Akıllı tahtayı 0.4 saniyede kapatan refleks, okul bahçesinin oyun kurucusu! Her sınıf grubunun senin gibi bir kurtarıcıya ihtiyacı vardı."
  },
  cartoon: {
    title: "Çizgi Film Gurmesi",
    stamp: "TEŞEKKÜR",
    desc: "Okul dönüşü kumanda senin elindeyse akşam yemeğine kadar kimse kanalı değiştiremez. Sürekli Dizi ve Gumball replikleri hâlâ ezberinde."
  }
};

const state = {
  index: 0,
  nickname: "",
  keyCounts: { canteen: 0, backrow: 0, gamer: 0, leader: 0, cartoon: 0 },
  stats: { economy: 65, reflex: 65, slipper: 65, culture: 65, patience: 65 },
  result: null
};

const screenStart = document.getElementById("screen-start");
const screenQuiz = document.getElementById("screen-quiz");
const screenResult = document.getElementById("screen-result");
const nicknameInput = document.getElementById("nickname-input");
const btnStart = document.getElementById("btn-start");
const progressLabel = document.getElementById("progress-label");
const progressPercent = document.getElementById("progress-percent");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");

const resultStudent = document.getElementById("result-student");
const resultPersona = document.getElementById("result-persona");
const resultSummary = document.getElementById("result-summary");
const karneStamp = document.getElementById("karne-stamp");
const gradesList = document.getElementById("grades-list");
const copyFeedback = document.getElementById("copy-feedback");

function showScreen(target) {
  [screenStart, screenQuiz, screenResult].forEach((el) => {
    const active = el === target;
    el.hidden = !active;
    el.classList.toggle("active", active);
  });
}

function clampScore(value) {
  return Math.max(58, Math.min(100, value));
}

function startQuiz() {
  state.index = 0;
  state.nickname = nicknameInput.value.trim() || "2010'lar Efsanesi";
  state.keyCounts = { canteen: 0, backrow: 0, gamer: 0, leader: 0, cartoon: 0 };
  state.stats = { economy: 65, reflex: 65, slipper: 65, culture: 65, patience: 65 };
  state.result = null;
  copyFeedback.textContent = "";
  showScreen(screenQuiz);
  renderQuestion();
}

function renderQuestion() {
  const q = QUESTIONS[state.index];
  const step = state.index + 1;
  const pct = Math.round((step / QUESTIONS.length) * 100);

  progressLabel.textContent = `Soru ${step} / ${QUESTIONS.length}`;
  progressPercent.textContent = `%${pct}`;
  progressBar.style.width = `${pct}%`;
  questionText.textContent = q.text;

  optionsList.innerHTML = "";
  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt.label;
    btn.addEventListener("click", () => selectOption(opt));
    optionsList.appendChild(btn);
  });
}

function selectOption(opt) {
  state.keyCounts[opt.key] += 1;
  Object.entries(opt.points).forEach(([statKey, delta]) => {
    state.stats[statKey] += delta;
  });

  if (state.index + 1 < QUESTIONS.length) {
    state.index += 1;
    renderQuestion();
  } else {
    finalizeResult();
  }
}

function finalizeResult() {
  const topKey = Object.entries(state.keyCounts).sort((a, b) => b[1] - a[1])[0][0];
  const persona = PERSONAS[topKey];
  const grades = [
    { name: "Kantin Ekonomisi", score: clampScore(state.stats.economy) },
    { name: "Teneffüs Refleksi", score: clampScore(state.stats.reflex) },
    { name: "Anne Terliği Kaçış", score: clampScore(state.stats.slipper) },
    { name: "Çizgi Film & Oyun Kültürü", score: clampScore(state.stats.culture) },
    { name: "Misafir Çocuğu Sabrı", score: clampScore(state.stats.patience) }
  ];

  state.result = {
    student: state.nickname,
    persona,
    grades
  };

  resultStudent.textContent = state.result.student;
  resultPersona.textContent = persona.title;
  resultSummary.textContent = persona.desc;
  karneStamp.textContent = persona.stamp;

  gradesList.innerHTML = "";
  grades.forEach((g) => {
    const row = document.createElement("div");
    row.className = "grade-row";
    row.innerHTML = `<span>${g.name}</span><span class="grade-score">${g.score} / 100</span>`;
    gradesList.appendChild(row);
  });

  showScreen(screenResult);
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function downloadStoryCard() {
  if (!state.result) return;
  const canvas = document.getElementById("story-canvas");
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 1920);
  grad.addColorStop(0, "#101933");
  grad.addColorStop(0.55, "#152242");
  grad.addColorStop(1, "#0b1020");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1920);

  ctx.fillStyle = "#f6b73c";
  ctx.font = "800 32px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("2010'LAR ÇOCUKLUK KARNESİ", 540, 210);

  ctx.fillStyle = "#fff6e0";
  ctx.font = "900 54px 'Segoe UI', sans-serif";
  ctx.fillText(state.result.persona.title.toUpperCase(), 540, 286);

  // Paper card
  ctx.fillStyle = "#fcf5e3";
  roundRect(ctx, 90, 350, 900, 1140, 36);
  ctx.fill();

  ctx.strokeStyle = "#d4b97c";
  ctx.lineWidth = 8;
  roundRect(ctx, 90, 350, 900, 1140, 36);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#6f5b33";
  ctx.font = "800 24px 'Segoe UI', sans-serif";
  ctx.fillText("VELET BÜYÜDÜ İLKÖĞRETİM & ORTAOKULU", 145, 430);

  ctx.fillStyle = "#1d2233";
  ctx.font = "900 40px 'Segoe UI', sans-serif";
  ctx.fillText(`Öğrenci: ${state.result.student}`, 145, 495);

  // Stamp
  ctx.save();
  ctx.translate(825, 465);
  ctx.rotate(-0.1);
  ctx.strokeStyle = "#c62828";
  ctx.lineWidth = 5;
  ctx.strokeRect(-125, -36, 250, 68);
  ctx.fillStyle = "#c62828";
  ctx.textAlign = "center";
  ctx.font = "900 26px 'Segoe UI', sans-serif";
  ctx.fillText(state.result.persona.stamp, 0, 8);
  ctx.restore();

  ctx.textAlign = "left";
  ctx.fillStyle = "#2f364b";
  ctx.font = "600 28px 'Segoe UI', sans-serif";
  wrapCanvasText(ctx, state.result.persona.desc, 145, 575, 790, 40);

  let y = 760;
  state.result.grades.forEach((g) => {
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, 145, y, 790, 108, 20);
    ctx.fill();

    ctx.strokeStyle = "rgba(29,34,51,0.12)";
    ctx.lineWidth = 2;
    roundRect(ctx, 145, y, 790, 108, 20);
    ctx.stroke();

    ctx.fillStyle = "#1d2233";
    ctx.font = "700 30px 'Segoe UI', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(g.name, 180, y + 64);

    ctx.fillStyle = "#208c55";
    ctx.font = "900 34px 'Segoe UI', sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`${g.score} / 100`, 900, y + 65);
    y += 126;
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffcb57";
  ctx.font = "800 34px 'Segoe UI', sans-serif";
  ctx.fillText("Senin karnen ne çıktı? Testi çöz → @veletbuyudu", 540, 1615);

  ctx.fillStyle = "#b6c2dc";
  ctx.font = "600 26px 'Segoe UI', sans-serif";
  ctx.fillText("Hikayende paylaş · @veletbuyudu'yu etiketle", 540, 1670);

  const link = document.createElement("a");
  link.download = "veletbuyudu-2010lar-karnem.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  copyFeedback.textContent = "Hikaye kartın PNG olarak indirildi! Hikayende @veletbuyudu'yu etiketleyebilirsin.";
}

async function copyCommentText() {
  if (!state.result) return;
  const topGrade = [...state.result.grades].sort((a, b) => b.score - a.score)[0];
  const msg = `2010'lar karnem: ${state.result.persona.title} (${state.result.persona.stamp}) · En yüksek notum: ${topGrade.name} ${topGrade.score}/100 🎒 @veletbuyudu`;

  try {
    await navigator.clipboard.writeText(msg);
    copyFeedback.textContent = "Yorum metni kopyalandı! Reels yorumuna yapıştırabilirsin.";
  } catch {
    copyFeedback.textContent = msg;
  }
}

btnStart.addEventListener("click", startQuiz);
document.getElementById("btn-download-story").addEventListener("click", downloadStoryCard);
document.getElementById("btn-copy-comment").addEventListener("click", copyCommentText);
document.getElementById("btn-retry").addEventListener("click", () => showScreen(screenStart));
