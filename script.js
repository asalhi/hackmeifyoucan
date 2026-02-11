const HINT_DELAY_MS = 5 * 60 * 1000;
const ALLOWED_GRADES = new Set(["تاسع أ", "تاسع ب", "تاسع ج"]);

const levels = [
  {
    type: "choice",
    icon: "🔐",
    gameLabel: "اختيار من متعدد",
    difficulty: "سهل",
    title: "بوابة كلمة المرور",
    story: "ليث يحتاج كلمة مرور قوية لفتح أول بوابة.",
    didYouKnow: "الكلمات القصيرة مثل 123456 تُخترق خلال ثوانٍ قليلة.",
    question: "اختر كلمة المرور الأقوى:",
    choices: ["123456", "abc123", "S@fe_2026#", "000000"],
    answers: ["S@fe_2026#"],
    hint: "الأقوى فيها حروف كبيرة وصغيرة وأرقام ورموز.",
    placeholder: "اختر أو اكتب الإجابة...",
  },
  {
    type: "missing-word",
    icon: "📩",
    gameLabel: "كلمة ناقصة",
    difficulty: "سهل",
    title: "رسالة مريبة",
    story: "ريم استلمت رسالة: 'اربح جائزة الآن واضغط الرابط'.",
    didYouKnow: "المخترقون يكتبون كلمات مستعجلة مثل: الآن، فورًا، عاجل.",
    question: "أكمل الجملة: هذا الهجوم يسمى ____.",
    sentence: "هذا الهجوم يسمى ____ لأنه يخدع المستخدم ليعطي بياناته.",
    chips: ["تصيد", "تشفير", "نسخ احتياطي", "تحديث"],
    answers: ["تصيد", "التصيد"],
    hint: "هو خداع عبر رسالة أو رابط مزيف.",
    placeholder: "اكتب الكلمة الناقصة...",
  },
  {
    type: "true-false",
    icon: "✅",
    gameLabel: "صح أم خطأ",
    difficulty: "سهل",
    title: "قرار سريع",
    story: "جاءك رمز تحقق OTP على الهاتف.",
    didYouKnow: "رمز التحقق مثل مفتاح باب البيت، لا يُشارك مع أي أحد.",
    question: "العبارة: مشاركة رمز التحقق مع صديق مقرّب أمر آمن.",
    answers: ["خطأ", "غلط", "false"],
    hint: "حتى الصديق لا يحتاج رمز دخول حسابك.",
    placeholder: "سيتم تعبئة الإجابة تلقائيًا...",
  },
  {
    type: "choice",
    icon: "🌐",
    gameLabel: "اختيار الرابط",
    difficulty: "سهل",
    title: "الرابط الصحيح",
    story: "عليك دخول منصة المدرسة بالرابط الآمن فقط.",
    didYouKnow: "وجود HTTPS لا يكفي وحده، يجب أيضًا التأكد من اسم الموقع الصحيح.",
    question: "اختر الرابط الأكثر أمانًا:",
    choices: [
      "http://school-login-free.net",
      "https://school.edu",
      "https://school.edu.fake.ru",
      "https://gift-school.com",
    ],
    answers: ["https://school.edu", "school.edu"],
    hint: "اختر الرابط الرسمي المختصر بدون كلمات غريبة.",
    placeholder: "الصق الرابط أو اختره...",
  },
  {
    type: "morse",
    icon: "📡",
    gameLabel: "فك مورس",
    difficulty: "سهل",
    title: "غرفة الإشارة",
    story: "رسالة مورس وصلت من مركز الأمن المدرسي.",
    didYouKnow: "VPN ينشئ قناة أكثر أمانًا عند استخدام شبكة عامة.",
    question: "فك الشيفرة واكتب كلمة المرور:",
    morse: "...- .--. -.",
    morseHelp: "V=...-   P=.--.   N=-.",
    answers: ["vpn"],
    hint: "كل مجموعة نقاط وشرطات تمثل حرفًا واحدًا.",
    placeholder: "اكتب الكلمة الناتجة...",
  },
  {
    type: "hidden-letters",
    icon: "🔍",
    gameLabel: "حروف مخفية",
    difficulty: "سهل",
    title: "شاشة الحروف",
    story: "ليث أخفى كلمة المرور داخل شبكة أحرف.",
    didYouKnow: "حرف S في HTTPS يعني أن الاتصال مشفر بدرجة أفضل.",
    question: "اجمع الحروف المميزة لتكوين كلمة الأمان:",
    grid: ["HAXQWTKS", "MTQPEROU", "RCTSGMXA", "BEPHTJER", "ULSNRQPC"],
    target: "HTTPS",
    targetIndexes: [0, 1, 2, 2, 2],
    answers: ["https"],
    hint: "اقرأ الحرف المميز في كل سطر من الأعلى للأسفل.",
    placeholder: "اكتب الكلمة...",
  },
  {
    type: "scramble",
    icon: "🧱",
    gameLabel: "ترتيب أحرف",
    difficulty: "متوسط بسيط",
    title: "بوابة الشبكة",
    story: "ريم تريد تفعيل الحارس الأمني للشبكة.",
    didYouKnow: "الجدار الناري يفلتر البيانات ويمنع اتصالات مشبوهة.",
    question: "رتّب الأحرف لتكوين كلمة: جدار ناري",
    tiles: ["ر", "ا", "ن", "ي", "ا", "د", "ر", "ج"],
    answers: ["جدارناري", "جدار ناري", "جدارالحماية", "firewall"],
    hint: "الكلمة من جزأين: جدار + ناري.",
    placeholder: "تُبنى الإجابة تلقائيًا عند الضغط...",
  },
  {
    type: "multi-select",
    icon: "🛡️",
    gameLabel: "اختيار متعدد",
    difficulty: "سهل",
    title: "روتين آمن",
    story: "اختر العادات الصحيحة قبل استخدام أجهزة المعمل.",
    didYouKnow: "العادة الآمنة اليومية تقلل مشاكل الاختراق أكثر من الحلول المتأخرة.",
    question: "اختر خيارين صحيحين:",
    options: [
      "تثبيت تحديثات الجهاز",
      "فتح أي رابط مجهول",
      "استخدام كلمة مرور قوية وفريدة",
      "إيقاف قفل الشاشة",
    ],
    required: [0, 2],
    answerWord: "safe",
    answers: ["safe"],
    hint: "اختر ما يزيد الأمان فعلًا، وليس ما يسهّل الاختراق.",
    placeholder: "سيتم إنشاء كلمة المرور تلقائيًا...",
  },
  {
    type: "order",
    icon: "📋",
    gameLabel: "ترتيب خطوات",
    difficulty: "سهل",
    title: "خطة التصرف",
    story: "وصلت رسالة فيها رابط مجهول. ما التصرف الصحيح؟",
    didYouKnow: "التبليغ السريع عن الرسائل المريبة يحمي بقية الطلاب أيضًا.",
    question: "رتّب الخطوات من الأولى إلى الأخيرة:",
    steps: [
      "لا تضغط على الرابط",
      "اعرض الرسالة على المعلم أو ولي الأمر",
      "احذف الرسالة وبلّغ عنها",
    ],
    correctOrder: [0, 1, 2],
    answerWord: "وعي",
    answers: ["وعي"],
    hint: "ابدأ دائمًا بمنع الخطر أولًا: لا تضغط الرابط.",
    placeholder: "يتكوّن الجواب تلقائيًا عند الترتيب الصحيح...",
  },
  {
    type: "code-number",
    icon: "🔢",
    gameLabel: "شيفرة أرقام",
    difficulty: "سهل",
    title: "القفل الأخير",
    story: "آخر قفل يطلب منك فك رمز بسيط.",
    didYouKnow: "التعلم المبكر للأمن الرقمي يحميك في المدرسة والجامعة والعمل.",
    question: "حوّل الأرقام إلى حروف (A=1 ... Z=26): 19 - 1 - 6 - 5",
    codeHint: "مثال: 1=A ، 2=B ، 3=C",
    answers: ["safe"],
    hint: "19=S ، 1=A ، 6=F ، 5=E",
    placeholder: "اكتب الكلمة الناتجة...",
  },
];

const state = {
  gameStarted: false,
  levelIndex: 0,
  selectedChecks: new Set(),
  scrambleBuilt: [],
  orderBuilt: [],
  hintAvailableAt: 0,
  hintTimerId: null,
  studentProfile: null,
};

const studentGate = document.getElementById("studentGate");
const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentGrade = document.getElementById("studentGrade");
const studentSaveStatus = document.getElementById("studentSaveStatus");
const studentBadge = document.getElementById("studentBadge");

const levelBadge = document.getElementById("levelBadge");
const levelTitle = document.getElementById("levelTitle");
const levelStory = document.getElementById("levelStory");
const levelMeta = document.getElementById("levelMeta");
const didYouKnow = document.getElementById("didYouKnow");
const levelQuestion = document.getElementById("levelQuestion");
const puzzleArea = document.getElementById("puzzleArea");
const choicesContainer = document.getElementById("choicesContainer");
const answerInput = document.getElementById("answerInput");
const checkBtn = document.getElementById("checkBtn");
const hintBtn = document.getElementById("hintBtn");
const hintStatus = document.getElementById("hintStatus");
const resetBtn = document.getElementById("resetBtn");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const levelCard = document.getElementById("levelCard");

function normalizeText(value) {
  return (value || "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\s+/g, "")
    .replace(/[^\p{L}\p{N}@.:/#!+\-]/gu, "");
}

function setFeedback(type, html) {
  feedback.classList.remove("feedback-ok", "feedback-bad", "feedback-hint");
  if (type === "ok") feedback.classList.add("feedback-ok");
  if (type === "bad") feedback.classList.add("feedback-bad");
  if (type === "hint") feedback.classList.add("feedback-hint");
  feedback.innerHTML = html;
}

function updateProgress() {
  const completed = state.levelIndex;
  const total = levels.length;
  const current = Math.min(state.levelIndex + 1, total);
  const percent = (completed / total) * 100;

  progressText.textContent = `${current} / ${total}`;
  progressBar.style.width = `${percent}%`;
}

function shuffleItems(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function stopHintCountdown() {
  if (state.hintTimerId) {
    clearInterval(state.hintTimerId);
    state.hintTimerId = null;
  }
}

function refreshHintStatus() {
  const remaining = state.hintAvailableAt - Date.now();
  if (remaining <= 0) {
    hintBtn.disabled = false;
    hintStatus.textContent = "التلميح متاح الآن.";
    stopHintCountdown();
    return;
  }

  hintBtn.disabled = true;
  hintStatus.textContent = `التلميح سيتاح بعد ${formatCountdown(remaining)}.`;
}

function startHintCountdown() {
  stopHintCountdown();
  state.hintAvailableAt = Date.now() + HINT_DELAY_MS;
  refreshHintStatus();
  state.hintTimerId = setInterval(refreshHintStatus, 1000);
}

function renderMeta(level) {
  levelMeta.innerHTML = `
    <span class="meta-chip">${level.icon} ${level.gameLabel}</span>
    <span class="meta-chip">🎯 ${level.difficulty}</span>
    <span class="meta-chip">👩‍🎓 مناسب للصف التاسع</span>
  `;
}

function renderDidYouKnow(level) {
  didYouKnow.innerHTML = `
    <div class="title">💡 هل تعلم؟</div>
    <div>${level.didYouKnow}</div>
  `;
}

function renderChoices(level) {
  choicesContainer.innerHTML = "";
  if (!level.choices || level.choices.length === 0) return;

  level.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn choice-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => {
      answerInput.value = choice;
      [...choicesContainer.querySelectorAll(".choice-btn")].forEach((node) => node.classList.remove("active"));
      btn.classList.add("active");
    });
    choicesContainer.appendChild(btn);
  });
}

function renderMissingWord(level) {
  puzzleArea.innerHTML = `
    <div class="puzzle-title">لعبة الكلمة الناقصة</div>
    <p class="mb-2">${level.sentence}</p>
    <div class="chip-list" id="chipList"></div>
  `;

  const chipList = document.getElementById("chipList");
  level.chips.forEach((chip) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn";
    btn.textContent = chip;
    btn.addEventListener("click", () => {
      answerInput.value = chip;
      [...chipList.querySelectorAll(".chip-btn")].forEach((node) => node.classList.remove("active"));
      btn.classList.add("active");
    });
    chipList.appendChild(btn);
  });
}

function renderTrueFalse() {
  puzzleArea.innerHTML = `
    <div class="puzzle-title">لعبة صح أم خطأ</div>
    <div class="tf-grid" id="tfGrid"></div>
  `;

  const tfGrid = document.getElementById("tfGrid");
  ["صح", "خطأ"].forEach((label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tf-btn";
    btn.textContent = label;
    btn.addEventListener("click", () => {
      answerInput.value = label;
      [...tfGrid.querySelectorAll(".tf-btn")].forEach((node) => node.classList.remove("active"));
      btn.classList.add("active");
    });
    tfGrid.appendChild(btn);
  });
}

function renderMorse(level) {
  puzzleArea.innerHTML = `
    <div class="puzzle-title">لعبة مورس</div>
    <div class="morse-box mb-2">${level.morse}</div>
    <div class="morse-hint-map">${level.morseHelp}</div>
  `;
}

function renderHiddenLetters(level) {
  const rows = level.grid
    .map((row, rowIndex) => {
      const chars = row.split("");
      const idx = level.targetIndexes[rowIndex];
      return chars
        .map((char, charIndex) => {
          const targetClass = charIndex === idx ? "target" : "";
          return `<span class="letter-cell ${targetClass}">${char}</span>`;
        })
        .join("");
    })
    .map((rowCells) => `<div class="letter-grid mb-2">${rowCells}</div>`)
    .join("");

  puzzleArea.innerHTML = `
    <div class="puzzle-title">لعبة الحروف المخفية</div>
    <p class="mb-2">اكتشف الحروف المضيئة ثم اجمعها.</p>
    ${rows}
    <button id="fillHiddenBtn" class="btn btn-sm btn-outline-info">استخدم الحروف المضيئة</button>
  `;

  const fillHiddenBtn = document.getElementById("fillHiddenBtn");
  fillHiddenBtn.addEventListener("click", () => {
    answerInput.value = level.target;
  });
}

function renderScramble(level) {
  state.scrambleBuilt = [];
  puzzleArea.innerHTML = `
    <div class="puzzle-title">لعبة ترتيب الأحرف</div>
    <p class="mb-2">اضغط الأحرف بالترتيب لتكوين الكلمة.</p>
    <div class="built-box mb-2">
      <small class="text-light-emphasis">الناتج:</small>
      <div id="scrambleBuilt" class="scramble-built"></div>
    </div>
    <div id="scramblePool" class="scramble-pool"></div>
    <button id="clearScramble" class="btn btn-sm btn-outline-light mt-2">مسح</button>
  `;

  const pool = document.getElementById("scramblePool");
  const built = document.getElementById("scrambleBuilt");

  level.tiles.forEach((tile) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tile-btn";
    btn.textContent = tile;
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      btn.disabled = true;
      state.scrambleBuilt.push(tile);
      answerInput.value = state.scrambleBuilt.join("");

      const item = document.createElement("span");
      item.className = "tile-btn d-inline-flex align-items-center justify-content-center";
      item.textContent = tile;
      built.appendChild(item);
    });

    pool.appendChild(btn);
  });

  const clearScramble = document.getElementById("clearScramble");
  clearScramble.addEventListener("click", () => {
    state.scrambleBuilt = [];
    answerInput.value = "";
    built.innerHTML = "";
    [...pool.querySelectorAll(".tile-btn")].forEach((node) => {
      node.disabled = false;
    });
  });
}

function renderMultiSelect(level) {
  state.selectedChecks.clear();
  puzzleArea.innerHTML = `
    <div class="puzzle-title">لعبة الاختيار المتعدد</div>
    <p class="mb-2">اختر خيارين صحيحين ثم اضغط تحقق.</p>
    <div id="checkList" class="check-list"></div>
  `;

  const checkList = document.getElementById("checkList");
  level.options.forEach((option, index) => {
    const row = document.createElement("label");
    row.className = "check-row";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.className = "form-check-input mt-0";
    input.addEventListener("change", () => {
      if (input.checked) state.selectedChecks.add(index);
      else state.selectedChecks.delete(index);
    });

    const text = document.createElement("span");
    text.textContent = option;

    row.appendChild(input);
    row.appendChild(text);
    checkList.appendChild(row);
  });

  answerInput.value = "";
}

function renderOrder(level) {
  state.orderBuilt = [];
  const displaySteps = shuffleItems(level.steps.map((text, index) => ({ text, index })));

  puzzleArea.innerHTML = `
    <div class="puzzle-title">لعبة ترتيب الخطوات</div>
    <p class="mb-2">اضغط الخطوات بالترتيب الصحيح.</p>
    <div class="order-zone mb-2">
      <small class="text-light-emphasis">الترتيب الذي بنيته:</small>
      <div id="orderBuilt" class="order-built mt-1"></div>
    </div>
    <div id="orderPool" class="order-pool"></div>
    <button id="clearOrder" class="btn btn-sm btn-outline-light mt-2">إعادة الترتيب</button>
  `;

  const orderPool = document.getElementById("orderPool");
  const orderBuilt = document.getElementById("orderBuilt");

  displaySteps.forEach((step) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "order-btn";
    btn.textContent = step.text;
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      btn.disabled = true;
      state.orderBuilt.push(step.index);

      const stepBadge = document.createElement("span");
      stepBadge.className = "meta-chip";
      stepBadge.textContent = `${state.orderBuilt.length}) ${step.text}`;
      orderBuilt.appendChild(stepBadge);

      answerInput.value = level.answerWord;
    });
    orderPool.appendChild(btn);
  });

  const clearOrder = document.getElementById("clearOrder");
  clearOrder.addEventListener("click", () => {
    state.orderBuilt = [];
    answerInput.value = "";
    orderBuilt.innerHTML = "";
    [...orderPool.querySelectorAll(".order-btn")].forEach((node) => {
      node.disabled = false;
    });
  });
}

function renderCodeNumber(level) {
  puzzleArea.innerHTML = `
    <div class="puzzle-title">لعبة شيفرة الأرقام</div>
    <p class="mb-1">${level.codeHint}</p>
    <div class="morse-box">19 - 1 - 6 - 5</div>
  `;
}

function renderPuzzle(level) {
  puzzleArea.innerHTML = "";

  if (level.type === "missing-word") renderMissingWord(level);
  if (level.type === "true-false") renderTrueFalse();
  if (level.type === "morse") renderMorse(level);
  if (level.type === "hidden-letters") renderHiddenLetters(level);
  if (level.type === "scramble") renderScramble(level);
  if (level.type === "multi-select") renderMultiSelect(level);
  if (level.type === "order") renderOrder(level);
  if (level.type === "code-number") renderCodeNumber(level);
}

function renderLevel() {
  if (!state.gameStarted) return;

  const level = levels[state.levelIndex];
  levelBadge.textContent = `${level.icon} المستوى ${state.levelIndex + 1}`;
  levelTitle.textContent = level.title;
  levelStory.textContent = level.story;
  levelQuestion.textContent = level.question;
  answerInput.placeholder = level.placeholder || "اكتب الإجابة هنا...";
  answerInput.value = "";

  renderMeta(level);
  renderDidYouKnow(level);
  renderChoices(level);
  renderPuzzle(level);
  updateProgress();

  answerInput.disabled = false;
  checkBtn.disabled = false;
  hintBtn.disabled = true;
  levelCard.classList.remove("final-glow");
  startHintCountdown();

  setFeedback("hint", "ابدأ اللعب. التلميح يتاح بعد 5 دقائق داخل هذا المستوى.");
}

function isCorrectAnswer(level) {
  if (level.type === "multi-select") {
    const expected = [...level.required].sort().join(",");
    const selected = [...state.selectedChecks].sort().join(",");
    if (expected === selected) {
      answerInput.value = level.answerWord;
      return true;
    }
    return false;
  }

  if (level.type === "order") {
    const expected = level.correctOrder.join(",");
    const selected = state.orderBuilt.join(",");
    if (expected === selected) {
      answerInput.value = level.answerWord;
      return true;
    }
    return false;
  }

  const cleaned = normalizeText(answerInput.value);
  if (!cleaned) return false;
  return level.answers.some((ans) => normalizeText(ans) === cleaned);
}

function goToNextLevel() {
  if (state.levelIndex < levels.length - 1) {
    state.levelIndex += 1;
    renderLevel();
  }
}

function showFinalScreen() {
  stopHintCountdown();
  progressBar.style.width = "100%";
  progressText.textContent = `${levels.length} / ${levels.length}`;
  answerInput.disabled = true;
  checkBtn.disabled = true;
  hintBtn.disabled = true;
  hintStatus.textContent = "انتهى التحدي.";
  choicesContainer.innerHTML = "";
  puzzleArea.innerHTML = "";
  didYouKnow.innerHTML = "";
  levelMeta.innerHTML = "";
  levelCard.classList.add("final-glow");

  setFeedback(
    "ok",
    `
      <div class="fw-bold mb-2">ممتاز يا أبطال الصف التاسع!</div>
      <div class="mb-2">ليث وريم نجحا معكم في حماية المدينة الرقمية.</div>
      <div class="mb-2">اليوم تعلمتم: كلمة قوية + روابط آمنة + عدم مشاركة OTP.</div>
      <div>شارة الإنجاز: <span class="badge text-bg-warning fs-6">#حارس_الإنترنت</span></div>
    `
  );
}

function hasUserInput(level) {
  return !(level.type === "multi-select" || level.type === "order");
}

function checkAnswer() {
  if (!state.gameStarted) {
    setFeedback("bad", "أدخل بيانات الطالب أولًا لبدء التحدي.");
    return;
  }

  const level = levels[state.levelIndex];
  if (hasUserInput(level) && !answerInput.value.trim()) {
    setFeedback("bad", "أدخل الإجابة أو استخدم عناصر اللعبة أولًا.");
    return;
  }

  if (isCorrectAnswer(level)) {
    if (state.levelIndex === levels.length - 1) {
      showFinalScreen();
      return;
    }

    setFeedback(
      "ok",
      `
        <div class="fw-bold mb-2">إجابة صحيحة.</div>
        <div class="mb-3">تم اجتياز هذا المستوى بنجاح.</div>
        <button id="nextBtn" class="btn btn-primary">الانتقال للمرحلة التالية</button>
      `
    );

    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn) nextBtn.addEventListener("click", goToNextLevel);
  } else {
    const failMsg = level.type === "order"
      ? "الترتيب غير صحيح. أعد ترتيب الخطوات ثم حاول مرة أخرى."
      : "ليست صحيحة بعد. حاول مرة أخرى.";

    setFeedback("bad", failMsg);
  }
}

function lockGameUntilStudentStarts() {
  state.gameStarted = false;
  answerInput.disabled = true;
  checkBtn.disabled = true;
  hintBtn.disabled = true;
  hintStatus.textContent = "التلميح غير متاح قبل بدء التحدي.";
  setFeedback("hint", "أدخل بيانات الطالب ثم ابدأ التحدي.");
}

function handleStudentStart(event) {
  event.preventDefault();

  const name = studentName.value.trim();
  const grade = studentGrade.value;

  if (!name || !grade) {
    studentSaveStatus.textContent = "يرجى إدخال اسم الطالب واختيار الصف.";
    return;
  }
  if (!ALLOWED_GRADES.has(grade)) {
    studentSaveStatus.textContent = "الصف غير صحيح. اختر: تاسع أ أو تاسع ب أو تاسع ج.";
    return;
  }

  studentSaveStatus.textContent = "لن يتم حفظ البيانات. تُستخدم فقط أثناء هذه الجلسة.";

  state.studentProfile = { name, grade };
  state.gameStarted = true;
  state.levelIndex = 0;
  state.selectedChecks.clear();
  state.scrambleBuilt = [];
  state.orderBuilt = [];

  studentBadge.textContent = `الطالب: ${name} | ${grade}`;
  studentGate.classList.add("hidden");

  renderLevel();
}

checkBtn.addEventListener("click", checkAnswer);

hintBtn.addEventListener("click", () => {
  if (hintBtn.disabled) {
    setFeedback("hint", "التلميح غير متاح بعد. انتظر حتى ينتهي العد التنازلي.");
    return;
  }

  const level = levels[state.levelIndex];
  setFeedback("hint", `تلميح: ${level.hint}`);
});

resetBtn.addEventListener("click", () => {
  if (!state.gameStarted) {
    setFeedback("hint", "ابدأ التحدي أولًا بإدخال بيانات الطالب.");
    return;
  }

  state.levelIndex = 0;
  state.selectedChecks.clear();
  state.scrambleBuilt = [];
  state.orderBuilt = [];
  renderLevel();
});

answerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkAnswer();
});

studentForm.addEventListener("submit", handleStudentStart);
lockGameUntilStudentStarts();
