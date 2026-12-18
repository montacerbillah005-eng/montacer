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
  const s = String(mod || "").toLowerCase().trim();
  if (!s) return "Cardio";
  if (s.includes("cardio")) return "Cardio";
  if (s.includes("pneumo") || s.includes("respir")) return "Pneumo";
  if (s.includes("infect")) return "Infectieux";
  if (s.includes("neuro")) return "Neuro";
  if (s.includes("hémato") || s.includes("hemato") || s.includes("onco")) return "Hémato";
  if (s.includes("gastro") || s.includes("hépato") || s.includes("hepato")) return "Gastro";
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
  if (!lesson || typeof lesson !== "object") return `Cours ${index + 1}`;
  return (
    lesson.title ||
    lesson.name ||
    lesson.nom ||
    lesson.titre ||
    lesson.label ||
    lesson.heading ||
    `Cours ${index + 1}`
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

  const unique = [];
  const ids = new Set();
  const candidateKeys = Object.keys(window).filter((k) =>
    /lesson|course|resume|data|exam|qcm|mod|moonq|store|app|db|content/i.test(k)
  );
  for (const key of candidateKeys) {
    for (const item of extractRecordsByKind(window[key], "lessons")) {
      const sig =
        item.id ??
        item.slug ??
        item.title ??
        item.titre ??
        item.name ??
        JSON.stringify(item).slice(0, 80);
      if (!ids.has(sig)) {
        ids.add(sig);
        unique.push(item);
      }
    }
  }
  return unique;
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

  const unique = [];
  const ids = new Set();
  const candidateKeys = Object.keys(window).filter((k) =>
    /exam|qcm|quiz|data|moonq|store|app|db/i.test(k)
  );
  for (const key of candidateKeys) {
    for (const item of extractRecordsByKind(window[key], "exams")) {
      const sig = item.id ?? item.title ?? JSON.stringify(item).slice(0, 80);
      if (!ids.has(sig)) {
        ids.add(sig);
        unique.push(item);
      }
    }
  }
  return unique;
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
        ? `Ouverture dans ${Math.max(daysLeft - SIMULATION_CONFIG.windowDays, 1)} j`
        : "Examen passé";
  }

  if (badge) {
    badge.textContent = isUnlocked ? `J-${Math.max(daysLeft, 0)}` : "🔒";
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
      state.mistakes[`sim::${simSession.module}::${key}::${idx}`] = {
        examId: "simulation",
        examTitle: `Simulation ${simSession.module}`,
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
          Score brut : ${simSession.finalScore.toFixed(2)} / ${total} —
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
    if (mapTitleEl) mapTitleEl.textContent = `Mind Maps — ${modName}`;
    renderMindMapsView();
  } else if (nextSection === "cat") {
    if (lessonsBox) lessonsBox.style.setProperty("display", "none", "important");
    if (qcmBox) {
      qcmBox.classList.remove("active");
      qcmBox.style.setProperty("display", "none", "important");
    }
    if (mindMapsBox) {
      mindMapsBox.classList.remove("active");
      mindMapsBox.style.setProperty("display", "none", "important");
    }
    if (catBox) {
      catBox.classList.add("active");
      catBox.style.setProperty("display", "block", "important");
    }
    if (catTitleEl) catTitleEl.textContent = `Conduite à tenir (ECOS) — ${modName}`;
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
    return `<button type="button" class="module-chip ${active}" onclick="openModule('${safeMod}', state.section || 'lessons')">${escapeAttr(mod)}</button>`;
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
    const hay = `${title} ${l?.summary || ""} ${l?.content || ""} ${l?.body || ""}`.toLowerCase();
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
        <button type="button" class="lesson-item ${active}" onclick="selectLesson('${safeId}')">
          <strong>${escapeAttr(title)}</strong>
          <small>${escapeAttr(itemMod)}</small>
        </button>
      `;
    })
    .join("");

  const currentTitle = getLessonTitle(current, 0);
  const currentMod = normalizeModuleName(current?.module ?? current?.category ?? current?.moduleName ?? mod);
  const currentBody = current?.content || current?.body || current?.summary || "<p>Contenu en préparation.</p>";

  readerEl.innerHTML = `
    <div class="lesson-header">
      <span class="badge">${escapeAttr(currentMod)}</span>
      <h2>${escapeAttr(currentTitle)}</h2>
    </div>
    <div class="lesson-body">${currentBody}</div>
  `;
}

function selectLesson(lessonId) {
  state.selectedLessonId = lessonId;
  saveState();
  renderLessonsView();
}

/* --------------------------------------------------------------------------
   Mind Maps View (Strict Module Isolation)
   -------------------------------------------------------------------------- */
function getModuleMindMaps() {
  const mod = normalizeModuleName(state.selectedModule || "Cardio");
  const maps = getMindMapsData().filter(
    (m) => normalizeModuleName(m?.module ?? m?.category ?? m?.moduleName) === mod
  );
  const q = state.searchQuery || "";
  if (!q) return maps;
  return maps.filter((m) => {
    const branchesText = (m.branches || [])
      .map((b) => `${b.title || ""} ${(b.items || []).join(" ")}`)
      .join(" ");
    return `${m.title || ""} ${m.center || ""} ${branchesText}`.toLowerCase().includes(q);
  });
}

function selectMindMap(mapId) {
  state.selectedMindMapId = mapId;
  saveState();
  renderMindMapsView();
}

function zoomMindMap(delta) {
  const next = Math.min(1.6, Math.max(0.65, (state.mindMapZoom || 1) + delta));
  state.mindMapZoom = Number(next.toFixed(2));
  saveState();
  renderMindMapsView();
}

function resetMindMapZoom() {
  state.mindMapZoom = 1;
  saveState();
  renderMindMapsView();
}

function buildMindMapSvg(map) {
  const centerLabel = map.center || map.title || "Mind Map";
  const branches = Array.isArray(map.branches) ? map.branches : [];
  const width = 920;
  const rowGap = 115;
  const height = Math.max(360, branches.length * rowGap + 90);
  const centerX = 165;
  const centerY = height / 2;

  const lines = [];
  const nodes = [];

  branches.forEach((branch, idx) => {
    const by = 65 + idx * rowGap;
    const bx = 430;
    lines.push(
      `<path d="M ${centerX + 95} ${centerY} C ${centerX + 185} ${centerY}, ${bx - 110} ${by}, ${bx - 15} ${by}" class="mm-connector" />`
    );
    nodes.push(`
      <g transform="translate(${bx - 15}, ${by - 24})">
        <rect width="190" height="48" rx="12" class="mm-branch-box" />
        <text x="95" y="29" text-anchor="middle" class="mm-branch-text">${escapeAttr(branch.title || "")}</text>
      </g>
    `);

    const items = Array.isArray(branch.items) ? branch.items : [];
    items.forEach((item, j) => {
      const iy = by - ((items.length - 1) * 24) / 2 + j * 24;
      const ix = 675;
      lines.push(
        `<path d="M ${bx + 175} ${by} L ${ix - 10} ${iy}" class="mm-connector-sub" />`
      );
      nodes.push(`
        <g transform="translate(${ix - 10}, ${iy - 10})">
          <rect width="235" height="22" rx="8" class="mm-leaf-box" />
          <text x="12" y="15" class="mm-leaf-text">${escapeAttr(item)}</text>
        </g>
      `);
    });
  });

  return `
    <svg viewBox="0 0 ${width} ${height}" class="mm-svg" role="img" aria-label="${escapeAttr(centerLabel)}">
      ${lines.join("")}
      <g transform="translate(${centerX - 95}, ${centerY - 34})">
        <rect width="190" height="68" rx="16" class="mm-center-box" />
        <text x="95" y="39" text-anchor="middle" class="mm-center-text">${escapeAttr(centerLabel)}</text>
      </g>
      ${nodes.join("")}
    </svg>
  `;
}

function renderMindMapsView() {
  const selectEl = document.getElementById("mindMapSelect");
  const canvasEl = document.getElementById("mindMapCanvas");
  const zoomLabel = document.getElementById("mindMapZoomLabel");
  if (!canvasEl) return;

  const modName = normalizeModuleName(state.selectedModule || "Cardio");
  const maps = getModuleMindMaps();
  const zoom = state.mindMapZoom || 1;
  if (zoomLabel) zoomLabel.textContent = `${Math.round(zoom * 100)}%`;

  if (!maps.length) {
    if (selectEl) selectEl.innerHTML = `<option value="">Aucune Mind Map</option>`;
    canvasEl.innerHTML = `
      <div class="empty-state">
        <h3>Aucune Mind Map pour ${escapeAttr(modName)}</h3>
        <p>Ce module n'a pas encore de carte mentale chargée.</p>
      </div>
    `;
    return;
  }

  const current =
    maps.find((m) => String(m.id) === String(state.selectedMindMapId)) || maps[0];
  state.selectedMindMapId = current.id;

  if (selectEl) {
    selectEl.innerHTML = maps
      .map(
        (m) =>
          `<option value="${escapeAttr(m.id)}" ${m.id === current.id ? "selected" : ""}>${escapeAttr(m.title || m.id)}</option>`
      )
      .join("");
  }

  canvasEl.innerHTML = `
    <div class="mindmap-stage" style="transform: scale(${zoom}); transform-origin: top left;">
      ${buildMindMapSvg(current)}
    </div>
  `;
}

/* --------------------------------------------------------------------------
   CAT (ECOS) View (Strict Module Isolation)
   -------------------------------------------------------------------------- */
function getModuleCatItems() {
  const mod = normalizeModuleName(state.selectedModule || "Cardio");
  const items = getCatData().filter(
    (c) => normalizeModuleName(c?.module ?? c?.category ?? c?.moduleName) === mod
  );
  const q = state.searchQuery || "";
  if (!q) return items;
  return items.filter((c) => {
    const stepsText = (c.steps || [])
      .map((s) => `${s.label || ""} ${(s.points || []).join(" ")}`)
      .join(" ");
    return `${c.title || ""} ${c.redFlags || ""} ${stepsText}`.toLowerCase().includes(q);
  });
}

function selectCatItem(catId) {
  state.selectedCatId = catId;
  saveState();
  renderCatView();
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

function renderCatView() {
  const selectEl = document.getElementById("catSelect");
  const contentEl = document.getElementById("catContent");
  if (!contentEl) return;

  const modName = normalizeModuleName(state.selectedModule || "Cardio");
  const items = getModuleCatItems();

  if (!items.length) {
    if (selectEl) selectEl.innerHTML = `<option value="">Aucune fiche CAT</option>`;
    contentEl.innerHTML = `
      <div class="empty-state">
        <h3>Aucune fiche CAT (ECOS) pour ${escapeAttr(modName)}</h3>
        <p>Ajoutez des fiches dans <code>window.MOON_Q_DATA.cat</code> pour ce module.</p>
      </div>
    `;
    return;
  }

  const current =
    items.find((c) => String(c.id) === String(state.selectedCatId)) || items[0];
  state.selectedCatId = current.id;

  if (selectEl) {
    selectEl.innerHTML = items
      .map(
        (c) =>
          `<option value="${escapeAttr(c.id)}" ${c.id === current.id ? "selected" : ""}>${escapeAttr(c.title || c.id)}</option>`
      )
      .join("");
  }

  const checklistMode = Boolean(state.catChecklistMode);
  const checks = state.catChecks || {};
  const steps = Array.isArray(current.steps) ? current.steps : [];

  const stepsHtml = steps
    .map((step, sIdx) => {
      const pts = Array.isArray(step.points) ? step.points : [];
      const listHtml = pts
        .map((pt, pIdx) => {
          const checkKey = `${current.id}::${sIdx}-${pIdx}`;
          const checked = checks[checkKey] ? "checked" : "";
          if (checklistMode) {
            return `
              <li class="cat-check-item">
                <label>
                  <input type="checkbox" ${checked} onchange="toggleCatCheck('${escapeJsArg(current.id)}', '${sIdx}-${pIdx}')" />
                  <span>${escapeAttr(pt)}</span>
                </label>
              </li>
            `;
          }
          return `<li>${escapeAttr(pt)}</li>`;
        })
        .join("");

      return `
        <article class="cat-card">
          <h3>${escapeAttr(step.label || `Étape ${sIdx + 1}`)}</h3>
          <ul>${listHtml}</ul>
        </article>
      `;
    })
    .join("");

  const redFlagsHtml = current.redFlags
    ? `<div class="cat-redflags"><strong>Drapeaux rouges / Urgence :</strong> ${escapeAttr(current.redFlags)}</div>`
    : "";

  contentEl.innerHTML = `
    <div class="cat-header">
      <span class="badge">${escapeAttr(modName)}</span>
      <h3>${escapeAttr(current.title || "")}</h3>
      ${current.context ? `<p class="cat-context">${escapeAttr(current.context)}</p>` : ""}
    </div>
    ${redFlagsHtml}
    <div class="cat-grid">${stepsHtml}</div>
  `;
}

/* --------------------------------------------------------------------------
   QCM Scoring & View (Grouped by Lesson, Year per Question)
   -------------------------------------------------------------------------- */
function scoreQuestion(question, chosenIds) {
  const correct = Array.isArray(question?.correct) ? question.correct : [];
  const chosen = Array.isArray(chosenIds) ? chosenIds : [];
  if (!correct.length) return 0;

  const correctSet = new Set(correct);
  const chosenSet = new Set(chosen);
  let hits = 0;
  let wrong = 0;

  chosenSet.forEach((id) => {
    if (correctSet.has(id)) hits += 1;
    else wrong += 1;
  });

  if (state.gradingMode === "strict") {
    return hits === correctSet.size && wrong === 0 ? 1 : 0;
  }
  if (state.gradingMode === "simple") {
    return Math.max(0, (hits - wrong) / correctSet.size);
  }
  const raw = (hits - wrong * 0.5) / correctSet.size;
  return Math.max(0, Math.min(1, raw));
}

function getModuleExams() {
  const mod = normalizeModuleName(state.selectedModule || "Cardio");
  const exams = getExamsData().filter(
    (e) => normalizeModuleName(e?.module ?? e?.category ?? e?.moduleName ?? e?.moduleId) === mod
  );

  const grouped = new Map();

  for (const exam of exams) {
    const baseTitle = cleanLessonExamTitle(exam?.title, exam?.id || "Sans titre");
    const key = `${mod}::${baseTitle.toLowerCase()}`;
    const fallbackYear = exam?.year;
    const qs = (Array.isArray(exam?.questions) ? exam.questions : []).map((q) => ({
      ...q,
      year: q?.year ?? fallbackYear
    }));

    if (!grouped.has(key)) {
      grouped.set(key, {
        id: `grouped-${key}`,
        title: baseTitle,
        module: mod,
        questions: qs
      });
    } else {
      grouped.get(key).questions.push(...qs);
    }
  }

  return Array.from(grouped.values());
}

function selectExam(examId) {
  state.selectedExamId = examId;
  state.yearFilter = "all";
  const card = document.getElementById("finalScoreCard");
  if (card) card.style.display = "none";
  saveState();
  renderQcmView();
}

function setQuestionFilter(filterValue) {
  state.questionFilter = filterValue || "all";
  saveState();
  renderQcmView();
}

function toggleOption(examId, questionId, optionId) {
  const key = `${examId}::${questionId}`;
  const current = new Set(state.answers[key] || []);
  if (current.has(optionId)) current.delete(optionId);
  else current.add(optionId);
  state.answers[key] = Array.from(current);
  saveState();
  renderQcmView();
}

function resetCurrentExam() {
  const exams = getModuleExams();
  const exam = exams.find((e) => e.id === state.selectedExamId) || exams[0];
  if (!exam || !Array.isArray(exam.questions)) return;

  exam.questions.forEach((q) => {
    delete state.answers[`${exam.id}::${q.id}`];
  });
  const card = document.getElementById("finalScoreCard");
  if (card) card.style.display = "none";
  saveState();
  renderQcmView();
}

function gradeCurrentExam() {
  const exams = getModuleExams();
  const exam = exams.find((e) => e.id === state.selectedExamId) || exams[0];
  if (!exam || !Array.isArray(exam.questions)) return;

  let total = 0;
  exam.questions.forEach((q) => {
    const key = `${exam.id}::${q.id}`;
    const chosen = state.answers[key] || [];
    const pts = scoreQuestion(q, chosen);
    total += pts;

    if (pts < 1) {
      state.mistakes[key] = {
        examId: exam.id,
        examTitle: exam.title || exam.id,
        module: normalizeModuleName(exam.module || state.selectedModule),
        question: q,
        chosen,
        score: pts
      };
    } else {
      delete state.mistakes[key];
    }
  });

  saveState();
  renderQcmView();

  const on20 = exam.questions.length ? (total / exam.questions.length) * 20 : 0;
  const card = document.getElementById("finalScoreCard");
  const valEl = document.getElementById("finalScoreValue");
  const descEl = document.getElementById("finalScoreDesc");
  if (card) card.style.display = "flex";
  if (valEl) valEl.textContent = `${on20.toFixed(2)} / 20`;
  if (descEl) {
    descEl.textContent = `Score brut : ${total.toFixed(2)} / ${exam.questions.length} (${GRADING_META[state.gradingMode]?.label || ""})`;
  }
  renderDashboard();
}

function renderQcmView() {
  const selectEl = document.getElementById("examSelect");
  const yearSelectEl = document.getElementById("yearFilterSelect");
  const listEl = document.getElementById("questionsList");
  const progressPill = document.getElementById("qcmProgressPill");
  const scorePill = document.getElementById("qcmLiveScorePill");
  if (!listEl) return;

  const modName = normalizeModuleName(state.selectedModule || "Cardio");
  const exams = getModuleExams();

  if (!exams.length) {
    if (selectEl) selectEl.innerHTML = `<option value="">Aucune série</option>`;
    if (yearSelectEl) yearSelectEl.innerHTML = `<option value="all">Toutes années</option>`;
    if (progressPill) progressPill.textContent = "Répondu : 0 / 0";
    if (scorePill) scorePill.textContent = "Score : 0.00 / 0 (0.00 / 20)";
    listEl.innerHTML = `
      <div class="empty-state">
        <h3>Aucune série QCM pour ${escapeAttr(modName)}</h3>
        <p>Ce module n'a pas encore de questions chargées.</p>
      </div>
    `;
    return;
  }

  const exam = exams.find((e) => e.id === state.selectedExamId) || exams[0];
  state.selectedExamId = exam.id;

  if (selectEl) {
    selectEl.innerHTML = exams
      .map((e) => {
        const label = cleanLessonExamTitle(e.title, e.id);
        return `<option value="${escapeAttr(e.id)}" ${e.id === exam.id ? "selected" : ""}>${escapeAttr(label)}</option>`;
      })
      .join("");
  }

  const qs = Array.isArray(exam.questions) ? exam.questions : [];
  const availableYears = Array.from(
    new Set(qs.map((q) => q?.year ?? exam?.year).filter((y) => y !== undefined && y !== null && y !== ""))
  ).sort((a, b) => Number(b) - Number(a));

  if (
    state.yearFilter !== "all" &&
    !availableYears.some((y) => String(y) === String(state.yearFilter))
  ) {
    state.yearFilter = "all";
  }

  if (yearSelectEl) {
    yearSelectEl.innerHTML = [
      `<option value="all" ${state.yearFilter === "all" ? "selected" : ""}>Toutes années</option>`,
      ...availableYears.map(
        (y) =>
          `<option value="${escapeAttr(y)}" ${String(state.yearFilter) === String(y) ? "selected" : ""}>${escapeAttr(y)}</option>`
      )
    ].join("");
  }

  let answeredCount = 0;
  let liveScore = 0;

  qs.forEach((q) => {
    const chosen = state.answers[`${exam.id}::${q.id}`] || [];
    if (chosen.length) answeredCount += 1;
    liveScore += scoreQuestion(q, chosen);
  });

  if (progressPill) progressPill.textContent = `Répondu : ${answeredCount} / ${qs.length}`;
  const on20 = qs.length ? (liveScore / qs.length) * 20 : 0;
  if (scorePill) {
    scorePill.textContent = `Score : ${liveScore.toFixed(2)} / ${qs.length} (${on20.toFixed(2)} / 20)`;
  }

  if (!qs.length) {
    listEl.innerHTML = `<div class="empty-state">Série en cours de préparation.</div>`;
    return;
  }

  const query = state.searchQuery || "";
  const filteredQs = qs.filter((q) => {
    const chosen = state.answers[`${exam.id}::${q.id}`] || [];
    const qYear = q?.year ?? exam?.year ?? "";
    const matchText = !query || (q.text || "").toLowerCase().includes(query);
    const matchYear =
      state.yearFilter === "all" || String(qYear) === String(state.yearFilter);
    if (!matchText || !matchYear) return false;
    if (state.questionFilter === "unanswered") return chosen.length === 0;
    if (state.questionFilter === "wrong") return scoreQuestion(q, chosen) < 1;
    return true;
  });

  if (!filteredQs.length) {
    listEl.innerHTML = `<div class="empty-state">Aucune question ne correspond au filtre.</div>`;
    return;
  }

  listEl.innerHTML = filteredQs
    .map((q, idx) => {
      const chosen = state.answers[`${exam.id}::${q.id}`] || [];
      const options = Array.isArray(q.options) ? q.options : [];
      const optsHtml = options
        .map((opt) => {
          const checked = chosen.includes(opt.id) ? "checked" : "";
          return `
            <label class="option-row">
              <input type="checkbox" ${checked} onchange="toggleOption('${escapeJsArg(exam.id)}', '${escapeJsArg(q.id)}', '${escapeJsArg(opt.id)}')" />
              <span>${escapeAttr(opt.text)}</span>
            </label>
          `;
        })
        .join("");

      const qYear = q?.year ?? exam?.year;
      const yearBadge = qYear ? `<span class="badge q-year-badge">${escapeAttr(qYear)}</span>` : "";

      return `
        <article class="question-card">
          <div class="question-header"><strong>Q${idx + 1}.</strong> ${yearBadge} ${escapeAttr(q.text || "")}</div>
          <div class="options-list">${optsHtml}</div>
          ${q.explanation ? `<div class="question-exp">${escapeAttr(q.explanation)}</div>` : ""}
        </article>
      `;
    })
    .join("");
}

/* --------------------------------------------------------------------------
   Review Mistakes View
   -------------------------------------------------------------------------- */
function renderReviewView() {
  const reviewEl = document.getElementById("reviewList");
  if (!reviewEl) return;

  const entries = Object.entries(state.mistakes || {});
  if (!entries.length) {
    reviewEl.innerHTML = `<div class="empty-state">Aucune question enregistrée pour le moment.</div>`;
    return;
  }

  reviewEl.innerHTML = entries
    .map(([key, item], idx) => {
      const q = item.question || {};
      const chosen = Array.isArray(item.chosen) ? item.chosen : [];
      const options = Array.isArray(q.options) ? q.options : [];
      const optsHtml = options
        .map((opt) => {
          const picked = chosen.includes(opt.id) ? "picked" : "";
          return `<div class="review-opt ${picked}">${escapeAttr(opt.text)}</div>`;
        })
        .join("");

      const yearBadge = q.year ? `<span class="badge q-year-badge">${escapeAttr(q.year)}</span>` : "";

      return `
        <article class="question-card">
          <div class="question-header">
            <span class="badge">${escapeAttr(normalizeModuleName(item.module || "Module"))}</span>
            ${yearBadge}
            <strong>R${idx + 1}.</strong> ${escapeAttr(q.text || "")}
          </div>
          <div class="options-list">${optsHtml}</div>
          ${q.explanation ? `<div class="question-exp">${escapeAttr(q.explanation)}</div>` : ""}
          <button type="button" class="btn-ghost" onclick="removeMistake('${escapeJsArg(key)}')">Retirer</button>
        </article>
      `;
    })
    .join("");
}

function removeMistake(key) {
  delete state.mistakes[key];
  saveState();
  renderReviewView();
  renderDashboard();
}

function clearSavedMistakes() {
  state.mistakes = {};
  saveState();
  renderReviewView();
  renderDashboard();
}

/* --------------------------------------------------------------------------
   Global Exports & Boot
   -------------------------------------------------------------------------- */
window.getLessonsData = getLessonsData;
window.getExamsData = getExamsData;
window.getMindMapsData = getMindMapsData;
window.getCatData = getCatData;
window.navigateTo = navigateTo;
window.openModule = openModule;
window.switchModuleSection = switchModuleSection;
window.renderModuleChips = renderModuleChips;
window.renderDashboard = renderDashboard;
window.renderLessonsView = renderLessonsView;
window.renderQcmView = renderQcmView;
window.renderMindMapsView = renderMindMapsView;
window.selectMindMap = selectMindMap;
window.zoomMindMap = zoomMindMap;
window.resetMindMapZoom = resetMindMapZoom;
window.renderCatView = renderCatView;
window.selectCatItem = selectCatItem;
window.toggleCatChecklistMode = toggleCatChecklistMode;
window.toggleCatCheck = toggleCatCheck;
window.renderReviewView = renderReviewView;
window.renderSimulationView = renderSimulationView;
window.startSimulation = startSimulation;
window.toggleSimOption = toggleSimOption;
window.submitSimulation = submitSimulation;
window.resetSimulationSession = resetSimulationSession;
window.syncSimulationNav = syncSimulationNav;
window.changeGradingMode = changeGradingMode;
window.setSearchQuery = setSearchQuery;
window.setYearFilter = setYearFilter;
window.selectExam = selectExam;
window.setQuestionFilter = setQuestionFilter;
window.toggleOption = toggleOption;
window.resetCurrentExam = resetCurrentExam;
window.gradeCurrentExam = gradeCurrentExam;
window.selectLesson = selectLesson;
window.removeMistake = removeMistake;
window.clearSavedMistakes = clearSavedMistakes;
window.toggleTheme = toggleTheme;
window.openQuickHelp = openQuickHelp;
window.closeQuickHelp = closeQuickHelp;

function bootApp() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "light";
    applyTheme(savedTheme);
  } catch {
    applyTheme("light");
  }

  syncSimulationNav();
  renderModuleChips();
  renderDashboard();
  navigateTo(state.currentView || "dashboard");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootApp);
} else {
  bootApp();
}

window.addEventListener("load", () => {
  syncSimulationNav();
  renderDashboard();
  if (state.currentView === "lessons") {
    if (state.section === "qcm") renderQcmView();
    else if (state.section === "mindmaps") renderMindMapsView();
    else if (state.section === "cat") renderCatView();
    else renderLessonsView();
  } else if (state.currentView === "simulation") {
    renderSimulationView();
  }
});
