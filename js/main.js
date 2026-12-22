/* =====================================================================
   MindPilot AI Academy — Interactive Full-Width Bento Engine
   Circuit Background | Scroll-Linked Gears | Live Prompt Lab | Quiz Game
   ===================================================================== */

const WHATSAPP_NUMBER = "919076417359";

// Safe analytics helper (tracks in Vercel Web Analytics when enabled; zero errors locally)
function trackEvent(name, props = {}) {
  try {
    if (typeof window.va === "function") {
      window.va("event", { name, ...props });
    }
  } catch { /* ignore */ }
}

const PROMPT_DEMOS = {
  study: {
    vague: '"Explain optics for my exam."',
    smart: 'Act as a Grade 10 tutor. Explain convex lenses in 5 short steps, give 1 daily-life example, then quiz me with 2 concept questions.'
  },
  email: {
    vague: '"Write an email about payment."',
    smart: 'Draft a polite 4-line follow-up to a warm client about Friday\'s quote. Keep my natural voice, mention next Tuesday clearly, no corporate fluff.'
  },
  story: {
    vague: '"Tell me a story."',
    smart: 'Create a 120-word funny bedtime story about a shy cat in Kalyan who builds a paper kite. Keep words simple for a 9-year-old reader.'
  },
  excel: {
    vague: '"Fix my invoice sheet."',
    smart: 'Column C has due dates and Column E has status. Give an Excel formula that flags rows overdue today, and explain how to test 3 rows first.'
  }
};

const METHOD_STAGES = [
  { meta: "Stage 01 of 05 — Clear Foundations", title: "1. Understand", text: "Plain-language mental models: why machines spot patterns instead of 'thinking' like humans, and where human judgment matters most.", note: "In class: Visual demos & live myth-busting" },
  { meta: "Stage 02 of 05 — Safe Discovery", title: "2. Explore", text: "Testing vetted tools for writing, research, visuals, and problem-solving inside clear mentor-guided safety boundaries.", note: "In class: Guided sandboxes, zero paid software" },
  { meta: "Stage 03 of 05 — Practical Action", title: "3. Apply", text: "Turning vague requests into clean, repeatable routines for studying, storytelling, office reports, and small-business planning.", note: "In class: Hands-on exercises & live feedback" },
  { meta: "Stage 04 of 05 — Sharp Judgment", title: "4. Evaluate", text: "Auditing outputs for factual errors, bias, and plagiarism—plus practical drills on deepfakes, scams, and privacy.", note: "In class: Spot-the-mistake & source audit drills" },
  { meta: "Stage 05 of 05 — Finished Work", title: "5. Create", text: "Building an original mentor-reviewed project from scratch and presenting it proudly on Live Showcase Day.", note: "In class: Capstone project & earned certificate" }
];

function buildWaUrl(msg, withNumber = true) {
  const enc = encodeURIComponent(msg);
  return withNumber ? `https://wa.me/${WHATSAPP_NUMBER}?text=${enc}` : `https://wa.me/?text=${enc}`;
}

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// =====================================================================
// 1. LIVING CIRCUIT & CONSTELLATION BACKGROUND CANVAS
// =====================================================================
function initCircuitCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, nodes = [], pulses = [], scrollY = 0;
  const pointer = { x: -999, y: -999, active: false };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(64, Math.max(28, Math.floor((w * h) / 21000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.8 + 1.1,
      blue: Math.random() > 0.65
    }));
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });
  window.addEventListener("pointermove", (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; }, { passive: true });
  window.addEventListener("pointerleave", () => { pointer.active = false; });

  document.addEventListener("pointerdown", (e) => {
    pulses.push({ x: e.clientX, y: e.clientY, r: 8, maxR: 170, alpha: 0.4 });
    const ring = document.createElement("span");
    ring.className = "page-pulse-ring";
    ring.style.left = `${e.clientX}px`; ring.style.top = `${e.clientY}px`;
    document.body.appendChild(ring);
    window.setTimeout(() => ring.remove(), 680);

    const btn = e.target.closest(".btn, .track-tab, .quiz-filter-btn, .quiz-opt, .method-step, .choice-btn, .prompt-tab");
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const rip = document.createElement("span");
      const size = Math.max(rect.width, rect.height) * 0.7;
      rip.className = "btn-ripple";
      rip.style.width = `${size}px`; rip.style.height = `${size}px`;
      rip.style.left = `${e.clientX - rect.left}px`; rip.style.top = `${e.clientY - rect.top}px`;
      btn.appendChild(rip);
      window.setTimeout(() => rip.remove(), 580);
    }
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const shift = scrollY * 0.06;

    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.r += 3.4; p.alpha -= 0.008;
      if (p.alpha <= 0 || p.r >= p.maxR) { pulses.splice(i, 1); continue; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(29, 78, 216, ${p.alpha})`; ctx.lineWidth = 1.25; ctx.stroke();
    }

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < -10) a.x = w + 10; if (a.x > w + 10) a.x = -10;
      if (a.y < -10) a.y = h + 10; if (a.y > h + 10) a.y = -10;
      const ay = ((a.y - shift) % h + h) % h;

      if (pointer.active) {
        const pd = Math.hypot(pointer.x - a.x, pointer.y - ay);
        if (pd < 160) {
          ctx.beginPath(); ctx.moveTo(a.x, ay); ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(29, 78, 216, ${(1 - pd / 160) * 0.25})`; ctx.lineWidth = 1; ctx.stroke();
        }
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const by = ((b.y - shift) % h + h) % h;
        const d = Math.hypot(a.x - b.x, ay - by);
        if (d < 125) {
          ctx.beginPath(); ctx.moveTo(a.x, ay); ctx.lineTo(b.x, by);
          ctx.strokeStyle = `rgba(18, 22, 29, ${(1 - d / 125) * 0.085})`; ctx.lineWidth = 0.85; ctx.stroke();
        }
      }

      ctx.beginPath(); ctx.arc(a.x, ay, a.r, 0, Math.PI * 2);
      ctx.fillStyle = a.blue ? "rgba(29, 78, 216, 0.28)" : "rgba(18, 22, 29, 0.22)";
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  requestAnimationFrame(draw);
}

// =====================================================================
// 2. NAVBAR, SCROLL PROGRESS & SCROLL-LINKED GEARS
// =====================================================================
function initScrollChrome() {
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scroll-progress");
  const gearA = document.getElementById("scroll-gear-a");
  const gearB = document.getElementById("scroll-gear-b");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 18);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;

    // Drive SVG gears smoothly directly from scroll position!
    if (gearA) gearA.style.transform = `rotate(${(y * 0.14).toFixed(1)}deg)`;
    if (gearB) gearB.style.transform = `rotate(${(-y * 0.24).toFixed(1)}deg)`;

    let active = "";
    sections.forEach((sec) => { if (y >= sec.offsetTop - 150) active = `#${sec.id}`; });
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === active));
  }

  function setDrawer(open) {
    menuBtn.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
  }

  menuBtn.addEventListener("click", () => setDrawer(!drawer.classList.contains("is-open")));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// =====================================================================
// 3. AI LAB INTERACTIVE WIDGETS (Prompt Typewriter, Pipeline, Flip Card)
// =====================================================================
function initAiLabWidgets() {
  const tabs = Array.from(document.querySelectorAll(".prompt-tab"));
  const vagueEl = document.getElementById("prompt-vague-text");
  const smartEl = document.getElementById("prompt-smart-text");
  let typeTimer = null;

  function typePrompt(key) {
    const data = PROMPT_DEMOS[key] || PROMPT_DEMOS.study;
    if (typeTimer) window.clearInterval(typeTimer);
    vagueEl.textContent = data.vague;
    smartEl.textContent = "";
    let i = 0;
    typeTimer = window.setInterval(() => {
      i += 2;
      smartEl.textContent = data.smart.slice(0, i);
      if (i >= data.smart.length) window.clearInterval(typeTimer);
    }, 18);
  }

  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      tabs.forEach((b) => b.classList.toggle("active", b === t));
      typePrompt(t.dataset.prompt);
    });
  });
  typePrompt("study");

  // Pipeline stepper
  const pipeNodes = Array.from(document.querySelectorAll("#pipe-flow .pipe-node"));
  const pipeBtn = document.getElementById("pipe-step-btn");
  let pipeIdx = 0;
  if (pipeBtn && pipeNodes.length) {
    pipeBtn.addEventListener("click", () => {
      pipeIdx = (pipeIdx + 1) % pipeNodes.length;
      pipeNodes.forEach((n, idx) => n.classList.toggle("lit", idx <= pipeIdx));
    });
  }

  // Flip card
  const flipCard = document.getElementById("myth-flip");
  if (flipCard) {
    const toggleFlip = () => flipCard.classList.toggle("flipped");
    flipCard.addEventListener("click", toggleFlip);
    flipCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleFlip(); }
    });
  }
}

// =====================================================================
// 4. SCROLL REVEALS, COUNTERS & SESSION BAR
// =====================================================================
function initScrollReveals() {
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const flowEl = document.getElementById("session-flow");

  function countUp(el) {
    const target = Number(el.dataset.count);
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / 850);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
    if (flowEl) flowEl.classList.add("animated");
    return;
  }

  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("is-visible");
      if (el.id === "session-flow") el.classList.add("animated");
      el.querySelectorAll && el.querySelectorAll("[data-count]").forEach((c) => {
        if (!c.dataset.done) { c.dataset.done = "1"; countUp(c); }
      });
      o.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -20px 0px" });

  reveals.forEach((el) => obs.observe(el));
  if (flowEl) obs.observe(flowEl);
}

// =====================================================================
// 5. GLIDING TRACK TABS
// =====================================================================
function initTrackTabs() {
  const wrap = document.getElementById("track-tabs");
  const glider = document.getElementById("tab-glider");
  const tabs = Array.from(document.querySelectorAll(".track-tab"));
  const panels = Array.from(document.querySelectorAll(".track-world"));
  const stage = document.getElementById("tracks-stage");
  const colors = { kids: "#fde047", teens: "#12151b", adults: "#152623", all: "#1d4ed8" };

  function place(btn) {
    if (!glider || !wrap || !btn) return;
    const wr = wrap.getBoundingClientRect(), br = btn.getBoundingClientRect();
    glider.style.width = `${br.width}px`;
    glider.style.transform = `translateX(${br.left - wr.left - 4}px)`;
    glider.style.background = colors[btn.dataset.track] || "#12161d";
  }

  function activate(key) {
    let activeBtn = null;
    tabs.forEach((t) => {
      const m = t.dataset.track === key;
      t.classList.toggle("active", m);
      t.setAttribute("aria-selected", String(m));
      if (m) activeBtn = t;
    });
    place(activeBtn);
    if (key === "all") {
      stage.classList.add("show-all"); panels.forEach((p) => p.classList.add("active"));
    } else {
      stage.classList.remove("show-all");
      panels.forEach((p) => p.classList.toggle("active", p.id === `panel-${key}`));
    }
  }

  tabs.forEach((t) => t.addEventListener("click", () => { activate(t.dataset.track); trackEvent("track_select", { track: t.dataset.track }); }));
  document.querySelectorAll("[data-jump-track]").forEach((pill) => {
    pill.addEventListener("click", () => {
      activate(pill.dataset.jumpTrack);
      trackEvent("track_select", { track: pill.dataset.jumpTrack, source: "hero" });
      document.getElementById("programs").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  window.addEventListener("resize", () => place(tabs.find((t) => t.classList.contains("active"))));
  requestAnimationFrame(() => place(tabs[0]));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => place(tabs.find((t) => t.classList.contains("active"))));
  }
}

// =====================================================================
// 6. 36-SCENARIO UNIQUE QUIZ GAME
// =====================================================================
function initQuizGame() {
  const BANK = Array.isArray(window.MINDPILOT_QUIZ_BANK) ? window.MINDPILOT_QUIZ_BANK : [];
  if (!BANK.length) return;
  const SEEN_KEY = "mindpilot_seen_quiz_ids_v1", ROUND_SIZE = 5, TIME_LIMIT = 20;

  const startView = document.getElementById("quiz-start-view");
  const playView = document.getElementById("quiz-play-view");
  const resultView = document.getElementById("quiz-result-view");
  const filterBtns = Array.from(document.querySelectorAll(".quiz-filter-btn"));
  const timerToggle = document.getElementById("quiz-timer-toggle");
  const bankStatus = document.getElementById("quiz-bank-status");
  const streakTop = document.getElementById("quiz-streak-top");
  const dotsWrap = document.getElementById("quiz-dots");
  const qCounter = document.getElementById("quiz-q-counter");
  const scoreLive = document.getElementById("quiz-score-live");
  const timerPill = document.getElementById("quiz-timer-pill");
  const timerTrack = document.getElementById("quiz-timer-track");
  const timerFill = document.getElementById("quiz-timer-fill");
  const groupTag = document.getElementById("quiz-group-tag");
  const topicTag = document.getElementById("quiz-topic-tag");
  const qText = document.getElementById("quiz-question-text");
  const optionsWrap = document.getElementById("quiz-options");
  const feedbackBox = document.getElementById("quiz-feedback");
  const fbHeading = document.getElementById("feedback-heading");
  const fbText = document.getElementById("feedback-text");
  const nextBtn = document.getElementById("quiz-next-btn");

  let selectedGroup = "mixed", roundQuestions = [], currentIdx = 0, scorePts = 0, rightCount = 0, streak = 0, results = [], timerInterval = null, timeLeft = TIME_LIMIT;

  const loadSeen = () => { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || "[]"); } catch { return []; } };
  const saveSeen = (ids) => { try { localStorage.setItem(SEEN_KEY, JSON.stringify(ids)); } catch {} };
  const showView = (v) => [startView, playView, resultView].forEach((x) => x.classList.toggle("active", x === v));
  const stopTimer = () => { if (timerInterval) { clearInterval(timerInterval); timerInterval = null; } };

  function updateStatus() {
    const pool = selectedGroup === "mixed" ? BANK : BANK.filter((q) => q.group === selectedGroup);
    const seen = new Set(loadSeen());
    const left = pool.filter((q) => !seen.has(q.id)).length;
    bankStatus.textContent = `${pool.length} scenarios · ${left === 0 ? "fresh reshuffle" : `${left} unseen`}`;
  }

  function pickRound() {
    const pool = selectedGroup === "mixed" ? BANK : BANK.filter((q) => q.group === selectedGroup);
    let seen = loadSeen();
    const unseen = pool.filter((q) => !seen.includes(q.id));
    if (unseen.length < ROUND_SIZE) {
      const ids = new Set(pool.map((q) => q.id));
      const leftover = shuffle(unseen);
      seen = seen.filter((id) => !ids.has(id));
      roundQuestions = leftover.concat(shuffle(pool.filter((q) => !leftover.some((u) => u.id === q.id)))).slice(0, ROUND_SIZE);
    } else {
      roundQuestions = shuffle(unseen).slice(0, ROUND_SIZE);
    }
    saveSeen(Array.from(new Set(seen.concat(roundQuestions.map((q) => q.id)))));
  }

  function renderDots() {
    dotsWrap.innerHTML = "";
    for (let i = 0; i < ROUND_SIZE; i++) {
      const d = document.createElement("span");
      d.className = "quiz-dot" + (results[i] === true ? " right" : results[i] === false ? " wrong" : i === currentIdx ? " current" : "");
      dotsWrap.appendChild(d);
    }
  }

  function finishQ(ok, btn, timedOut = false) {
    stopTimer();
    const q = roundQuestions[currentIdx];
    optionsWrap.querySelectorAll(".quiz-opt").forEach((b) => { b.disabled = true; if (b.dataset.value === q.answer) b.classList.add("is-correct"); });
    results[currentIdx] = ok;
    if (ok) {
      rightCount += 1; streak += 1;
      const earned = 100 + (timerToggle.checked ? Math.max(0, timeLeft * 5) : 0);
      scorePts += earned;
      if (btn) {
        const r = btn.getBoundingClientRect(), pop = document.createElement("span");
        pop.className = "score-pop"; pop.textContent = `+${earned}`;
        pop.style.left = `${r.left + r.width / 2}px`; pop.style.top = `${r.top}px`;
        document.body.appendChild(pop); setTimeout(() => pop.remove(), 860);
      }
      fbHeading.textContent = `Correct — +${earned} pts`;
      feedbackBox.className = "quiz-feedback visible good";
    } else {
      streak = 0;
      if (btn) btn.classList.add("is-wrong");
      fbHeading.textContent = timedOut ? "Time up — smart move:" : "Not quite — the catch:";
      feedbackBox.className = "quiz-feedback visible bad";
    }
    fbText.textContent = q.explain;
    scoreLive.textContent = `${scorePts} PTS`;
    streakTop.textContent = `STREAK: ${streak}`;
    nextBtn.textContent = currentIdx === ROUND_SIZE - 1 ? "See Result" : "Next Question";
    renderDots();
  }

  function renderQ() {
    const q = roundQuestions[currentIdx];
    const lbl = { kids: "Kids (8–12)", teens: "Teens (13–17)", adults: "Adults (18+)" };
    groupTag.textContent = lbl[q.group]; groupTag.className = `q-label ql-${q.group}`;
    topicTag.textContent = q.tag; qText.textContent = q.prompt;
    qCounter.textContent = `Q ${currentIdx + 1} / ${ROUND_SIZE}`;
    feedbackBox.className = "quiz-feedback";
    optionsWrap.innerHTML = "";
    ["A", "B", "C", "D"].forEach((letter, i) => { /* placeholder */ });
    const letters = ["A", "B", "C", "D"];
    shuffle(q.options).forEach((text, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "quiz-opt"; b.dataset.value = text;
      b.innerHTML = `<span class="opt-key">${letters[i]}</span><span></span>`;
      b.querySelector("span:last-child").textContent = text;
      b.addEventListener("click", () => finishQ(text === q.answer, b));
      optionsWrap.appendChild(b);
    });
    renderDots();
    stopTimer();
    const timed = timerToggle.checked;
    timerPill.style.display = timed ? "inline-flex" : "none";
    timerTrack.classList.toggle("visible", timed);
    if (timed) {
      timeLeft = TIME_LIMIT; timerPill.classList.remove("warn");
      timerPill.textContent = `${timeLeft}s`; timerFill.style.width = "100%";
      timerInterval = setInterval(() => {
        timeLeft -= 1; timerPill.textContent = `${Math.max(0, timeLeft)}s`;
        timerFill.style.width = `${Math.max(0, (timeLeft / TIME_LIMIT) * 100)}%`;
        if (timeLeft <= 5) timerPill.classList.add("warn");
        if (timeLeft <= 0) finishQ(false, null, true);
      }, 1000);
    }
  }

  function startRound() {
    pickRound(); updateStatus();
    currentIdx = 0; scorePts = 0; rightCount = 0; results = [];
    scoreLive.textContent = "0 PTS"; showView(playView); renderQ();
  }

  filterBtns.forEach((b) => b.addEventListener("click", () => {
    selectedGroup = b.dataset.qgroup;
    filterBtns.forEach((x) => x.classList.toggle("active", x === b));
    updateStatus();
  }));
  document.getElementById("quiz-start-btn").addEventListener("click", startRound);
  document.getElementById("quiz-replay-btn").addEventListener("click", startRound);
  document.getElementById("quiz-switch-btn").addEventListener("click", () => { stopTimer(); updateStatus(); showView(startView); });
  nextBtn.addEventListener("click", () => {
    if (currentIdx < ROUND_SIZE - 1) { currentIdx += 1; renderQ(); }
    else {
      stopTimer();
      document.getElementById("result-score-big").textContent = `${rightCount}/${ROUND_SIZE}`;
      document.getElementById("result-score-pts").textContent = `${scorePts} PTS`;
      document.getElementById("result-title").textContent = rightCount === 5 ? "Sharp Eye — 5/5" : rightCount >= 3 ? "Solid Instincts" : "Good Warm-Up";
      document.getElementById("result-desc").textContent = rightCount >= 3 ? "Nice radar. Try another fresh set or explore your track above." : "Those real-life traps fool almost everyone at first. Play 5 new questions!";
      trackEvent("quiz_complete", { group: selectedGroup, score: rightCount, points: scorePts });
      if (rightCount >= 3) launchConfetti();
      showView(resultView);
    }
  });
  document.getElementById("quiz-share-btn").addEventListener("click", () => {
    window.open(buildWaUrl(`I scored ${rightCount}/5 (${scorePts} pts) on the MindPilot AI Academy Spot-the-Catch quiz. Try your own fresh round: ${window.location.href}#quiz-game`, false), "_blank", "noopener,noreferrer");
  });
  updateStatus();
}

// =====================================================================
// 7. 5-STAGE METHOD, FAQ & WHATSAPP ENQUIRY
// =====================================================================
function initMethodFaqEnquiry() {
  // Method
  const btns = Array.from(document.querySelectorAll(".method-step"));
  const display = document.getElementById("method-display");
  let idx = 0;
  function renderMethod(n) {
    idx = (n + METHOD_STAGES.length) % METHOD_STAGES.length;
    btns.forEach((b, i) => { b.classList.toggle("active", i === idx); b.classList.toggle("completed", i < idx); b.setAttribute("aria-selected", String(i === idx)); });
    display.classList.add("updating");
    setTimeout(() => {
      const s = METHOD_STAGES[idx];
      document.getElementById("method-meta").textContent = s.meta;
      document.getElementById("method-title").textContent = s.title;
      document.getElementById("method-text").textContent = s.text;
      document.getElementById("method-pill").textContent = s.note;
      display.classList.remove("updating");
    }, 130);
  }
  btns.forEach((b, i) => b.addEventListener("click", () => renderMethod(i)));
  document.getElementById("method-prev").addEventListener("click", () => renderMethod(idx - 1));
  document.getElementById("method-next").addEventListener("click", () => renderMethod(idx + 1));

  // FAQ
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  faqItems.forEach((it) => it.querySelector(".faq-trigger").addEventListener("click", () => {
    const open = !it.classList.contains("open");
    faqItems.forEach((o) => { o.classList.remove("open"); o.querySelector(".faq-trigger").setAttribute("aria-expanded", "false"); });
    if (open) { it.classList.add("open"); it.querySelector(".faq-trigger").setAttribute("aria-expanded", "true"); }
  }));

  // Enquiry
  const form = document.getElementById("enquire-form");
  const nameIn = document.getElementById("enq-name");
  const errEl = document.getElementById("enq-error");
  const trackBtns = Array.from(document.querySelectorAll(".track-btn"));
  const modeBtns = Array.from(document.querySelectorAll(".mode-btn"));
  const trackSel = document.getElementById("track-select");
  const modeSel = document.getElementById("mode-select");
  const okBox = document.getElementById("enq-success");
  const setTrack = (v) => { trackSel.value = v; trackBtns.forEach((b) => { const a = b.dataset.value === v; b.classList.toggle("selected", a); b.setAttribute("aria-checked", String(a)); }); };
  const setMode = (v) => { modeSel.value = v; modeBtns.forEach((b) => { const a = b.dataset.value === v; b.classList.toggle("selected", a); b.setAttribute("aria-checked", String(a)); }); };
  trackBtns.forEach((b) => b.addEventListener("click", () => setTrack(b.dataset.value)));
  modeBtns.forEach((b) => b.addEventListener("click", () => setMode(b.dataset.value)));
  document.querySelectorAll("[data-enquire-track]").forEach((btn) => btn.addEventListener("click", () => {
    setTrack(btn.dataset.enquireTrack); form.style.display = "block"; okBox.classList.remove("visible");
    document.getElementById("enquire").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => nameIn.focus({ preventScroll: true }), 500);
  }));
  nameIn.addEventListener("input", () => { if (nameIn.value.trim()) errEl.classList.remove("visible"); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameIn.value.trim();
    if (!name) { errEl.classList.add("visible"); nameIn.focus(); return; }
    const url = buildWaUrl(`Hi MindPilot AI Academy! My name is ${name}. Please share upcoming batch dates, timings, Kalyan venue details (if offline), and fees for the ${trackSel.value} batch (${modeSel.value}).`);
    trackEvent("enquiry_submit", { track: trackSel.value, mode: modeSel.value });
    window.open(url, "_blank", "noopener,noreferrer");
    document.getElementById("wa-fallback-link").href = url;
    document.getElementById("enq-success-text").textContent = `Thanks, ${name}. Your WhatsApp enquiry for ${trackSel.value} (${modeSel.value}) is ready.`;
    form.style.display = "none"; okBox.classList.add("visible"); launchConfetti();
  });
  document.getElementById("enq-reset-btn").addEventListener("click", () => { nameIn.value = ""; okBox.classList.remove("visible"); form.style.display = "block"; nameIn.focus(); });
  document.getElementById("share-page-btn").addEventListener("click", () => {
    trackEvent("whatsapp_share");
    window.open(buildWaUrl(`MindPilot AI Academy — practical weekend AI classes for Kids (8–12), Teens (13–17), and Adults (18+) in Kalyan & Online: ${window.location.href}`, false), "_blank", "noopener,noreferrer");
  });

  // Track Prospectus PDF downloads & direct WhatsApp button clicks
  document.querySelectorAll('a[href$=".pdf"]').forEach((link) => {
    link.addEventListener("click", () => trackEvent("prospectus_download"));
  });
  const fab = document.getElementById("wa-fab");
  if (fab) {
    fab.addEventListener("click", () => trackEvent("whatsapp_click", { source: "fab" }));
  }
}

function launchConfetti() {
  const c = document.getElementById("confetti-canvas");
  if (!c) return;
  const ctx = c.getContext("2d"); c.width = window.innerWidth; c.height = window.innerHeight;
  const pal = ["#12161d", "#1d4ed8", "#d94a2b", "#d99b38", "#15803d", "#c6f135"];
  const bits = Array.from({ length: 75 }, () => ({ x: c.width / 2, y: c.height * 0.45, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.72) * 14, s: Math.random() * 7 + 4, col: pal[Math.floor(Math.random() * pal.length)], r: Math.random() * 360, vr: (Math.random() - 0.5) * 10, l: 1 }));
  (function frame() {
    ctx.clearRect(0, 0, c.width, c.height); let alive = false;
    bits.forEach((p) => { if (p.l > 0) { alive = true; p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.r += p.vr; p.l -= 0.015; ctx.save(); ctx.globalAlpha = Math.max(0, p.l); ctx.translate(p.x, p.y); ctx.rotate((p.r * Math.PI) / 180); ctx.fillStyle = p.col; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.55); ctx.restore(); } });
    if (alive) requestAnimationFrame(frame); else ctx.clearRect(0, 0, c.width, c.height);
  })();
}

document.addEventListener("DOMContentLoaded", () => {
  initCircuitCanvas();
  initScrollChrome();
  initAiLabWidgets();
  initScrollReveals();
  initTrackTabs();
  initQuizGame();
  initMethodFaqEnquiry();
});
