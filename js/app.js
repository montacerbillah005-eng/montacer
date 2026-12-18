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

const STORAGE_KEYS = {
  state: "moonq_state_v1",
  theme: "moonq_theme_v1"
};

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
      if (kind === "lessons" && /exam|qcm|quiz|mistake/i.test(key)) continue;
      if (kind === "exams" && /lesson|course|resume|résumé|cours/i.test(key)) continue;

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

function loadSavedState() {
  const fallback = {
    currentView: "dashboard",
    selectedModule: "Cardio",
    section: "lessons",
    selectedLessonId: null,
    selectedExamId: null,
    gradingMode: "improved",
    questionFilter: "all",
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
   Navigation & Module Sections
   -------------------------------------------------------------------------- */
function navigateTo(viewName) {
  const allowed = ["dashboard", "lessons", "review"];
  const targetView = allowed.includes(viewName) ? viewName : "dashboard";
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
  }
}

function openModule(moduleName, section = "lessons") {
  const normalized = normalizeModuleName(moduleName);
  state.selectedModule = MODULES_4TH_YEAR.includes(normalized) ? normalized : "Cardio";
  state.section = section === "qcm" ? "qcm" : "lessons";
  state.selectedLessonId = null;
  state.selectedExamId = null;
  saveState();
  navigateTo("lessons");
}

function switchModuleSection(section) {
  const nextSection = section === "qcm" ? "qcm" : "lessons";
  state.section = nextSection;
  window.CURRENT_MODULE_SECTION = nextSection;
  saveState();

  const lessonsBox = document.getElementById("moduleLessonsContainer");
  const qcmBox = document.getElementById("view-qcm");
  const btnLessons = document.getElementById("btnModuleLessons");
  const btnQcm = document.getElementById("btnModuleQcm");
  const titleEl = document.getElementById("moduleQcmTitle");
  const modName = state.selectedModule || "Cardio";

  if (nextSection === "qcm") {
    if (lessonsBox) lessonsBox.style.setProperty("display", "none", "important");
    if (qcmBox) {
      qcmBox.classList.add("active");
      qcmBox.style.setProperty("display", "block", "important");
    }
    btnQcm?.classList.replace("btn-outline-sm", "btn-primary-sm");
    btnLessons?.classList.replace("btn-primary-sm", "btn-outline-sm");
    if (titleEl) titleEl.textContent = `Banque QCM — ${modName}`;
    renderQcmView();
  } else {
    if (qcmBox) {
      qcmBox.classList.remove("active");
      qcmBox.style.setProperty("display", "none", "important");
    }
    if (lessonsBox) lessonsBox.style.removeProperty("display");
    btnLessons?.classList.replace("btn-outline-sm", "btn-primary-sm");
    btnQcm?.classList.replace("btn-primary-sm", "btn-outline-sm");
    renderLessonsView();
  }
}

function renderModuleChips() {
  const bar = document.getElementById("fourthYearModulesBar");
  if (!bar) return;

  bar.innerHTML = MODULES_4TH_YEAR.map((mod) => {
    const active = state.selectedModule === mod ? "active" : "";
    return `<button type="button" class="module-chip ${active}" onclick="openModule('${mod}', state.section || 'lessons')">${mod}</button>`;
  }).join("");
}

/* --------------------------------------------------------------------------
   Search & Grading Controls
   -------------------------------------------------------------------------- */
function setSearchQuery(value) {
  state.searchQuery = (value || "").trim().toLowerCase();
  saveState();
  if (state.currentView === "lessons") {
    if (state.section === "qcm") renderQcmView();
    else renderLessonsView();
  } else if (state.currentView === "review") {
    renderReviewView();
  }
}

function changeGradingMode(mode) {
  if (!GRADING_META[mode]) return;
  state.gradingMode = mode;
  saveState();
  syncGradingControls();
  if (state.currentView === "lessons" && state.section === "qcm") {
    renderQcmView();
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

  const dashLessons = document.getElementById("dashLessonsList");
  if (dashLessons) {
    dashLessons.innerHTML = MODULES_4TH_YEAR.map((mod) => {
      const count = lessons.filter(
        (l) => normalizeModuleName(l?.module ?? l?.category ?? l?.moduleName ?? l?.moduleId) === mod
      ).length;
      return `
        <button type="button" class="mini-item" onclick="openModule('${mod}', 'lessons')">
          <strong>${mod}</strong>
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
      return `
        <button type="button" class="mini-item" onclick="openModule('${mod}', 'qcm')">
          <strong>${mod}</strong>
          <span>${qCount} QCM →</span>
        </button>
      `;
    }).join("");
  }
}

/* --------------------------------------------------------------------------
   Lessons / Résumés View
   -------------------------------------------------------------------------- */
function renderLessonsView() {
  const catalogEl = document.getElementById("lessonsCatalog");
  const readerEl = document.getElementById("lessonReader");
  if (!catalogEl || !readerEl) return;

  const mod = state.selectedModule || "Cardio";
  const q = state.searchQuery || "";
  const allLessons = getLessonsData();

  const moduleFiltered = allLessons.filter((l) => {
    const rawMod = l?.module ?? l?.category ?? l?.moduleName ?? l?.moduleId;
    if (!rawMod) return true;
    return normalizeModuleName(rawMod) === mod;
  });

  const pool = moduleFiltered.length ? moduleFiltered : allLessons;

  const filtered = pool.filter((l, i) => {
    if (!q) return true;
    const title = getLessonTitle(l, i);
    const hay = `${title} ${l?.summary || ""} ${l?.content || ""} ${l?.body || ""}`.toLowerCase();
    return hay.includes(q);
  });

  if (!filtered.length) {
    catalogEl.innerHTML = `<div class="empty-state">Aucun résumé pour ${mod}.</div>`;
    readerEl.innerHTML = `<div class="empty-state">Sélectionne un autre module ou réinitialise la recherche.</div>`;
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
      const safeId = String(id).replace(/'/g, "\\'");
      return `
        <button type="button" class="lesson-item ${active}" onclick="selectLesson('${safeId}')">
          <strong>${title}</strong>
          <small>${itemMod}</small>
        </button>
      `;
    })
    .join("");

  const currentTitle = getLessonTitle(current, 0);
  const currentMod = normalizeModuleName(current?.module ?? current?.category ?? current?.moduleName ?? mod);
  const currentBody = current?.content || current?.body || current?.summary || "<p>Contenu en préparation.</p>";

  readerEl.innerHTML = `
    <div class="lesson-header">
      <span class="badge">${currentMod}</span>
      <h2>${currentTitle}</h2>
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
   QCM Scoring & View
   -------------------------------------------------------------------------- */
function scoreQuestion(question, chosenIds) {
  const correct = Array.isArray(question.correct) ? question.correct : [];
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
  const mod = state.selectedModule || "Cardio";
  const exams = getExamsData();
  const matching = exams.filter(
    (e) => normalizeModuleName(e?.module ?? e?.category ?? e?.moduleName ?? e?.moduleId) === mod
  );
  return matching.length ? matching : exams;
}

function selectExam(examId) {
  state.selectedExamId = examId;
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
  const listEl = document.getElementById("questionsList");
  if (!listEl) return;

  const exams = getModuleExams();
  if (!exams.length) {
    listEl.innerHTML = `<div class="empty-state">Aucune série QCM disponible pour ce module.</div>`;
    return;
  }

  const exam = exams.find((e) => e.id === state.selectedExamId) || exams[0];
  state.selectedExamId = exam.id;

  if (selectEl) {
    selectEl.innerHTML = exams
      .map((e) => `<option value="${e.id}" ${e.id === exam.id ? "selected" : ""}>${e.title || e.id}</option>`)
      .join("");
  }

  const qs = Array.isArray(exam.questions) ? exam.questions : [];
  let answeredCount = 0;
  let liveScore = 0;

  qs.forEach((q) => {
    const chosen = state.answers[`${exam.id}::${q.id}`] || [];
    if (chosen.length) answeredCount += 1;
    liveScore += scoreQuestion(q, chosen);
  });

  const progressPill = document.getElementById("qcmProgressPill");
  const scorePill = document.getElementById("qcmLiveScorePill");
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
    const matchText = !query || (q.text || "").toLowerCase().includes(query);
    if (!matchText) return false;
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
              <input type="checkbox" ${checked} onchange="toggleOption('${exam.id}', '${q.id}', '${opt.id}')" />
              <span>${opt.text}</span>
            </label>
          `;
        })
        .join("");

      return `
        <article class="question-card">
          <div class="question-header"><strong>Q${idx + 1}.</strong> ${q.text || ""}</div>
          <div class="options-list">${optsHtml}</div>
          ${q.explanation ? `<div class="question-exp">${q.explanation}</div>` : ""}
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
          return `<div class="review-opt ${picked}">${opt.text}</div>`;
        })
        .join("");

      return `
        <article class="question-card">
          <div class="question-header">
            <span class="badge">${normalizeModuleName(item.module || "Module")}</span>
            <strong>R${idx + 1}.</strong> ${q.text || ""}
          </div>
          <div class="options-list">${optsHtml}</div>
          ${q.explanation ? `<div class="question-exp">${q.explanation}</div>` : ""}
          <button type="button" class="btn-ghost" onclick="removeMistake('${key}')">Retirer</button>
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
window.navigateTo = navigateTo;
window.openModule = openModule;
window.switchModuleSection = switchModuleSection;
window.renderModuleChips = renderModuleChips;
window.renderDashboard = renderDashboard;
window.renderLessonsView = renderLessonsView;
window.renderQcmView = renderQcmView;
window.renderReviewView = renderReviewView;
window.changeGradingMode = changeGradingMode;
window.setSearchQuery = setSearchQuery;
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
  renderDashboard();
  if (state.currentView === "lessons") {
    if (state.section === "qcm") renderQcmView();
    else renderLessonsView();
  }
});
