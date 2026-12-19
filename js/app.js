/* ==========================================================================
   Moon Q — Application Logic (4ème Année Médecine)
   ========================================================================== */

const MODULES_4TH_YEAR = [
  "Cardio",
  "Pneumo",
  "Infectieux",
  "Neuro",
  "Hémato",
  "Gastro"
];

const GRADING_META = {
  improved: {
    label: "Partiel amélioré",
    hint: "Pénalité équilibrée sans 0 brutal"
  },
  simple: {
    label: "Partiel simple",
    hint: "Points partiels avec pénalité modérée"
  },
  strict: {
    label: "Tout ou rien",
    hint: "1 si réponse exacte à 100%, sinon 0"
  }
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

function cleanLessonExamTitle(rawTitle, fallback = "Sans titre") {
  const s = String(rawTitle || fallback).trim();
  const cleaned = s
    .replace(/^(Pneumologie|Cardiologie|Infectieux|Neurologie|Hématologie|Gastro-entérologie)\s*[—–-]\s*/i, "")
    .replace(/\s*\(\d{4}[^)]*\)\s*$/g, "")
    .replace(/\s*[—–-]\s*Série\s*\d+.*$/i, "")
    .replace(/\s*Série\s*\d+\s*$/i, "")
    .trim();
  return cleaned || s;
}

function getLessonTitle(lesson, index = 0) {
  if (!lesson || typeof lesson !== "object") return `Cours ${index + 1}`; return ( lesson.title \vert{}\vert{} lesson.name \vert{}\vert{} lesson.nom \vert{}\vert{} lesson.titre \vert{}\vert{} lesson.label \vert{}\vert{} lesson.heading \vert{}\vert{} `Cours ${index + 1}`
  );
}

function getLessonId(lesson, index = 0) {
  if (!lesson || typeof lesson !== "object") return index;
  return lesson.id ?? lesson.slug ?? lesson.key ?? index;
}

function isLessonObject(item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return false;
  if (Array.isArray(item.questions) || Array.isArray(item.options)) return false;
  return (
    "content" in item ||
    "body" in item ||
    "summary" in item ||
    "resume" in item ||
    "résumé" in item ||
    "title" in item ||
    "titre" in item ||
    "name" in item
  );
}

function extractRecordsByKind(root, kind) {
  const results = [];
  const seen = new Set();

  function walk(val, depth = 0, parentMod = null) {
    if (!val || depth > 5 || typeof val !== "object" || seen.has(val)) return;
    seen.add(val);

    if (Array.isArray(val)) {
      for (const item of val) {
        if (!item || typeof item !== "object") continue;
        if (kind === "exams" && Array.isArray(item.questions)) {
          results.push(parentMod && !item.module ? { ...item, module: parentMod } : item);
        } else if (kind === "lessons" && isLessonObject(item)) {
          results.push(parentMod && !item.module ? { ...item, module: parentMod } : item);
        }
      }
      return;
    }

    for (const [key, child] of Object.entries(val)) {
      if (kind === "lessons" && /exam|qcm|quiz|mistake|mindmap|cat/i.test(key)) continue;
      if (kind === "exams" && /lesson|course|resume|résumé|cours|mindmap|cat/i.test(key)) continue;

      const nextMod =
        MODULES_4TH_YEAR.find((m) => m.toLowerCase() === key.toLowerCase()) ||
        (normalizeModuleName(key) !== key ? normalizeModuleName(key) : parentMod);

      walk(child, depth + 1, nextMod);
    }
  }

  walk(root, 0, null);
  return results;
}

function getLessonsData() {
  const moonData = window.MOON_Q_DATA;
  const direct = [
    moonData?.lessons,
    window.LESSONS_DATA,
    window.LESSONS,
    window.lessonsData,
    window.COURSES_DATA,
    window.RESUMES_DATA,
    typeof LESSONS_DATA !== "undefined" ? LESSONS_DATA : null,
    typeof LESSONS !== "undefined" ? LESSONS : null
  ];

  for (const src of direct) {
    if (Array.isArray(src) && src.length) return src;
    if (src && typeof src === "object") {
      const nested = extractRecordsByKind(src, "lessons");
      if (nested.length) return nested;
    }
  }

  if (moonData) {
    const fromMoonQ = extractRecordsByKind(moonData, "lessons");
    if (fromMoonQ.length) return fromMoonQ;
  }

  return [];
}

function getExamsData() {
  const moonData = window.MOON_Q_DATA;
  const direct = [
    moonData?.exams,
    window.EXAMS_DATA,
    window.EXAMS,
    window.examsData,
    window.QCM_DATA,
    typeof EXAMS_DATA !== "undefined" ? EXAMS_DATA : null
  ];

  for (const src of direct) {
    if (Array.isArray(src) && src.length) return src;
    if (src && typeof src === "object") {
      const nested = extractRecordsByKind(src, "exams");
      if (nested.length) return nested;
    }
  }

  if (moonData) {
    const fromMoonQ = extractRecordsByKind(moonData, "exams");
    if (fromMoonQ.length) return fromMoonQ;
  }

  return [];
}

function getMindMapsData() {
  const moonMaps = window.MOON_Q_DATA?.mindMaps;
  if (Array.isArray(moonMaps) && moonMaps.length) return moonMaps;
  if (Array.isArray(window.MIND_MAPS_DATA) && window.MIND_MAPS_DATA.length) {
    return window.MIND_MAPS_DATA;
  }
  return [];
}

function getCatData() {
  const moonCat = window.MOON_Q_DATA?.cat;
  if (Array.isArray(moonCat) && moonCat.length) return moonCat;
  if (Array.isArray(window.CAT_DATA) && window.CAT_DATA.length) return window.CAT_DATA;
  return [];
}

function registerMoonQBatch(kind, items) {
  try {
    if (!Array.isArray(items) || !items.length) return;
    window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [], cat: [] };
    if (!Array.isArray(window.MOON_Q_DATA[kind])) {
      window.MOON_Q_DATA[kind] = [];
    }
    const bucket = window.MOON_Q_DATA[kind];
    const seen = new Set(bucket.map((entry) => entry && entry.id).filter(Boolean));

    for (const item of items) {
      if (!item || typeof item !== "object") continue;
      if (item.id && seen.has(item.id)) continue;
      bucket.push(item);
      if (item.id) seen.add(item.id);
    }

    if (typeof renderDashboard === "function") renderDashboard();
    if (state.currentView === "lessons") {
      if (state.section === "cat" && kind === "cat") renderCatView();
      else if (state.section === "mindmaps" && kind === "mindMaps") renderMindMapsView();
      else if (state.section === "qcm" && kind === "exams") renderQcmView();
      else if (state.section === "lessons" && kind === "lessons") renderLessonsView();
    }
  } catch (err) {
    console.error(`Moon Q registerMoonQBatch(${kind}) error:`, err);
  }
}

function loadSavedState() {
  const fallback = {
    currentView: "dashboard",
    selectedModule: "Cardio",
    section: "lessons",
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
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      selectedModule: normalizeModuleName(parsed.selectedModule || fallback.selectedModule),
      yearFilter: parsed.yearFilter || "all",
      mindMapZoom: Number.isFinite(Number(parsed.mindMapZoom)) ? Number(parsed.mindMapZoom) : 1,
      catChecklistMode: Boolean(parsed.catChecklistMode),
      catChecks: parsed.catChecks && typeof parsed.catChecks === "object" ? parsed.catChecks : {},
      answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
      mistakes: parsed.mistakes && typeof parsed.mistakes === "object" ? parsed.mistakes : {}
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
  } catch {
    // Ignore storage quota issues
  }
}

/* --------------------------------------------------------------------------
   Theme & Help Modal
   -------------------------------------------------------------------------- */
function applyTheme(theme) {
  const t = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", t);
  try {
    localStorage.setItem(STORAGE_KEYS.theme, t);
  } catch {
    // Ignore
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "light" ? "dark" : "light");
}

function openQuickHelp() {
  const modal = document.getElementById("helpModal");
  if (modal) modal.classList.add("open");
}

function closeQuickHelp(event) {
  if (event && event.target && event.currentTarget && event.target !== event.currentTarget) return;
  const modal = document.getElementById("helpModal");
  if (modal) modal.classList.remove("open");
}

/* --------------------------------------------------------------------------
   Simulation Countdown & Engine
   -------------------------------------------------------------------------- */
function getExamCountdown(moduleName = state.selectedModule) {
  const mod = normalizeModuleName(moduleName || "Cardio");
  const iso =
    SIMULATION_CONFIG.examDatesByModule?.[mod] ||
    SIMULATION_CONFIG.defaultExamDate;
  const target = new Date(iso).getTime();

  if (Number.isNaN(target)) {
    return { diffMs: 0, daysLeft: 0, isUnlocked: false, examDateIso: iso };
  }

  const diffMs = target - Date.now();
  const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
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
    tab.title = isUnlocked
      ? `Simulation disponible (J-${Math.max(daysLeft, 0)})`
      : daysLeft > 0
        ? `Ouverture dans ${Math.max(daysLeft - SIMULATION_CONFIG.windowDays, 1)} j` : "Examen passé"; }  if (badge) { badge.textContent = isUnlocked ? `J-${Math.max(daysLeft, 0)}` : "🔒";
  }
}

function buildSimulationPool(moduleName, count = SIMULATION_CONFIG.questionCount) {
  const exams = getExamsData();
  const mod = normalizeModuleName(moduleName || state.selectedModule || "Cardio");

  const moduleQuestions = exams
    .filter((e) => normalizeModuleName(e?.module ?? e?.category ?? e?.moduleName) === mod)
    .flatMap((e) => (Array.isArray(e.questions) ? e.questions : []));

  const copy = [...moduleQuestions];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function stopSimulationTimer() {
  if (simTimerInterval !== null) {
    clearInterval(simTimerInterval);
    simTimerInterval = null;
  }
}

function startSimulation(moduleName = state.selectedModule) {
  const mod = normalizeModuleName(moduleName || state.selectedModule);
  const { isUnlocked } = getExamCountdown(mod);
  if (!isUnlocked) {
    renderSimulationView();
    return;
  }

  const questions = buildSimulationPool(mod, SIMULATION_CONFIG.questionCount);
  if (!questions.length) {
    simSession = null;
    renderSimulationView();
    return;
  }

  stopSimulationTimer();
  simSession = {
    module: mod,
    questions,
    answers: {},
    endsAt: Date.now() + SIMULATION_CONFIG.durationMinutes * 60 * 1000,
    submitted: false,
    finalScore: 0
  };

  simTimerInterval = setInterval(() => {
    if (!simSession || simSession.submitted) {
      stopSimulationTimer();
      return;
    }
    const rem = simSession.endsAt - Date.now();
    if (rem <= 0) {
      submitSimulation(true);
      return;
    }
    const timerEl = document.getElementById("simTimer");
    if (timerEl) {
      const mins = Math.floor(rem / 60000);
      const secs = Math.floor((rem % 60000) / 1000);
      timerEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
      timerEl.classList.toggle("urgent", rem <= 5 * 60 * 1000);
    }
  }, 1000);

  renderSimulationView();
}

function toggleSimOption(qIndex, optId) {
  if (!simSession || simSession.submitted) return;
  const q = simSession.questions[qIndex];
  if (!q) return;
  const key = String(q.id ?? qIndex);
  const set = new Set(simSession.answers[key] || []);
  if (set.has(optId)) set.delete(optId);
  else set.add(optId);
  simSession.answers[key] = Array.from(set);
}

function submitSimulation(auto = false) {
  if (!simSession || simSession.submitted) return;
  simSession.submitted = true;
  stopSimulationTimer();

  let rawScore = 0;
  simSession.questions.forEach((q, idx) => {
    const key = String(q.id ?? idx);
    const chosen = simSession.answers[key] || [];
    const pts = scoreQuestion(q, chosen);
    rawScore += pts;

    if (pts < 1) {
      state.mistakes[`sim::${simSession.module}::${key}::${idx}`] = { examId: "simulation", examTitle: `Simulation ${simSession.module}`,
        module: simSession.module,
        question: q,
        chosen,
        score: pts
      };
    }
  });

  simSession.finalScore = rawScore;
  saveState();
  renderDashboard();
  renderSimulationView(auto);
}

function resetSimulationSession() {
  stopSimulationTimer();
  simSession = null;
  renderSimulationView();
}

function renderSimulationView(autoSubmitted = false) {
  const container = document.getElementById("simulationContainer");
  if (!container) return;

  syncSimulationNav();
  const mod = normalizeModuleName(state.selectedModule || "Cardio");
  const { daysLeft, isUnlocked, examDateIso } = getExamCountdown(mod);

  if (!isUnlocked) {
    const formattedDate = new Date(examDateIso).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    const unlockIn = Math.max(daysLeft - SIMULATION_CONFIG.windowDays, 0);

    container.innerHTML = `
      <div class="sim-locked-card">
        <span class="badge">🔒 Verrouillé</span>
        <h2>Simulation d'examen — ${escapeAttr(mod)}</h2>
        <p>
          Ce mode s'ouvre automatiquement <strong>${SIMULATION_CONFIG.windowDays} jours</strong> avant l'examen
          (${escapeAttr(formattedDate)}).
        </p>
        <p class="sim-meta">
          ${daysLeft > 0 ? `J-${daysLeft} • Ouverture estimée dans ${unlockIn} jour(s)` : "Session d'examen terminée"}
        </p>
        <button type="button" class="btn-outline-sm" onclick="openModule('${escapeJsArg(mod)}', 'qcm')">
          Continuer l'entraînement QCM
        </button>
      </div>
    `;
    return;
  }

  const availablePool = buildSimulationPool(mod, SIMULATION_CONFIG.questionCount);
  if (!simSession && !availablePool.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Aucune question disponible</h3>
        <p>Les QCM de <strong>${escapeAttr(mod)}</strong> n'ont pas encore été ajoutés.</p>
      </div>
    `;
    return;
  }

  if (!simSession) {
    container.innerHTML = `
      <div class="sim-lobby">
        <span class="badge">J-${Math.max(daysLeft, 0)}</span>
        <h2>Simulation d'examen — ${escapeAttr(mod)}</h2>
        <p>
          ${availablePool.length} questions max • ${SIMULATION_CONFIG.durationMinutes} min •
          Correction uniquement à la fin • Barème : ${escapeAttr(GRADING_META[state.gradingMode]?.label || "")}
        </p>
        <div class="sim-actions">
          <button type="button" class="btn-primary-sm" onclick="startSimulation('${escapeJsArg(mod)}')">
            Démarrer la simulation
          </button>
        </div>
      </div>
    `;
    return;
  }

  if (simSession.submitted) {
    const total = simSession.questions.length || 1;
    const on20 = (simSession.finalScore / total) * 20;
    container.innerHTML = `
      <div class="score-card sim-result">
        ${autoSubmitted ? `<p class="sim-alert">Temps écoulé — soumission automatique.</p>` : ""}
        <span class="badge">${escapeAttr(simSession.module)}</span>
        <h3>Note estimée : ${on20.toFixed(2)} / 20</h3>
        <p>
          Score brut : ${simSession.finalScore.toFixed(2)} /${total} —
          les questions non maîtrisées ont été ajoutées à <strong>Review</strong>.
        </p>
        <div class="sim-actions">
          <button type="button" class="btn-primary-sm" onclick="startSimulation('${escapeJsArg(simSession.module)}')">
            Nouvelle simulation
          </button>
          <button type="button" class="btn-outline-sm" onclick="navigateTo('review')">
            Voir mes erreurs
          </button>
        </div>
      </div>
    `;
    return;
  }

  const rem = Math.max(simSession.endsAt - Date.now(), 0);
  const mins = Math.floor(rem / 60000);
  const secs = Math.floor((rem % 60000) / 1000);

  container.innerHTML = `
    <div class="sim-topbar">
      <div>
        <strong>Simulation — ${escapeAttr(simSession.module)}</strong>
        <small class="sim-count">${simSession.questions.length} QCM</small>
      </div>
      <div class="sim-topbar-right">
        <span id="simTimer" class="badge sim-timer ${rem <= 5 * 60 * 1000 ? "urgent" : ""}">
          ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}
        </span>
        <button type="button" class="btn-primary-sm" onclick="submitSimulation(false)">
          Terminer et corriger
        </button>
        <button type="button" class="btn-outline-sm" onclick="resetSimulationSession()">
          Annuler
        </button>
      </div>
    </div>
    <div class="sim-questions">
      ${simSession.questions
        .map((q, idx) => {
          const key = String(q.id ?? idx);
          const chosen = simSession.answers[key] || [];
          const options = Array.isArray(q.options) ? q.options : [];
          const optsHtml = options
            .map((o) => {
              const checked = chosen.includes(o.id) ? "checked" : "";
              return `
                <label class="option-row">
                  <input type="checkbox" ${checked} onchange="toggleSimOption(${idx}, '${escapeJsArg(o.id)}')" />
                  <span>${escapeAttr(o.text)}</span>
                </label>
              `;
            })
            .join("");

          const yearBadge = q.year ? `<span class="badge q-year-badge">${escapeAttr(q.year)}</span>` : "";

          return `
            <article class="question-card">
              <div class="question-header"><strong>Q${idx + 1}.</strong> ${yearBadge} ${escapeAttr(q.text || "")}</div>
              <div class="options-list">${optsHtml}</div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

/* --------------------------------------------------------------------------
   Navigation & Module Sections
   -------------------------------------------------------------------------- */
function navigateTo(viewName) {
  const allowed = ["dashboard", "lessons", "review", "simulation"];
  const targetView = allowed.includes(viewName) ? viewName : "dashboard";

  if (targetView === "simulation") {
    syncSimulationNav();
  }

  state.currentView = targetView;
  saveState();

  document.querySelectorAll(".main-content > .view").forEach((sec) => {
    const isMatch = sec.id === `view-${targetView}`;
    sec.classList.toggle("active", isMatch);
    sec.style.display = isMatch ? "block" : "none";
  });

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === targetView);
  });

  if (targetView === "dashboard") {
    renderDashboard();
  } else if (targetView === "lessons") {
    renderModuleChips();
    switchModuleSection(state.section || "lessons");
  } else if (targetView === "review") {
    renderReviewView();
  } else if (targetView === "simulation") {
    renderSimulationView();
  }
}

function openModule(moduleName, section = "lessons") {
  const normalized = normalizeModuleName(moduleName);
  state.selectedModule = MODULES_4TH_YEAR.includes(normalized) ? normalized : "Cardio";
  state.section =
    section === "qcm"
      ? "qcm"
      : section === "mindmaps"
        ? "mindmaps"
        : section === "cat"
          ? "cat"
          : "lessons";
  state.selectedLessonId = null;
  state.selectedExamId = null;
  state.selectedMindMapId = null;
  state.selectedCatId = null;
  state.yearFilter = "all";
  const scoreCard = document.getElementById("finalScoreCard");
  if (scoreCard) scoreCard.style.display = "none";
  saveState();
  syncSimulationNav();
  navigateTo("lessons");
}

function switchModuleSection(section) {
  const nextSection =
    section === "qcm"
      ? "qcm"
      : section === "mindmaps"
        ? "mindmaps"
        : section === "cat"
          ? "cat"
          : "lessons";
  state.section = nextSection;
  window.CURRENT_MODULE_SECTION = nextSection;
  saveState();

  const lessonsBox = document.getElementById("moduleLessonsContainer");
  const qcmBox = document.getElementById("view-qcm");
  const mindMapsBox = document.getElementById("view-mindmaps");
  const catBox = document.getElementById("view-cat");
  const btnLessons = document.getElementById("btnModuleLessons");
  const btnQcm = document.getElementById("btnModuleQcm");
  const btnMindMaps = document.getElementById("btnModuleMindMaps");
  const btnCat = document.getElementById("btnModuleCat");
  const titleEl = document.getElementById("moduleQcmTitle");
  const mapTitleEl = document.getElementById("moduleMindMapTitle");
  const catTitleEl = document.getElementById("moduleCatTitle");
  const modName = state.selectedModule || "Cardio";

  const setBtnActive = (btn, active) => {
    if (!btn) return;
    btn.classList.toggle("btn-primary-sm", active);
    btn.classList.toggle("btn-outline-sm", !active);
  };

  setBtnActive(btnLessons, nextSection === "lessons");
  setBtnActive(btnQcm, nextSection === "qcm");
  setBtnActive(btnMindMaps, nextSection === "mindmaps");
  setBtnActive(btnCat, nextSection === "cat");

  if (nextSection === "qcm") {
    if (lessonsBox) lessonsBox.style.setProperty("display", "none", "important");
    if (mindMapsBox) mindMapsBox.style.setProperty("display", "none", "important");
    if (catBox) catBox.style.setProperty("display", "none", "important");
    if (qcmBox) {
      qcmBox.classList.add("active");
      qcmBox.style.setProperty("display", "block", "important");
    }
    if (titleEl) titleEl.textContent = `Banque QCM — ${modName}`;
    renderQcmView();
  } else if (nextSection === "mindmaps") {
    if (lessonsBox) lessonsBox.style.setProperty("display", "none", "important");
    if (qcmBox) {
      qcmBox.classList.remove("active");
      qcmBox.style.setProperty("display", "none", "important");
    }
    if (catBox) catBox.style.setProperty("display", "none", "important");
    if (mindMapsBox) {
      mindMapsBox.classList.add("active");
      mindMapsBox.style.setProperty("display", "block", "important");
    }
    if (mapTitleEl) mapTitleEl.textContent = `Mind Maps — ${modName}`; renderMindMapsView(); } else if (nextSection === "cat") { if (lessonsBox) lessonsBox.style.setProperty("display", "none", "important"); if (qcmBox) { qcmBox.classList.remove("active"); qcmBox.style.setProperty("display", "none", "important"); } if (mindMapsBox) { mindMapsBox.classList.remove("active"); mindMapsBox.style.setProperty("display", "none", "important"); } if (catBox) { catBox.classList.add("active"); catBox.style.setProperty("display", "block", "important"); } if (catTitleEl) catTitleEl.textContent = `Conduite à tenir (ECOS) — ${modName}`;
    renderCatView();
  } else {
    if (qcmBox) {
      qcmBox.classList.remove("active");
      qcmBox.style.setProperty("display", "none", "important");
    }
    if (mindMapsBox) {
      mindMapsBox.classList.remove("active");
      mindMapsBox.style.setProperty("display", "none", "important");
    }
    if (catBox) {
      catBox.classList.remove("active");
      catBox.style.setProperty("display", "none", "important");
    }
    if (lessonsBox) lessonsBox.style.removeProperty("display");
    renderLessonsView();
  }
}

function renderModuleChips() {
  const bar = document.getElementById("fourthYearModulesBar");
  if (!bar) return;

  bar.innerHTML = MODULES_4TH_YEAR.map((mod) => {
    const active = state.selectedModule === mod ? "active" : "";
    const safeMod = escapeJsArg(mod);
    return `<button type="button" class="module-chip ${active}" onclick="openModule('${safeMod}', state.section \vert{}\vert{} 'lessons')">${escapeAttr(mod)}</button>`;
  }).join("");
}

/* --------------------------------------------------------------------------
   Search, Year Filter & Grading Controls
   -------------------------------------------------------------------------- */
function setSearchQuery(value) {
  state.searchQuery = (value || "").trim().toLowerCase();
  saveState();
  if (state.currentView === "lessons") {
    if (state.section === "qcm") renderQcmView();
    else if (state.section === "mindmaps") renderMindMapsView();
    else if (state.section === "cat") renderCatView();
    else renderLessonsView();
  } else if (state.currentView === "review") {
    renderReviewView();
  }
}

function setYearFilter(yearValue) {
  state.yearFilter = yearValue || "all";
  saveState();
  renderQcmView();
}

function changeGradingMode(mode) {
  if (!GRADING_META[mode]) return;
  state.gradingMode = mode;
  saveState();
  syncGradingControls();
  if (state.currentView === "lessons" && state.section === "qcm") {
    renderQcmView();
  } else if (state.currentView === "simulation") {
    renderSimulationView();
  }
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

/* --------------------------------------------------------------------------
   Dashboard
   -------------------------------------------------------------------------- */
function renderDashboard() {
  const lessons = getLessonsData();
  const exams = getExamsData();
  const totalQuestions = exams.reduce(
    (sum, ex) => sum + (Array.isArray(ex.questions) ? ex.questions.length : 0),
    0
  );
  const reviewCount = Object.keys(state.mistakes || {}).length;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };

  setText("statLessonsCount", lessons.length);
  setText("statExamsCount", totalQuestions);
  setText("statReviewCount", reviewCount);
  setText("dashReviewCount", reviewCount);
  syncGradingControls();
  syncSimulationNav();

  const dashLessons = document.getElementById("dashLessonsList");
  if (dashLessons) {
    dashLessons.innerHTML = MODULES_4TH_YEAR.map((mod) => {
      const count = lessons.filter(
        (l) => normalizeModuleName(l?.module ?? l?.category ?? l?.moduleName ?? l?.moduleId) === mod
      ).length;
      const safeMod = escapeJsArg(mod);
      return `
        <button type="button" class="mini-item" onclick="openModule('${safeMod}', 'lessons')">
          <strong>${escapeAttr(mod)}</strong>
          <span>${count} résumé(s) →</span>
        </button>
      `;
    }).join("");
  }

  const dashExams = document.getElementById("dashExamsList");
  if (dashExams) {
    dashExams.innerHTML = MODULES_4TH_YEAR.map((mod) => {
      const modExams = exams.filter(
        (e) => normalizeModuleName(e?.module ?? e?.category ?? e?.moduleName ?? e?.moduleId) === mod
      );
      const qCount = modExams.reduce(
        (s, e) => s + (Array.isArray(e.questions) ? e.questions.length : 0),
        0
      );
      const safeMod = escapeJsArg(mod);
      return `
        <button type="button" class="mini-item" onclick="openModule('${safeMod}', 'qcm')">
          <strong>${escapeAttr(mod)}</strong>
          <span>${qCount} QCM →</span>
        </button>
      `;
    }).join("");
  }
}

/* --------------------------------------------------------------------------
   Lessons / Résumés View (Strict Module Isolation)
   -------------------------------------------------------------------------- */
function renderLessonsView() {
  const catalogEl = document.getElementById("lessonsCatalog");
  const readerEl = document.getElementById("lessonReader");
  if (!catalogEl || !readerEl) return;

  const mod = normalizeModuleName(state.selectedModule || "Cardio");
  const q = state.searchQuery || "";
  const allLessons = getLessonsData();

  const pool = allLessons.filter(
    (l) => normalizeModuleName(l?.module ?? l?.category ?? l?.moduleName ?? l?.moduleId) === mod
  );

  const filtered = pool.filter((l, i) => {
    if (!q) return true;
    const title = getLessonTitle(l, i);
    const hay = `${title}${l?.summary || ""} ${l?.content \vert{}\vert{} ""} ${l?.body || ""}`.toLowerCase();
    return hay.includes(q);
  });

  if (!filtered.length) {
    catalogEl.innerHTML = `<div class="empty-state">Aucun résumé pour ${escapeAttr(mod)}.</div>`;
    readerEl.innerHTML = `<div class="empty-state">Ce module n'a pas encore de résumés chargés.</div>`;
    return;
  }

  const current =
    filtered.find((l, i) => String(getLessonId(l, i)) === String(state.selectedLessonId)) || filtered[0];
  state.selectedLessonId = getLessonId(current, 0);

  catalogEl.innerHTML = filtered
    .map((l, i) => {
      const id = getLessonId(l, i);
      const title = getLessonTitle(l, i);
      const itemMod = normalizeModuleName(l?.module ?? l?.category ?? l?.moduleName ?? mod);
      const active = String(id) === String(state.selectedLessonId) ? "active" : "";
      const safeId = escapeJsArg(id);
      return `
        <button type="button" class="lesson-item ${active
