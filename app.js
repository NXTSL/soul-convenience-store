(function () {
  const PASSCODE = "9900";
  const { QUESTIONS, ARCHETYPES, DIMENSION_LABELS } = window.SOUL_MART_DATA;
  const SoundFX = window.SoundFX;
  const ReceiptCanvas = window.ReceiptCanvas;

  // 纯内存状态，刷新或重新打开必重新输入提取码
  const state = {
    unlocked: false,
    pinInput: "",
    isVerifying: false,
    currentIndex: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    lastResultPayload: null
  };

  // DOM 引用
  const screens = {
    gate: document.getElementById("gateScreen"),
    welcome: document.getElementById("welcomeScreen"),
    quiz: document.getElementById("quizScreen"),
    printing: document.getElementById("printingScreen"),
    result: document.getElementById("resultScreen")
  };

  const soundToggle = document.getElementById("soundToggle");
  const soundIcon = document.getElementById("soundIcon");
  const soundLabel = document.getElementById("soundLabel");

  const pinDisplay = document.getElementById("pinDisplay");
  const pinSlots = Array.from(pinDisplay.querySelectorAll(".pin-slot"));
  const gateError = document.getElementById("gateError");
  const keypad = document.getElementById("keypad");

  const startQuizBtn = document.getElementById("startQuizBtn");
  const aisleTag = document.getElementById("aisleTag");
  const questionCounter = document.getElementById("questionCounter");
  const progressFill = document.getElementById("progressFill");
  const questionCard = document.getElementById("questionCard");
  const questionScene = document.getElementById("questionScene");
  const questionText = document.getElementById("questionText");
  const optionsList = document.getElementById("optionsList");
  const prevBtn = document.getElementById("prevBtn");

  const printingStatus = document.getElementById("printingStatus");

  const receiptDate = document.getElementById("receiptDate");
  const receiptNo = document.getElementById("receiptNo");
  const archetypeTitle = document.getElementById("archetypeTitle");
  const archetypeTagline = document.getElementById("archetypeTagline");
  const expiringCode = document.getElementById("expiringCode");
  const expiringEmoji = document.getElementById("expiringEmoji");
  const expiringName = document.getElementById("expiringName");
  const expiringDesc = document.getElementById("expiringDesc");
  const hiddenCode = document.getElementById("hiddenCode");
  const hiddenEmoji = document.getElementById("hiddenEmoji");
  const hiddenName = document.getElementById("hiddenName");
  const hiddenDesc = document.getElementById("hiddenDesc");
  const dimensionBars = document.getElementById("dimensionBars");
  const storekeeperNote = document.getElementById("storekeeperNote");
  const luckyAction = document.getElementById("luckyAction");

  const saveReceiptBtn = document.getElementById("saveReceiptBtn");
  const retakeBtn = document.getElementById("retakeBtn");
  const imageModal = document.getElementById("imageModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const previewImg = document.getElementById("previewImg");

  function showScreen(name) {
    Object.values(screens).forEach((el) => el.classList.remove("active"));
    screens[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 生成微弱夜雨氛围
  function initAmbientRain() {
    const rainLayer = document.getElementById("rainLayer");
    if (!rainLayer) return;
    const count = 22;
    for (let i = 0; i < count; i++) {
      const drop = document.createElement("span");
      drop.className = "raindrop";
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.animationDuration = `${1.4 + Math.random() * 1.6}s`;
      drop.style.animationDelay = `${Math.random() * 2}s`;
      rainLayer.appendChild(drop);
    }
  }

  // 音效开关
  soundToggle.addEventListener("click", () => {
    SoundFX.muted = !SoundFX.muted;
    soundToggle.classList.toggle("muted", SoundFX.muted);
    soundIcon.textContent = SoundFX.muted ? "🔇" : "🔊";
    soundLabel.textContent = SoundFX.muted ? "已静音" : "音效开";
  });

  // 门禁逻辑
  function renderPin() {
    pinSlots.forEach((slot, idx) => {
      const span = slot.querySelector("span");
      const ch = state.pinInput[idx];
      span.textContent = ch !== undefined ? ch : "";
      slot.classList.toggle("filled", ch !== undefined);
      slot.classList.remove("error", "success");
    });
  }

  function handleDigit(digit) {
    if (state.unlocked || state.isVerifying) return;
    if (state.pinInput.length >= 4) return;
    SoundFX.playKeyBeep();
    gateError.textContent = "";
    state.pinInput += digit;
    renderPin();

    if (state.pinInput.length === 4) {
      verifyPasscode();
    }
  }

  function handleBackspace() {
    if (state.unlocked || state.isVerifying || state.pinInput.length === 0) return;
    SoundFX.playKeyBeep();
    gateError.textContent = "";
    state.pinInput = state.pinInput.slice(0, -1);
    renderPin();
  }

  function handleClear() {
    if (state.unlocked || state.isVerifying) return;
    SoundFX.playKeyBeep();
    gateError.textContent = "";
    state.pinInput = "";
    renderPin();
  }

  function verifyPasscode() {
    state.isVerifying = true;
    if (state.pinInput === PASSCODE) {
      state.unlocked = true;
      pinSlots.forEach((s) => s.classList.add("success"));
      SoundFX.playDoorChime();
      setTimeout(() => {
        state.isVerifying = false;
        showScreen("welcome");
      }, 420);
    } else {
      SoundFX.playErrorBeep();
      pinSlots.forEach((s) => s.classList.add("error"));
      pinDisplay.classList.remove("shake");
      void pinDisplay.offsetWidth;
      pinDisplay.classList.add("shake");
      gateError.textContent = "提取码不正确，自动门未开启";
      setTimeout(() => {
        state.pinInput = "";
        state.isVerifying = false;
        renderPin();
      }, 520);
    }
  }

  keypad.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const key = btn.dataset.key;
    const action = btn.dataset.action;
    if (key !== undefined) handleDigit(key);
    else if (action === "backspace") handleBackspace();
    else if (action === "clear") handleClear();
  });

  document.addEventListener("keydown", (e) => {
    if (!screens.gate.classList.contains("active")) return;
    if (/^[0-9]$/.test(e.key)) {
      handleDigit(e.key);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      handleBackspace();
    } else if (e.key === "Escape") {
      handleClear();
    }
  });

  // 答题流程
  startQuizBtn.addEventListener("click", () => {
    SoundFX.playSelectTone();
    state.currentIndex = 0;
    state.answers.fill(null);
    renderQuestion();
    showScreen("quiz");
  });

  function renderQuestion() {
    const q = QUESTIONS[state.currentIndex];
    const total = QUESTIONS.length;
    aisleTag.textContent = q.aisle;
    questionCounter.textContent = `${state.currentIndex + 1} / ${total}`;
    progressFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

    questionScene.textContent = q.scene;
    questionText.textContent = q.text;
    prevBtn.disabled = state.currentIndex === 0;

    questionCard.classList.remove("fade-switch");
    void questionCard.offsetWidth;
    questionCard.classList.add("fade-switch");

    optionsList.innerHTML = "";
    const selectedKey = state.answers[state.currentIndex];

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      if (selectedKey === opt.key) btn.classList.add("selected");

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = opt.key;

      const textSpan = document.createElement("span");
      textSpan.textContent = opt.text;

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);

      btn.addEventListener("click", () => selectOption(opt.key, btn));
      optionsList.appendChild(btn);
    });
  }

  let advanceTimer = null;
  function selectOption(optionKey, btnEl) {
    if (advanceTimer) clearTimeout(advanceTimer);
    SoundFX.playSelectTone();
    state.answers[state.currentIndex] = optionKey;

    Array.from(optionsList.children).forEach((b) => b.classList.remove("selected"));
    btnEl.classList.add("selected");

    advanceTimer = setTimeout(() => {
      if (state.currentIndex < QUESTIONS.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
      } else {
        startPrintingTransition();
      }
    }, 240);
  }

  prevBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      SoundFX.playKeyBeep();
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  function startPrintingTransition() {
    showScreen("printing");
    SoundFX.playPrintSound();
    const steps = [
      "正在扫描你货架上的情绪条码...",
      "正在比对临期执念与隐藏神仙单品...",
      "灵魂小票打印完成，请收好"
    ];
    let stepIdx = 0;
    printingStatus.textContent = steps[0];

    const stepTimer = setInterval(() => {
      stepIdx += 1;
      if (stepIdx < steps.length) {
        printingStatus.textContent = steps[stepIdx];
      } else {
        clearInterval(stepTimer);
        computeAndRenderResult();
        showScreen("result");
      }
    }, 520);
  }

  function formatDateNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function computeAndRenderResult() {
    const dimTotals = { attachment: 0, intuition: 0, defense: 0, impulse: 0 };
    const archetypeVotes = {
      collector: 0,
      alchemist: 0,
      observer: 0,
      scavenger: 0,
      drifter: 0,
      watcher: 0
    };

    QUESTIONS.forEach((q, idx) => {
      const chosenKey = state.answers[idx];
      const opt = q.options.find((o) => o.key === chosenKey) || q.options[0];
      Object.keys(dimTotals).forEach((k) => {
        dimTotals[k] += opt.scores[k] || 0;
      });
      if (opt.archetype) {
        archetypeVotes[opt.archetype] += 1;
      }
    });

    // 选出得票最高的人格（同分时结合最高维度微调）
    let bestType = "collector";
    let bestScore = -1;
    Object.entries(archetypeVotes).forEach(([type, count]) => {
      if (count > bestScore) {
        bestScore = count;
        bestType = type;
      }
    });

    const archetype = ARCHETYPES[bestType];
    const maxDimPossible = QUESTIONS.length * 2.4; // 合理归一化上限，避免分数过低或全满

    const dimensions = DIMENSION_LABELS.map((item) => {
      const raw = dimTotals[item.key];
      const percent = Math.min(98, Math.max(22, Math.round((raw / maxDimPossible) * 100)));
      return {
        ...item,
        percent
      };
    });

    const nowText = formatDateNow();
    const randomSerial = `NO.9900-${String(Math.floor(100 + Math.random() * 900))}`;

    receiptDate.textContent = nowText;
    receiptNo.textContent = randomSerial;
    archetypeTitle.textContent = archetype.title;
    archetypeTagline.textContent = archetype.tagline;

    expiringCode.textContent = archetype.expiring.code;
    expiringEmoji.textContent = archetype.expiring.emoji;
    expiringName.textContent = archetype.expiring.name;
    expiringDesc.textContent = archetype.expiring.desc;

    hiddenCode.textContent = archetype.hidden.code;
    hiddenEmoji.textContent = archetype.hidden.emoji;
    hiddenName.textContent = archetype.hidden.name;
    hiddenDesc.textContent = archetype.hidden.desc;

    dimensionBars.innerHTML = "";
    dimensions.forEach((dim) => {
      const row = document.createElement("div");
      row.className = "dim-row";
      row.innerHTML = `
        <div class="dim-label-row">
          <button type="button" class="receipt-term-btn" data-term="${dim.key}">${dim.name} <small style="color:#78716c;font-weight:400;">· ${dim.desc}</small> <span class="term-badge-sm">?</span></button>
          <span>${dim.percent}%</span>
        </div>
        <div class="dim-track">
          <div class="dim-fill" style="width:${dim.percent}%"></div>
        </div>
      `;
      dimensionBars.appendChild(row);
    });

    storekeeperNote.textContent = archetype.note;
    luckyAction.textContent = archetype.lucky;

    state.lastResultPayload = {
      archetype,
      dimensions,
      dateText: nowText,
      receiptNo: randomSerial
    };
  }

  // 保存小票图片
  saveReceiptBtn.addEventListener("click", () => {
    if (!state.lastResultPayload) return;
    SoundFX.playSelectTone();
    const dataUrl = ReceiptCanvas.renderReceiptToDataURL(state.lastResultPayload);

    // 尝试直接触发下载，同时兼容部分移动端浏览器
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `灵魂便利店小票-${state.lastResultPayload.archetype.title}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 打开预览弹窗方便移动端长按保存
    previewImg.src = dataUrl;
    imageModal.hidden = false;
  });

  function closeModal() {
    imageModal.hidden = true;
  }

  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  // 词条解释小卡片弹窗
  const GLOSSARY = {
    expiring: {
      title: "⚠️ 什么是「临期执念」？",
      tone: "term-title-amber",
      desc: "就像贴着“5折待清”标签却迟迟没被放回货架的商品——它指的是那些<strong>早已过了最佳赏味期</strong>，但因为承载过某段回忆、不甘心或“万一以后还用得上”，被你一直留在心里舍不得清理的遗憾、旧关系或习惯性内耗。"
    },
    hidden: {
      title: "✨ 什么是「隐藏神仙单品」？",
      tone: "term-title-mint",
      desc: "就像摆在便利店最不起眼角落、只有熟客才懂的宝藏好物——它指的是你性格里<strong>平时不太张扬、甚至连自己都容易忽略</strong>，却在关键时刻格外治愈他人或撑起自己的隐藏天赋与独特闪光点。"
    },
    ticket: {
      title: "🔐 什么是「提取码」？",
      tone: "term-title-amber",
      desc: "灵魂便利店深夜时段的<strong>入店门禁暗号</strong>。为了保护夜归人的隐私与仪式感，每次重新打开店铺都需要输入店长发放的 4 位数字提取码才能推门进入。"
    },
    receipt: {
      title: "🧾 什么是「专属灵魂小票」？",
      tone: "term-title-mint",
      desc: "你在便利店逛完 12 排货架后在收银台结算生成的<strong>心理诊断长图</strong>，上面印着你的深夜人格类型、临期执念、隐藏神仙单品和灵魂成分配比，支持一键保存留念。"
    },
    diagnosis: {
      title: "🏷️ 什么是「深夜人格诊断」？",
      tone: "term-title-amber",
      desc: "根据你在 12 个深夜逛店瞬间里的直觉反应，综合匹配出的<strong>便利店性格原型</strong>——它反映的是你卸下白天社交面具后，最真实的精神状态。"
    },
    ingredients: {
      title: "🧪 什么是「灵魂成分表」？",
      tone: "term-title-mint",
      desc: "就像零食包装背面的营养成分表一样，把你的情绪与性格拆解成<strong>执念留恋度、宝藏直觉力、温柔边界感、深夜松弛感</strong>四个百分比维度，直观呈现你的心理风味。"
    },
    attachment: {
      title: "📦 什么是「执念留恋度」？",
      tone: "term-title-amber",
      desc: "衡量你对<strong>过去的人、旧物与未完成心事</strong>的依恋程度。数值越高，说明你越重情、念旧，也越容易把舍不得放下的回忆摆在心里的显眼位置。"
    },
    intuition: {
      title: "🔮 什么是「宝藏直觉力」？",
      tone: "term-title-mint",
      desc: "衡量你发现<strong>冷门美好事物与生活细节</strong>的敏锐度。数值越高，代表你越不盲从大众销量榜，总能一眼挑中别人没注意到的独特灵感。"
    },
    defense: {
      title: "🛡️ 什么是「温柔边界感」？",
      tone: "term-title-amber",
      desc: "衡量你在人际交往与自我情绪中的<strong>克制力与保护壳厚度</strong>。数值越高，说明你越懂得礼貌保持距离、不轻易被打乱节奏，但也偶尔习惯独自消化疲惫。"
    },
    impulse: {
      title: "🌙 什么是「深夜松弛感」？",
      tone: "term-title-mint",
      desc: "衡量你允许自己<strong>不按计划行事、随性享受当下</strong>的能力。数值越高，说明你越容易被一顿夜宵、一场雨或一首老歌瞬间治愈。"
    },
    note: {
      title: "📝 什么是「店长深夜寄语」？",
      tone: "term-title-amber",
      desc: "收银台店长在递给你塑料袋时，随手附在灵魂小票末尾的一句<strong>温柔提醒</strong>，希望能帮你把白天的褶皱轻轻抚平。"
    },
    lucky: {
      title: "🍀 什么是「今日宜」？",
      tone: "term-title-mint",
      desc: "结合你今晚的灵魂诊断结果，为你定制的一件<strong>低成本、马上就能做到的治愈小事</strong>，用来替你的心理货架做一次轻盈的整理。"
    }
  };

  const termModal = document.getElementById("termModal");
  const termModalBackdrop = document.getElementById("termModalBackdrop");
  const closeTermModalBtn = document.getElementById("closeTermModalBtn");
  const confirmTermBtn = document.getElementById("confirmTermBtn");
  const termCardList = document.getElementById("termCardList");

  function buildTermBox(key, isActive) {
    const item = GLOSSARY[key];
    if (!item) return "";
    return `
      <div class="term-explain-box ${isActive ? "active-term" : ""}">
        <div class="term-explain-title ${item.tone}">${item.title}</div>
        <p class="term-explain-desc">${item.desc}</p>
      </div>
    `;
  }

  function openTermModal(activeTerm) {
    SoundFX.playKeyBeep();
    if (activeTerm === "expiring" || activeTerm === "hidden") {
      termCardList.innerHTML =
        buildTermBox("expiring", activeTerm === "expiring") +
        buildTermBox("hidden", activeTerm === "hidden");
    } else if (GLOSSARY[activeTerm]) {
      termCardList.innerHTML = buildTermBox(activeTerm, true);
    } else {
      return;
    }
    termModal.hidden = false;
  }

  function closeTermModal() {
    termModal.hidden = true;
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-term]");
    if (trigger) {
      openTermModal(trigger.dataset.term);
    }
  });

  closeTermModalBtn.addEventListener("click", closeTermModal);
  confirmTermBtn.addEventListener("click", closeTermModal);
  termModalBackdrop.addEventListener("click", closeTermModal);

  retakeBtn.addEventListener("click", () => {
    SoundFX.playDoorChime();
    state.currentIndex = 0;
    state.answers.fill(null);
    showScreen("welcome");
  });

  initAmbientRain();
  renderPin();
})();
