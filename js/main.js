/* =====================================================================
   MindPilot AI Academy — Clean Interactive Engine
   Rotating AI Headline | Subtle Canvas | Gliding Tabs | 36-Q Quiz
   ===================================================================== */

const WHATSAPP_NUMBER = "919076417359";

function trackEvent(name, props = {}) {
  try {
    if (typeof window.va === "function") window.va("event", { name, ...props });
  } catch { /* ignore */ }
}

function buildWaUrl(msg, withNumber = true) {
  const enc = encodeURIComponent(msg);
  return withNumber ? `https://wa.me/${WHATSAPP_NUMBER}?text=${enc}` : `https://wa.me/?text=${enc}`;
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 1. Hero Rotating Subtitle — Instantly communicates who we teach AI to
function initHeroRotator() {
  const el = document.getElementById("rotating-word");
  if (!el) return;
  const phrases = [
    "for Kids, Teens & Adults.",
    "in Kalyan & Live Online.",
    "without boring jargon.",
    "with real-world projects."
  ];
  let idx = 0;
  setInterval(() => {
    el.classList.add("fade-out");
    setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      el.textContent = phrases[idx];
      el.classList.remove("fade-out");
    }, 340);
  }, 2800);
}

// 2. Subtle Interactive Background Canvas + Click Ripples
function initCanvasAndRipples() {
  document.addEventListener("pointerdown", (e) => {
    const ring = document.createElement("span");
    ring.className = "page-pulse-ring";
    ring.style.left = `${e.clientX}px`; ring.style.top = `${e.clientY}px`;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 650);

    const btn = e.target.closest(".btn, .track-tab, .quiz-filter-btn, .quiz-opt, .choice-btn, .hero-track-card");
    if (btn) {
      const r = btn.getBoundingClientRect();
      const rip = document.createElement("span");
      const sz = Math.max(r.width, r.height) * 0.7;
      rip.className = "btn-ripple";
      rip.style.width = `${sz}px`; rip.style.height = `${sz}px`;
      rip.style.left = `${e.clientX - r.left}px`; rip.style.top = `${e.clientY - r.top}px`;
      btn.appendChild(rip);
      setTimeout(() => rip.remove(), 550);
    }
  });

  const canvas = document.getElementById("bg-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, nodes = [], traces = [], packets = [], ripples = [], scrollY = 0;
  const ptr = { x: -999, y: -999, on: false };

  function buildCircuitTraces() {
    traces = [];
    const cols = Math.max(6, Math.floor(w / 220));
    for (let i = 0; i < cols; i++) {
      const startX = (i + 0.5) * (w / cols) + (Math.random() - 0.5) * 60;
      const startY = Math.random() * h;
      const dir = Math.random() > 0.5 ? 1 : -1;
      const seg1 = 60 + Math.random() * 90;
      const seg2 = 45 + Math.random() * 75;
      const seg3 = 70 + Math.random() * 110;
      traces.push([
        { x: startX, y: startY },
        { x: startX + dir * seg1, y: startY },
        { x: startX + dir * seg1, y: startY + (Math.random() > 0.5 ? 1 : -1) * seg2 },
        { x: startX + dir * (seg1 + seg3), y: startY + (Math.random() > 0.5 ? 1 : -1) * seg2 }
      ]);
    }
    packets = traces.map((_, ti) => ({ ti, t: Math.random(), speed: 0.0028 + Math.random() * 0.0024 }));
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(54, Math.max(24, Math.floor((w * h) / 23000)));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.24, vy: (Math.random() - 0.5) * 0.24,
      r: Math.random() * 1.8 + 1.1,
      accent: Math.random() > 0.62
    }));
    buildCircuitTraces();
  }

  document.addEventListener("pointerdown", (e) => {
    ripples.push({ x: e.clientX, y: e.clientY, r: 10, maxR: 150, alpha: 0.34 });
  });
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });
  window.addEventListener("pointermove", (e) => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true; }, { passive: true });
  window.addEventListener("pointerleave", () => { ptr.on = false; });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const s = scrollY * 0.05;

    // 1. Subtle AI circuit board traces + moving signal packets
    traces.forEach((pts, ti) => {
      ctx.beginPath();
      pts.forEach((p, idx) => {
        const py = ((p.y - s * 0.7) % h + h) % h;
        if (idx === 0) ctx.moveTo(p.x, py);
        else {
          const prevY = ((pts[idx - 1].y - s * 0.7) % h + h) % h;
          if (Math.abs(py - prevY) < h * 0.5) ctx.lineTo(p.x, py);
          else ctx.moveTo(p.x, py);
        }
      });
      ctx.strokeStyle = "rgba(29, 78, 216, 0.11)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Pin nodes at trace endpoints
      [pts[0], pts[pts.length - 1]].forEach((ep) => {
        const ey = ((ep.y - s * 0.7) % h + h) % h;
        ctx.beginPath(); ctx.arc(ep.x, ey, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(29, 78, 216, 0.24)"; ctx.fill();
      });

      // Moving data packet dot
      const pk = packets[ti];
      pk.t = (pk.t + pk.speed) % 1;
      const segCount = pts.length - 1;
      const scaled = pk.t * segCount;
      const si = Math.min(segCount - 1, Math.floor(scaled));
      const frac = scaled - si;
      const a = pts[si], b = pts[si + 1];
      const ay = ((a.y - s * 0.7) % h + h) % h;
      const by = ((b.y - s * 0.7) % h + h) % h;
      if (Math.abs(by - ay) < h * 0.5) {
        const px = a.x + (b.x - a.x) * frac;
        const py = ay + (by - ay) * frac;
        ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = ti % 2 === 0 ? "rgba(29, 78, 216, 0.58)" : "rgba(217, 74, 43, 0.48)";
        ctx.fill();
      }
    });

    // 2. Click radar ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 3.2; rp.alpha -= 0.008;
      if (rp.alpha <= 0 || rp.r >= rp.maxR) { ripples.splice(i, 1); continue; }
      ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(29, 78, 216, ${rp.alpha})`; ctx.lineWidth = 1.25; ctx.stroke();
    }

    // 3. Drifting neural nodes + cursor web connections
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < -10) a.x = w + 10; if (a.x > w + 10) a.x = -10;
      if (a.y < -10) a.y = h + 10; if (a.y > h + 10) a.y = -10;
      const ay = ((a.y - s) % h + h) % h;
      if (ptr.on) {
        const pd = Math.hypot(ptr.x - a.x, ptr.y - ay);
        if (pd < 155) {
          ctx.beginPath(); ctx.moveTo(a.x, ay); ctx.lineTo(ptr.x, ptr.y);
          ctx.strokeStyle = `rgba(29, 78, 216, ${(1 - pd / 155) * 0.28})`; ctx.lineWidth = 1; ctx.stroke();
        }
      }
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], by = ((b.y - s) % h + h) % h, d = Math.hypot(a.x - b.x, ay - by);
        if (d < 130) {
          ctx.beginPath(); ctx.moveTo(a.x, ay); ctx.lineTo(b.x, by);
          ctx.strokeStyle = `rgba(18, 22, 29, ${(1 - d / 130) * 0.085})`; ctx.lineWidth = 0.85; ctx.stroke();
        }
      }
      ctx.beginPath(); ctx.arc(a.x, ay, a.r, 0, Math.PI * 2);
      ctx.fillStyle = a.accent ? "rgba(29, 78, 216, 0.32)" : "rgba(18, 22, 29, 0.22)"; ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  resize(); requestAnimationFrame(draw);
}

// 3. Navbar, Progress Bar, Scroll Gear & Reveals
function initChromeAndScroll() {
  const nav = document.getElementById("navbar");
  const prog = document.getElementById("scroll-progress");
  const gear = document.getElementById("hero-gear");
  const brandMark = document.querySelector(".brand-mark svg");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const links = Array.from(document.querySelectorAll(".nav-links a"));
  const secs = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 16);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    if (gear) gear.style.transform = `rotate(${(y * 0.16).toFixed(1)}deg)`;
    if (brandMark) brandMark.style.transform = `rotate(${(y * 0.12).toFixed(1)}deg)`;
    let act = "";
    secs.forEach((s) => { if (y >= s.offsetTop - 160) act = `#${s.id}`; });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === act));
  }

  const setOpen = (o) => {
    menuBtn.classList.toggle("is-open", o);
    menuBtn.setAttribute("aria-expanded", String(o));
    drawer.classList.toggle("is-open", o);
    drawer.setAttribute("aria-hidden", String(!o));
  };
  menuBtn.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (!("IntersectionObserver" in window)) { reveals.forEach((el) => el.classList.add("is-visible")); return; }
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); o.unobserve(e.target); } });
  }, { threshold: 0.1 });
  reveals.forEach((el) => obs.observe(el));
}

// 4. Gliding Track Tabs
function initTrackTabs() {
  const wrap = document.getElementById("track-tabs");
  const glider = document.getElementById("tab-glider");
  const tabs = Array.from(document.querySelectorAll(".track-tab"));
  const panels = Array.from(document.querySelectorAll(".track-world"));
  const colors = { kids: "#fde047", teens: "#13161c", adults: "#152623" };

  function place(btn) {
    if (!glider || !wrap || !btn) return;
    const wr = wrap.getBoundingClientRect(), br = btn.getBoundingClientRect();
    glider.style.width = `${br.width}px`;
    glider.style.transform = `translateX(${br.left - wr.left - 4}px)`;
    glider.style.background = colors[btn.dataset.track] || "#12161d";
  }

  function activate(key) {
    let active = null;
    tabs.forEach((t) => {
      const m = t.dataset.track === key;
      t.classList.toggle("active", m);
      t.setAttribute("aria-selected", String(m));
      if (m) active = t;
    });
    place(active);
    panels.forEach((p) => p.classList.toggle("active", p.id === `panel-${key}`));
  }

  tabs.forEach((t) => t.addEventListener("click", () => { activate(t.dataset.track); trackEvent("track_select", { track: t.dataset.track }); }));
  document.querySelectorAll("[data-jump-track]").forEach((btn) => btn.addEventListener("click", () => {
    activate(btn.dataset.jumpTrack);
    trackEvent("track_select", { track: btn.dataset.jumpTrack, source: "hero" });
    document.getElementById("programs").scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  window.addEventListener("resize", () => place(tabs.find((t) => t.classList.contains("active"))));
  requestAnimationFrame(() => place(tabs[0]));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => place(tabs.find((t) => t.classList.contains("active"))));
}

// 5. Compact Arcade 36-Scenario Unique Quiz with Smart Tier Feedback
function initQuiz() {
  const BANK = Array.isArray(window.MINDPILOT_QUIZ_BANK) ? window.MINDPILOT_QUIZ_BANK : [];
  if (!BANK.length) return;
  const KEY = "mindpilot_seen_quiz_ids_v1";
  const BEST_KEY = "mindpilot_best_quiz_score_v1";
  const SIZE = 5;
  const startV = document.getElementById("quiz-start-view");
  const playV = document.getElementById("quiz-play-view");
  const resV = document.getElementById("quiz-result-view");
  const filterBtns = Array.from(document.querySelectorAll(".quiz-filter-btn"));
  const statusEl = document.getElementById("quiz-bank-status");
  const streakEl = document.getElementById("quiz-streak-top");
  const bestEl = document.getElementById("quiz-best-score");
  const dotsEl = document.getElementById("quiz-dots");
  const fillEl = document.getElementById("quiz-progress-fill");
  const scoreEl = document.getElementById("quiz-score-live");
  const qEl = document.getElementById("quiz-question-text");
  const optsEl = document.getElementById("quiz-options");
  const fbEl = document.getElementById("quiz-feedback");
  const fbH = document.getElementById("feedback-heading");
  const fbT = document.getElementById("feedback-text");
  const nextBtn = document.getElementById("quiz-next-btn");
  const stampEl = document.getElementById("result-stamp");
  const tagEl = document.getElementById("result-tag");
  const ctaBtn = document.getElementById("result-cta-btn");

  let group = "mixed", round = [], idx = 0, pts = 0, right = 0, streak = 0, hist = [];
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
  const save = (ids) => { try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch {} };
  const loadBest = () => { try { return localStorage.getItem(BEST_KEY); } catch { return null; } };
  const saveBest = (val) => { try { localStorage.setItem(BEST_KEY, String(val)); } catch {} };
  const show = (v) => [startV, playV, resV].forEach((x) => x.classList.toggle("active", x === v));

  function updateBestDisplay() {
    if (!bestEl) return;
    const b = loadBest();
    bestEl.textContent = b !== null ? `${b}/5` : "—";
  }

  function updateStatus() {
    const pool = group === "mixed" ? BANK : BANK.filter((q) => q.group === group);
    const seen = new Set(load());
    const left = pool.filter((q) => !seen.has(q.id)).length;
    statusEl.textContent = `${pool.length} Scenarios · ${left === 0 ? "Fresh Reshuffle" : `${left} Unseen`}`;
  }

  function pickRound() {
    const pool = group === "mixed" ? BANK : BANK.filter((q) => q.group === group);
    let seen = load();
    const unseen = pool.filter((q) => !seen.includes(q.id));
    if (unseen.length < SIZE) {
      const ids = new Set(pool.map((q) => q.id));
      const keep = shuffle(unseen);
      seen = seen.filter((id) => !ids.has(id));
      round = keep.concat(shuffle(pool.filter((q) => !keep.some((u) => u.id === q.id)))).slice(0, SIZE);
    } else round = shuffle(unseen).slice(0, SIZE);
    save(Array.from(new Set(seen.concat(round.map((q) => q.id)))));
  }

  function renderDots() {
    dotsEl.innerHTML = "";
    for (let i = 0; i < SIZE; i++) {
      const d = document.createElement("span");
      d.className = "quiz-dot" + (hist[i] === true ? " right" : hist[i] === false ? " wrong" : i === idx ? " current" : "");
      dotsEl.appendChild(d);
    }
    if (fillEl) fillEl.style.width = `${((idx + (hist[idx] !== undefined ? 1 : 0)) / SIZE) * 100}%`;
  }

  function renderQ() {
    const q = round[idx];
    qEl.textContent = q.prompt;
    fbEl.className = "quiz-feedback";
    optsEl.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    shuffle(q.options).forEach((txt, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "quiz-opt"; b.dataset.value = txt;
      b.innerHTML = `<span class="opt-key">${letters[i]}</span><span></span>`;
      b.querySelector("span:last-child").textContent = txt;
      b.addEventListener("click", () => {
        const ok = txt === q.answer;
        optsEl.querySelectorAll(".quiz-opt").forEach((x) => { x.disabled = true; if (x.dataset.value === q.answer) x.classList.add("is-correct"); });
        hist[idx] = ok;
        if (ok) {
          right += 1; streak += 1; pts += 100;
          fbH.textContent = streak >= 2 ? `Correct (${streak} streak!) — +100 pts` : "Correct — +100 pts";
          fbEl.className = "quiz-feedback visible good";
        } else {
          streak = 0; b.classList.add("is-wrong");
          fbH.textContent = "Not quite — here is the catch:";
          fbEl.className = "quiz-feedback visible bad";
        }
        fbT.textContent = q.explain;
        scoreEl.textContent = `${pts} PTS`;
        streakEl.textContent = `Streak ${streak}`;
        streakEl.classList.toggle("quiz-streak-hot", streak >= 2);
        nextBtn.textContent = idx === SIZE - 1 ? "See My Result" : "Next Question";
        renderDots();
      });
      optsEl.appendChild(b);
    });
    renderDots();
  }

  function showResult() {
    document.getElementById("result-score-big").textContent = `${right}/${SIZE}`;
    const prevBest = loadBest();
    if (prevBest === null || right > Number(prevBest)) saveBest(right);
    updateBestDisplay();

    // Smart personalized tier messaging
    stampEl.className = "result-stamp";
    if (right === 5) {
      stampEl.classList.add("stamp-high");
      tagEl.textContent = "AI Pilot Ready · 5/5";
      document.getElementById("result-title").textContent = "You're already built for AI — come build with us.";
      document.getElementById("result-desc").textContent = "Perfect score! You spotted every trap. Imagine turning those instincts into real apps, workflows, or storybooks in a live weekend batch.";
      ctaBtn.textContent = "Build With Us";
      ctaBtn.href = "#enquire";
      launchConfetti();
    } else if (right >= 3) {
      stampEl.classList.add("stamp-high");
      tagEl.textContent = "Sharp Spotter · Strong Score";
      document.getElementById("result-title").textContent = "You're here for the AI — to get more, come to us.";
      document.getElementById("result-desc").textContent = "Strong instincts on real-world AI! Join a small live weekend cohort to master structured prompts, verification, and hands-on projects.";
      ctaBtn.textContent = "Get Batch Dates";
      ctaBtn.href = "#enquire";
      launchConfetti();
    } else if (right >= 1) {
      stampEl.classList.add("stamp-low");
      tagEl.textContent = "Welcome Back Into the AI World";
      document.getElementById("result-title").textContent = "You're back into the AI world — let's level up together.";
      document.getElementById("result-desc").textContent = "These tricky real-life traps catch almost everyone at first. Good news: spotting them clearly is exactly what we practice live from Week 1.";
      ctaBtn.textContent = "See Our Programs";
      ctaBtn.href = "#programs";
    } else {
      stampEl.classList.add("stamp-low");
      tagEl.textContent = "Fresh Start Into AI";
      document.getElementById("result-title").textContent = "Fresh start into the AI world — zero stress.";
      document.getElementById("result-desc").textContent = "Every confident learner starts right here. Play 5 brand-new scenarios below, or start calmly with our beginner-friendly weekend batch.";
      ctaBtn.textContent = "Explore Tracks";
      ctaBtn.href = "#programs";
    }

    trackEvent("quiz_complete", { group, score: right });
    show(resV);
  }

  function start() {
    pickRound(); updateStatus();
    idx = 0; pts = 0; right = 0; hist = [];
    scoreEl.textContent = "0 PTS"; show(playV); renderQ();
  }

  filterBtns.forEach((b) => b.addEventListener("click", () => {
    group = b.dataset.qgroup; filterBtns.forEach((x) => x.classList.toggle("active", x === b)); updateStatus();
  }));
  document.getElementById("quiz-start-btn").addEventListener("click", start);
  document.getElementById("quiz-replay-btn").addEventListener("click", start);
  nextBtn.addEventListener("click", () => {
    if (idx < SIZE - 1) { idx += 1; renderQ(); }
    else showResult();
  });
  document.getElementById("quiz-share-btn").addEventListener("click", () => {
    trackEvent("whatsapp_share", { source: "quiz" });
    window.open(buildWaUrl(`I scored ${right}/5 on the MindPilot AI Academy quiz. Try your own fresh round: ${window.location.href}#quiz`, false), "_blank", "noopener,noreferrer");
  });
  updateBestDisplay();
  updateStatus();
}

// 6. FAQ, WhatsApp Enquiry & Analytics Hooks
function initFaqAndEnquiry() {
  const faq = Array.from(document.querySelectorAll(".faq-item"));
  faq.forEach((it) => it.querySelector(".faq-trigger").addEventListener("click", () => {
    const o = !it.classList.contains("open");
    faq.forEach((x) => { x.classList.remove("open"); x.querySelector(".faq-trigger").setAttribute("aria-expanded", "false"); });
    if (o) { it.classList.add("open"); it.querySelector(".faq-trigger").setAttribute("aria-expanded", "true"); }
  }));

  const form = document.getElementById("enquire-form");
  const nameIn = document.getElementById("enq-name");
  const errEl = document.getElementById("enq-error");
  const tBtns = Array.from(document.querySelectorAll(".track-btn"));
  const mBtns = Array.from(document.querySelectorAll(".mode-btn"));
  const tSel = document.getElementById("track-select");
  const mSel = document.getElementById("mode-select");
  const okBox = document.getElementById("enq-success");

  const setT = (v) => { tSel.value = v; tBtns.forEach((b) => { const a = b.dataset.value === v; b.classList.toggle("selected", a); b.setAttribute("aria-checked", String(a)); }); };
  const setM = (v) => { mSel.value = v; mBtns.forEach((b) => { const a = b.dataset.value === v; b.classList.toggle("selected", a); b.setAttribute("aria-checked", String(a)); }); };
  tBtns.forEach((b) => b.addEventListener("click", () => setT(b.dataset.value)));
  mBtns.forEach((b) => b.addEventListener("click", () => setM(b.dataset.value)));

  document.querySelectorAll("[data-enquire-track]").forEach((btn) => btn.addEventListener("click", () => {
    setT(btn.dataset.enquireTrack); form.style.display = "block"; okBox.classList.remove("visible");
    document.getElementById("enquire").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => nameIn.focus({ preventScroll: true }), 480);
  }));

  nameIn.addEventListener("input", () => { if (nameIn.value.trim()) errEl.classList.remove("visible"); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameIn.value.trim();
    if (!name) { errEl.classList.add("visible"); nameIn.focus(); return; }
    const extra = document.getElementById("enq-message")?.value.trim();
    const url = buildWaUrl(`Hi MindPilot AI Academy! My name is ${name}. Please share upcoming batch dates, timings, Kalyan venue details (if offline), and fees for the ${tSel.value} batch (${mSel.value}).${extra ? ` Note: ${extra}` : ""}`);
    trackEvent("enquiry_submit", { track: tSel.value, mode: mSel.value });
    window.open(url, "_blank", "noopener,noreferrer");
    document.getElementById("wa-fallback-link").href = url;
    document.getElementById("enq-success-text").textContent = `Thanks, ${name}. Your WhatsApp enquiry for ${tSel.value} (${mSel.value}) is ready.`;
    form.style.display = "none"; okBox.classList.add("visible"); launchConfetti();
  });

  document.getElementById("enq-reset-btn").addEventListener("click", () => {
    nameIn.value = ""; okBox.classList.remove("visible"); form.style.display = "block"; nameIn.focus();
  });

  document.querySelectorAll('a[href$=".pdf"]').forEach((l) => l.addEventListener("click", () => trackEvent("prospectus_download")));
  const fab = document.getElementById("wa-fab");
  if (fab) fab.addEventListener("click", () => trackEvent("whatsapp_click", { source: "fab" }));
}

function launchConfetti() {
  const c = document.getElementById("confetti-canvas");
  if (!c) return;
  const ctx = c.getContext("2d"); c.width = window.innerWidth; c.height = window.innerHeight;
  const pal = ["#12161d", "#1d4ed8", "#d94a2b", "#d99b38", "#15803d", "#c6f135"];
  const bits = Array.from({ length: 70 }, () => ({ x: c.width / 2, y: c.height * 0.45, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.72) * 14, s: Math.random() * 7 + 4, col: pal[Math.floor(Math.random() * pal.length)], r: Math.random() * 360, vr: (Math.random() - 0.5) * 10, l: 1 }));
  (function frame() {
    ctx.clearRect(0, 0, c.width, c.height); let alive = false;
    bits.forEach((p) => { if (p.l > 0) { alive = true; p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.r += p.vr; p.l -= 0.016; ctx.save(); ctx.globalAlpha = Math.max(0, p.l); ctx.translate(p.x, p.y); ctx.rotate((p.r * Math.PI) / 180); ctx.fillStyle = p.col; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.55); ctx.restore(); } });
    if (alive) requestAnimationFrame(frame); else ctx.clearRect(0, 0, c.width, c.height);
  })();
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroRotator();
  initCanvasAndRipples();
  initChromeAndScroll();
  initTrackTabs();
  initQuiz();
  initFaqAndEnquiry();
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
