/* ==========================================================================
   Moon Q — Application Logic (4ème Année Médecine)
   File: js/app.js
   ========================================================================== */

window.MOON_Q_DATA = window.MOON_Q_DATA || {
  lessons: [],
  exams: [],
  mindMaps: [],
  cat: []
};

const MODULES_4TH_YEAR = [
  "Cardio",
  "Pneumo",
  "Infectieux",
  "Neuro",
  "Hémato",
  "Gastro"
];

const GRADING_META = {
  improved: { label: "Partiel amélioré", hint: "Pénalité équilibrée sans 0 brutal" },
  simple: { label: "Partiel simple", hint: "Points partiels avec pénalité modérée" },
  strict: { label: "Tout ou rien", hint: "1 si réponse exacte à 100%, sinon 0" }
};

const SIMULATION_CONFIG = {
  defaultExamDate: "2027-01-15T08:30:00",
  examDatesByModule: {
    Cardio: "2027-01-15T08:30:00",
    Pneumo: "2027-01-18T08:30:00",
    Infectieux: "2027-01-21T08:30:00",
    Neuro: "2027-01-24T08:30:00",
    "Hémato": "2027-01-27T08:30:00",
    Gastro: "2027-01-30T08:30:00"
  },
  windowDays: 14,
  durationMinutes: 60,
  questionCount: 30
};

const STORAGE_KEYS = {
  state: "moonq_state_v1",
  theme: "moonq_theme_v1"
};

let simTimerInterval = null;
let simSession = null;

function escapeAttr(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeJsArg(value) {
  return String(value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'");
}

function normalizeModuleName(mod) {
  const s = String(mod || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
  if (!s) return "Cardio";
  if (s.includes("cardio")) return "Cardio";
  if (s.includes("pneumo") || s.includes("respir")) return "Pneumo";
  if (s.includes("infect")) return "Infectieux";
  if (s.includes("neuro")) return "Neuro";
  if (s.includes("hemato") || s.includes("onco")) return "Hémato";
  if (s.includes("gastro") || s.includes("hepato")) return "Gastro";
  return String(mod).trim();
}

function getLessonsData() {
  return Array.isArray(window.MOON_Q_DATA?.lessons) ? window.MOON_Q_DATA.lessons : [];
}
function getExamsData() {
  return Array.isArray(window.MOON_Q_DATA?.exams) ? window.MOON_Q_DATA.exams : [];
}
function getMindMapsData() {
  return Array.isArray(window.MOON_Q_DATA?.mindMaps) ? window.MOON_Q_DATA.mindMaps : [];
}
function getCatData() {
  return Array.isArray(window.MOON_Q_DATA?.cat) ? window.MOON_Q_DATA.cat : [];
}

function registerMoonQBatch(kind, items) {
  try {
    if (!Array.isArray(items) || !items.length) return;
    window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [], cat: [] };
    if (!Array.isArray(window.MOON_Q_DATA[kind])) window.MOON_Q_DATA[kind] = [];
    const bucket = window.MOON_Q_DATA[kind];
    const seen = new Set(bucket.map((x) => x && x.id).filter(Boolean));
    for (const item of items) {
      if (!item || typeof item !== "object") continue;
      if (item.id && seen.has(item.id)) continue;
      bucket.push(item);
      if (item.id) seen.add(item.id);
    }
    renderDashboard();
    if (state.currentView === "lessons") {
      if (state.section === "cat") renderCatView();
      else if (state.section === "mindmaps") renderMindMapsView();
      else if (state.section === "qcm") renderQcmView();
      else renderLessonsView();
    }
  } catch (err) {
    console.error("registerMoonQBatch error:", err);
  }
}

function loadSavedState() {
  const fallback = {
    currentView: "dashboard",
    selectedModule: "Neuro",
    section: "cat",
    selectedLessonId: null,
    selectedExamId: null,
    selectedMindMapId: null,
    selectedCatId: null,
    catChecklistMode: false,
    catChecks: {},
    mindMapZoom: 1,
    gradingMode: "improved",
    questionFilter: "all",
    yearFilter: "all",
    searchQuery: "",
    answers: {},
    mistakes: {}
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.state);
    if (!raw) return fallback;
    const p = JSON.parse(raw);
    return {
      ...fallback,
      ...p,
      selectedModule: normalizeModuleName(p.selectedModule || fallback.selectedModule),
      catChecklistMode: Boolean(p.catChecklistMode),
      catChecks: p.catChecks && typeof p.catChecks === "object" ? p.catChecks : {},
      answers: p.answers && typeof p.answers === "object" ? p.answers : {},
      mistakes: p.mistakes && typeof p.mistakes === "object" ? p.mistakes : {}
    };
  } catch {
    return fallback;
  }
}

const state = loadSavedState();
window.state = state;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEYS.state, JSON.stringify(state));
  } catch {}
}

function applyTheme(theme) {
  const t = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", t);
  try { localStorage.setItem(STORAGE_KEYS.theme, t); } catch {}
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(cur === "light" ? "dark" : "light");
}
function openQuickHelp() {
  document.getElementById("helpModal")?.classList.add("open");
}
function closeQuickHelp(e) {
  if (e && e.target && e.currentTarget && e.target !== e.currentTarget) return;
  document.getElementById("helpModal")?.classList.remove("open");
}

function getExamCountdown(moduleName = state.selectedModule) {
  const mod = normalizeModuleName(moduleName || "Cardio");
  const iso = SIMULATION_CONFIG.examDatesByModule?.[mod] || SIMULATION_CONFIG.defaultExamDate;
  const target = new Date(iso).getTime();
  if (Number.isNaN(target)) return { diffMs: 0, daysLeft: 0, isUnlocked: false, examDateIso: iso };
  const diffMs = target - Date.now();
  const daysLeft = Math.ceil(diffMs / 86400000);
  const isUnlocked = diffMs > 0 && daysLeft <= SIMULATION_CONFIG.windowDays;
  return { diffMs, daysLeft, isUnlocked, examDateIso: iso };
}

function syncSimulationNav() {
  const { daysLeft, isUnlocked } = getExamCountdown(state.selectedModule);
  const tab = document.querySelector('.nav-tab[data-view="simulation"]');
  const badge = document.getElementById("simBadge");
  if (tab) {
    tab.classList.toggle("locked", !isUnlocked);
    tab.setAttribute("aria-disabled", String(!isUnlocked));
  }
  if (badge) badge.textContent = isUnlocked ? `J-${Math.max(daysLeft, 0)}` : "🔒";
}

function navigateTo(viewName) {
  const allowed = ["dashboard", "lessons", "review", "simulation"];
  const targetView = allowed.includes(viewName) ? viewName : "dashboard";
  state.currentView = targetView;
  saveState();

  document.querySelectorAll(".main-content > .view").forEach((sec) => {
    const match = sec.id === `view-${targetView}`;
    sec.classList.toggle("active", match);
    sec.style.display = match ? "block" : "none";
  });
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === targetView);
  });

  if (targetView === "dashboard") renderDashboard();
  else if (targetView === "lessons") {
    renderModuleChips();
    switchModuleSection(state.section || "cat");
  } else if (targetView === "review") renderReviewView();
  else if (targetView === "simulation") renderSimulationView();
}

function openModule(moduleName, section = "lessons") {
  const mod = normalizeModuleName(moduleName);
  state.selectedModule = MODULES_4TH_YEAR.includes(mod) ? mod : "Cardio";
  state.section = ["qcm", "mindmaps", "cat"].includes(section) ? section : "lessons";
  state.selectedCatId = null;
  saveState();
  navigateTo("lessons");
}

function switchModuleSection(section) {
  const next = ["qcm", "mindmaps", "cat"].includes(section) ? section : "lessons";
  state.section = next;
  saveState();

  const lessonsBox = document.getElementById("moduleLessonsContainer");
  const qcmBox = document.getElementById("view-qcm");
  const mindMapsBox = document.getElementById("view-mindmaps");
  const catBox = document.getElementById("view-cat");

  const setBtn = (id, active) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle("btn-primary-sm", active);
    el.classList.toggle("btn-outline-sm", !active);
  };
  setBtn("btnModuleLessons", next === "lessons");
  setBtn("btnModuleQcm", next === "qcm");
  setBtn("btnModuleMindMaps", next === "mindmaps");
  setBtn("btnModuleCat", next === "cat");

  if (lessonsBox) lessonsBox.style.display = next === "lessons" ? "grid" : "none";
  if (qcmBox) qcmBox.style.display = next === "qcm" ? "block" : "none";
  if (mindMapsBox) mindMapsBox.style.display = next === "mindmaps" ? "block" : "none";
  if (catBox) catBox.style.display = next === "cat" ? "block" : "none";

  const modName = state.selectedModule || "Cardio";
  if (next === "qcm") {
    const t = document.getElementById("moduleQcmTitle");
    if (t) t.textContent = `Banque QCM — ${modName}`;
    renderQcmView();
  } else if (next === "mindmaps") {
    const t = document.getElementById("moduleMindMapTitle");
    if (t) t.textContent = `Mind Maps — ${modName}`;
    renderMindMapsView();
  } else if (next === "cat") {
    const t = document.getElementById("moduleCatTitle");
    if (t) t.textContent = `Conduite à tenir (ECOS) — ${modName}`;
    renderCatView();
  } else {
    renderLessonsView();
  }
}

function renderModuleChips() {
  const bar = document.getElementById("fourthYearModulesBar");
  if (!bar) return;
  bar.innerHTML = MODULES_4TH_YEAR.map((mod) => {
    const active = state.selectedModule === mod ? "active" : "";
    return `<button type="button" class="module-chip ${active}" onclick="openModule('${escapeJsArg(mod)}', state.section || 'cat')">${escapeAttr(mod)}</button>`;
  }).join("");
}

function setSearchQuery(value) {
  state.searchQuery = (value || "").trim().toLowerCase();
  saveState();
  if (state.currentView === "lessons") {
    if (state.section === "cat") renderCatView();
    else if (state.section === "mindmaps") renderMindMapsView();
    else if (state.section === "qcm") renderQcmView();
    else renderLessonsView();
  } else if (state.currentView === "review") renderReviewView();
}

function changeGradingMode(mode) {
  if (!GRADING_META[mode]) return;
  state.gradingMode = mode;
  saveState();
  syncGradingControls();
}

function syncGradingControls() {
  const meta = GRADING_META[state.gradingMode] || GRADING_META.improved;
  const dashSel = document.getElementById("dashboardGradingSelect");
  const qcmSel = document.getElementById("gradingModeSelect");
  const hint = document.getElementById("dashGradingHint");
  if (dashSel) dashSel.value = state.gradingMode;
  if (qcmSel) qcmSel.value = state.gradingMode;
  if (hint) hint.textContent = meta.hint;
}

function renderDashboard() {
  const lessons = getLessonsData();
  const exams = getExamsData();
  const totalQ = exams.reduce((s, e) => s + (Array.isArray(e.questions) ? e.questions.length : 0), 0);
  const revCount = Object.keys(state.mistakes || {}).length;

  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v); };
  setText("statLessonsCount", lessons.length);
  setText("statExamsCount", totalQ);
  setText("statReviewCount", revCount);
  setText("dashReviewCount", revCount);
  syncGradingControls();
  syncSimulationNav();

  const dl = document.getElementById("dashLessonsList");
  if (dl) {
    dl.innerHTML = MODULES_4TH_YEAR.map((mod) => {
      const c = lessons.filter((l) => normalizeModuleName(l?.module) === mod).length;
      return `<button type="button" class="mini-item" onclick="openModule('${escapeJsArg(mod)}', 'lessons')"><strong>${escapeAttr(mod)}</strong><span>${c} résumé(s) →</span></button>`;
    }).join("");
  }
  const de = document.getElementById("dashExamsList");
  if (de) {
    de.innerHTML = MODULES_4TH_YEAR.map((mod) => {
      const c = exams.filter((e) => normalizeModuleName(e?.module) === mod).reduce((s, e) => s + (e.questions?.length || 0), 0);
      return `<button type="button" class="mini-item" onclick="openModule('${escapeJsArg(mod)}', 'qcm')"><strong>${escapeAttr(mod)}</strong><span>${c} QCM →</span></button>`;
    }).join("");
  }
}

function renderLessonsView() {
  const catalogEl = document.getElementById("lessonsCatalog");
  const readerEl = document.getElementById("lessonReader");
  if (!catalogEl || !readerEl) return;
  const mod = normalizeModuleName(state.selectedModule);
  const list = getLessonsData().filter((l) => normalizeModuleName(l?.module) === mod);
  if (!list.length) {
    catalogEl.innerHTML = `<div class="empty-state">Aucun résumé pour ${escapeAttr(mod)}.</div>`;
    readerEl.innerHTML = `<div class="empty-state">Contenu en préparation.</div>`;
    return;
  }
  catalogEl.innerHTML = list.map((l, i) => `<button type="button" class="lesson-item ${i === 0 ? "active" : ""}"><strong>${escapeAttr(l.title || `Cours ${i + 1}`)}</strong></button>`).join("");
  readerEl.innerHTML = `<h2>${escapeAttr(list[0].title || "")}</h2><div>${list[0].content || ""}</div>`;
}

function renderQcmView() {
  const listEl = document.getElementById("questionsList");
  if (!listEl) return;
  const mod = normalizeModuleName(state.selectedModule);
  const exams = getExamsData().filter((e) => normalizeModuleName(e?.module) === mod);
  if (!exams.length) {
    listEl.innerHTML = `<div class="empty-state"><h3>Aucune série QCM pour ${escapeAttr(mod)}</h3></div>`;
  }
}

function renderMindMapsView() {
  const canvasEl = document.getElementById("mindMapCanvas");
  if (!canvasEl) return;
  const mod = normalizeModuleName(state.selectedModule);
  const maps = getMindMapsData().filter((m) => normalizeModuleName(m?.module) === mod);
  if (!maps.length) {
    canvasEl.innerHTML = `<div class="empty-state"><h3>Aucune Mind Map pour ${escapeAttr(mod)}</h3></div>`;
  }
}

/* CAT (ECOS) — Mode Étude / Navigation Structurée */
function getModuleCatItems() {
  const mod = normalizeModuleName(state.selectedModule);
  const items = getCatData().filter((c) => normalizeModuleName(c?.module) === mod);
  const q = state.searchQuery || "";
  if (!q) return items;
  return items.filter((c) => {
    const stepsText = (c.steps || []).map((s) => `${s.label || ""} ${(s.points || []).join(" ")}`).join(" ");
    return `${c.title || ""} ${c.redFlags || ""} ${c.rawText || ""} ${stepsText}`.toLowerCase().includes(q);
  });
}

function selectCatItem(catId) {
  state.selectedCatId = catId;
  saveState();
  renderCatView();
}
function jumpToCatStep(stepIndex) {
  document.getElementById(`cat-step-${stepIndex}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
function toggleCatChecklistMode() {
  state.catChecklistMode = !state.catChecklistMode;
  saveState();
  renderCatView();
}
function toggleCatCheck(catId, stepKey) {
  state.catChecks = state.catChecks || {};
  const key = `${catId}::${stepKey}`;
  state.catChecks[key] = !state.catChecks[key];
  saveState();
  renderCatView();
}
function formatCatPointHtml(text) {
  return escapeAttr(text).replace(
    /\b(Ou\s*:|NB\s*:|Attention\s*:|Conseils?\s*:)/gi,
    '<strong class="cat-tag">$1</strong>'
  );
}

function renderCatView() {
  const selectEl = document.getElementById("catSelect");
  const contentEl = document.getElementById("catContent");
  if (!contentEl) return;

  const modName = normalizeModuleName(state.selectedModule);
  const items = getModuleCatItems();
  if (!items.length) {
    if (selectEl) selectEl.innerHTML = `<option value="">Aucune fiche CAT</option>`;
    contentEl.innerHTML = `<div class="empty-state"><h3>Aucune fiche CAT (ECOS) pour ${escapeAttr(modName)}</h3></div>`;
    return;
  }

  const current = items.find((c) => String(c.id) === String(state.selectedCatId)) || items[0];
  state.selectedCatId = current.id;

  if (selectEl) {
    selectEl.innerHTML = items
      .map((c, i) => `<option value="${escapeAttr(c.id)}" ${c.id === current.id ? "selected" : ""}>${i + 1}. ${escapeAttr(c.title || c.id)}</option>`)
      .join("");
  }

  const checklistMode = Boolean(state.catChecklistMode);
  const checks = state.catChecks || {};
  const steps = Array.isArray(current.steps) ? current.steps : [];

  const tocHtml = steps.length > 1
    ? `<nav class="cat-toc">${steps.map((s, i) => `<button type="button" class="cat-toc-chip" onclick="jumpToCatStep(${i})">${escapeAttr(s.label || `Partie ${i + 1}`)}</button>`).join("")}</nav>`
    : "";

  const stepsHtml = steps.map((step, sIdx) => {
    const pts = Array.isArray(step.points) ? step.points : [];
    const listHtml = pts.map((pt, pIdx) => {
      const key = `${current.id}::${sIdx}-${pIdx}`;
      const checked = checks[key] ? "checked" : "";
      const txt = formatCatPointHtml(pt);
      if (checklistMode) {
        return `<li class="cat-check-item ${checked ? "is-done" : ""}"><label><input type="checkbox" ${checked} onchange="toggleCatCheck('${escapeJsArg(current.id)}', '${sIdx}-${pIdx}')" /><span>${txt}</span></label></li>`;
      }
      return `<li>${txt}</li>`;
    }).join("");
    return `<article id="cat-step-${sIdx}" class="cat-card cat-study-card"><div class="cat-card-head"><span class="cat-step-num">${sIdx + 1}</span><h3>${escapeAttr(step.label || `Partie ${sIdx + 1}`)}</h3></div><ul>${listHtml}</ul></article>`;
  }).join("");

  const redFlagsHtml = current.redFlags
    ? `<div class="cat-redflags"><strong>Repères / Urgence :</strong> ${escapeAttr(current.redFlags)}</div>`
    : "";

  const rawTextHtml = current.rawText
    ? `<details class="cat-raw-details"><summary>Texte intégral original (PDF — sans modification)</summary><pre class="cat-raw-pre">${escapeAttr(current.rawText)}</pre></details>`
    : "";

  const idx = items.findIndex((c) => c.id === current.id);
  const prev = idx > 0 ? items[idx - 1] : null;
  const next = idx < items.length - 1 ? items[idx + 1] : null;

  contentEl.innerHTML = `
    <div class="cat-header cat-study-header">
      <div class="cat-meta-row"><span class="badge">${escapeAttr(modName)}</span><span class="cat-counter">Fiche ${idx + 1} / ${items.length}</span></div>
      <h3>${escapeAttr(current.title || "")}</h3>
      ${current.context ? `<p class="cat-context">${escapeAttr(current.context)}</p>` : ""}
    </div>
    ${tocHtml}
    ${redFlagsHtml}
    <div class="cat-study-stack">${stepsHtml}</div>
    ${rawTextHtml}
    <div class="cat-nav-footer">
      ${prev ? `<button type="button" class="btn-outline-sm" onclick="selectCatItem('${escapeJsArg(prev.id)}')">← ${escapeAttr(prev.title)}</button>` : `<span></span>`}
      ${next ? `<button type="button" class="btn-primary-sm" onclick="selectCatItem('${escapeJsArg(next.id)}')">${escapeAttr(next.title)} →</button>` : `<span></span>`}
    </div>
  `;
}

function renderReviewView() {
  const el = document.getElementById("reviewList");
  if (el) el.innerHTML = `<div class="empty-state">Aucune question enregistrée pour le moment.</div>`;
}
function clearSavedMistakes() { state.mistakes = {}; saveState(); renderReviewView(); renderDashboard(); }
function renderSimulationView() {
  const c = document.getElementById("simulationContainer");
  if (c) c.innerHTML = `<div class="sim-locked-card"><span class="badge">🔒 Verrouillé</span><h2>Simulation d'examen</h2></div>`;
}

window.registerMoonQBatch = registerMoonQBatch;
window.navigateTo = navigateTo;
window.openModule = openModule;
window.switchModuleSection = switchModuleSection;
window.setSearchQuery = setSearchQuery;
window.changeGradingMode = changeGradingMode;
window.toggleTheme = toggleTheme;
window.openQuickHelp = openQuickHelp;
window.closeQuickHelp = closeQuickHelp;
window.selectCatItem = selectCatItem;
window.jumpToCatStep = jumpToCatStep;
window.toggleCatChecklistMode = toggleCatChecklistMode;
window.toggleCatCheck = toggleCatCheck;
window.clearSavedMistakes = clearSavedMistakes;

function bootApp() {
  try { applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || "light"); } catch { applyTheme("light"); }
  renderModuleChips();
  renderDashboard();
  navigateTo(state.currentView || "dashboard");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootApp);
} else {
  bootApp();
}
