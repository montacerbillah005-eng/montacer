const STORAGE_KEY = "moon_q_state_v2";

const GRADING_META = {
  improved: {
    label: "Partiel amélioré",
    hint: "Pénalité équilibrée sans 0 brutal"
  },
  simple: {
    label: "Partiel simple",
    hint: "Points positifs moins erreurs, plancher à 0"
  },
  strict: {
    label: "Tout ou rien",
    hint: "1 pt uniquement si toutes les cases sont exactes"
  }
};

const state = {
  selectedModule: "Cardio",
  selectedLessonId: null,
  selectedExamId: null,
  searchQuery: "",
  gradingMode: "improved",
  questionFilter: "all",
  answers: {},
  gradedExams: {},
  mistakes: {},
  timerSeconds: 0,
  timerInterval: null
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    Object.assign(state, {
      selectedModule: saved.selectedModule || "Cardio",
      gradingMode: GRADING_META[saved.gradingMode] ? saved.gradingMode : "improved",
      answers: saved.answers || {},
      gradedExams: saved.gradedExams || {},
      mistakes: saved.mistakes || {}
    });
  } catch (_) {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      selectedModule: state.selectedModule,
      gradingMode: state.gradingMode,
      answers: state.answers,
      gradedExams: state.gradedExams,
      mistakes: state.mistakes
    }));
  } catch (_) {}
}

function getData() {
  const data = window.MOON_Q_DATA || {};
  return {
    lessons: Array.isArray(data.lessons) ? data.lessons : [],
    exams: Array.isArray(data.exams) ? data.exams : []
  };
}

function navigateTo(viewName) {
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === viewName);
  });

  ["dashboard", "lessons", "review"].forEach((id) => {
    const el = document.getElementById(`view-${id}`);
    if (el) el.classList.toggle("active", id === viewName);
  });

  if (viewName === "dashboard") renderDashboard();
  if (viewName === "lessons") {
    renderModuleChips();
    renderLessonsView();
  }
  if (viewName === "review") renderReviewView();
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("moon_q_theme", next);
}

function openQuickHelp() {
  document.getElementById("helpModal")?.classList.add("open");
}

function closeQuickHelp(event) {
  if (!event || event.target.id === "helpModal") {
    document.getElementById("helpModal")?.classList.remove("open");
  }
}

function renderModuleChips() {
  const { lessons, exams } = getData();
  const modules = ["Cardio", "Pneumo", "Infectieux", "Neuro", "Hémato", "Gastro"];
  const bar = document.getElementById("fourthYearModulesBar");
  if (!bar) return;

  bar.innerHTML = modules.map((mod) => {
    const qCount = exams
      .filter((e) => e.module === mod)
      .reduce((acc, e) => acc + (e.questions?.length || 0), 0);
    const lCount = lessons.filter((l) => l.module === mod).length;
    const active = state.selectedModule === mod ? "active" : "";
    return `
      <button type="button" class="module-chip ${active}" data-module="${mod}" onclick="openModule('${mod}')">
        ${mod} <small style="opacity:.8">(${lCount}c · ${qCount}Q)</small>
      </button>
    `;
  }).join("");
}

function syncGradingUI() {
  const mode = GRADING_META[state.gradingMode] ? state.gradingMode : "improved";
  state.gradingMode = mode;

  const qcmSelect = document.getElementById("gradingModeSelect");
  const dashSelect = document.getElementById("dashboardGradingSelect");
  const dashHint = document.getElementById("dashGradingHint");

  if (qcmSelect) qcmSelect.value = mode;
  if (dashSelect) dashSelect.value = mode;
  if (dashHint) dashHint.textContent = GRADING_META[mode].hint;
}

function renderDashboard() {
  const { lessons, exams } = getData();
  const totalQuestions = exams.reduce((sum, e) => sum + (e.questions?.length || 0), 0);
  const mistakesCount = Object.keys(state.mistakes).length;

  document.getElementById("statLessonsCount").textContent = lessons.length;
  document.getElementById("statExamsCount").textContent = totalQuestions;
  document.getElementById("statReviewCount").textContent = mistakesCount;
  document.getElementById("dashReviewCount").textContent = mistakesCount;

  syncGradingUI();

  const modules = ["Cardio", "Pneumo", "Infectieux", "Neuro", "Hémato", "Gastro"];
  const dashLessons = document.getElementById("dashLessonsList");
  const dashExams = document.getElementById("dashExamsList");

  if (dashLessons) {
    dashLessons.innerHTML = modules.map((mod) => {
      const count = lessons.filter((l) => l.module === mod).length;
      return `<div class="mini-item" onclick="openModule('${mod}', 'lessons')"><strong>${mod}</strong><span class="mini-badge">${count} cours</span></div>`;
    }).join("");
  }

  if (dashExams) {
    dashExams.innerHTML = modules.map((mod) => {
      const qCount = exams.filter((e) => e.module === mod).reduce((s, e) => s + (e.questions?.length || 0), 0);
      return `<div class="mini-item" onclick="openModule('${mod}', 'qcm')"><strong>${mod}</strong><span class="mini-badge">${qCount} QCM</span></div>`;
    }).join("");
  }
}

function renderLessonsView() {
  const { lessons } = getData();
  const query = state.searchQuery.trim().toLowerCase();
  const filtered = lessons.filter((l) => {
    const matchMod = l.module === state.selectedModule;
    const matchSearch = !query || l.title.toLowerCase().includes(query);
    return matchMod && matchSearch;
  });

  const catalog = document.getElementById("lessonsCatalog");
  if (!catalog) return;

  if (!filtered.length) {
    catalog.innerHTML = `<div class="empty-state">Aucun cours correspondant.</div>`;
    document.getElementById("lessonReader").innerHTML = "";
    return;
  }

  if (!filtered.some((l) => l.id === state.selectedLessonId)) {
    state.selectedLessonId = filtered[0].id;
  }

  catalog.innerHTML = filtered.map((l) => `
    <button type="button" class="lesson-item-btn ${l.id === state.selectedLessonId ? "active" : ""}"
      onclick="selectLesson('${l.id}')">
      ${l.title}
    </button>
  `).join("");

  const activeLesson = filtered.find((l) => l.id === state.selectedLessonId) || filtered[0];
  const reader = document.getElementById("lessonReader");
  reader.setAttribute("dir", "ltr");
  reader.innerHTML = `
    <div class="question-meta">
      <span>${activeLesson.module}</span>
      <span>${activeLesson.readTime || "Fiche"}</span>
    </div>
    <h2 style="margin:0 0 10px;">${activeLesson.title}</h2>
    <div class="key-points">
      ${(activeLesson.keyPoints || []).map((kp) => `<div>• ${kp}</div>`).join("")}
    </div>
    <div>${activeLesson.summary || ""}</div>
  `;
}

function selectLesson(id) {
  state.selectedLessonId = id;
  renderLessonsView();
}

function setSearchQuery(val) {
  state.searchQuery = val || "";
  if (window.CURRENT_MODULE_SECTION === "qcm") {
    renderQcmView();
  } else {
    renderLessonsView();
  }
}

function getCurrentExam() {
  const { exams } = getData();
  const moduleExams = exams.filter((e) => e.module === state.selectedModule);
  if (!moduleExams.length) return null;
  return moduleExams.find((e) => e.id === state.selectedExamId) || moduleExams[0];
}

function selectExam(examId) {
  state.selectedExamId = examId;
  document.getElementById("finalScoreCard").style.display = "none";
  renderQcmView();
}

function changeGradingMode(mode) {
  if (!GRADING_META[mode]) return;
  state.gradingMode = mode;
  saveState();
  syncGradingUI();

  if (window.CURRENT_MODULE_SECTION === "qcm") {
    renderQcmView();
  }
}

function setQuestionFilter(filter) {
  state.questionFilter = filter;
  renderQcmView();
}

function scoreQuestion(q, selectedOpts) {
  const correct = new Set(q.ans || []);
  const chosen = new Set(selectedOpts || []);
  if (!chosen.size) return 0;

  let hits = 0;
  let wrongs = 0;
  chosen.forEach((opt) => (correct.has(opt) ? hits++ : wrongs++));

  if (state.gradingMode === "strict") {
    return wrongs === 0 && hits === correct.size ? 1 : 0;
  }
  if (state.gradingMode === "simple") {
    return Math.max(0, (hits - wrongs) / Math.max(1, correct.size));
  }
  const raw = (hits - wrongs * 0.5) / Math.max(1, correct.size);
  return Math.max(0, Math.min(1, raw));
}

function toggleQcmOption(examId, qId, letter) {
  const key = `${examId}::${qId}`;
  const current = new Set(state.answers[key] || []);
  if (current.has(letter)) current.delete(letter);
  else current.add(letter);
  state.answers[key] = Array.from(current);
  saveState();
  renderQcmView();
}

function resetCurrentExam() {
  const exam = getCurrentExam();
  if (!exam) return;
  (exam.questions || []).forEach((q) => {
    delete state.answers[`${exam.id}::${q.id}`];
    delete state.mistakes[`${exam.id}::${q.id}`];
  });
  delete state.gradedExams[exam.id];
  document.getElementById("finalScoreCard").style.display = "none";
  saveState();
  renderQcmView();
  renderDashboard();
}

function gradeCurrentExam() {
  const exam = getCurrentExam();
  if (!exam || !(exam.questions || []).length) return;

  let total = 0;
  exam.questions.forEach((q) => {
    const key = `${exam.id}::${q.id}`;
    const chosen = state.answers[key] || [];
    const pts = scoreQuestion(q, chosen);
    total += pts;
    if (pts < 1) {
      state.mistakes[key] = { examId: exam.id, module: exam.module, examTitle: exam.title, question: q, chosen, pts };
    } else {
      delete state.mistakes[key];
    }
  });

  state.gradedExams[exam.id] = true;
  saveState();
  renderQcmView();
  renderDashboard();

  const on20 = (total / exam.questions.length) * 20;
  const card = document.getElementById("finalScoreCard");
  card.style.display = "flex";
  document.getElementById("finalScoreValue").textContent = `${on20.toFixed(2)} / 20`;
  document.getElementById("finalScoreDesc").textContent =
    `Score brut : ${total.toFixed(2)} / ${exam.questions.length} • Mode : ${GRADING_META[state.gradingMode].label}`;
}

function renderQcmView() {
  const listEl = document.getElementById("questionsList");
  const selectEl = document.getElementById("examSelect");
  if (!listEl) return;

  syncGradingUI();

  const { exams } = getData();
  const moduleExams = exams.filter((e) => e.module === state.selectedModule);

  if (selectEl && moduleExams.length) {
    selectEl.innerHTML = moduleExams.map((ex) => {
      const c = ex.questions?.length || 0;
      return `<option value="${ex.id}">${ex.title} (${c} Q)</option>`;
    }).join("");
    const activeExam = getCurrentExam();
    state.selectedExamId = activeExam.id;
    selectEl.value = activeExam.id;
  }

  const exam = getCurrentExam();
  const qs = exam?.questions || [];
  const query = state.searchQuery.trim().toLowerCase();
  const isGraded = Boolean(exam && state.gradedExams[exam.id]);

  let answeredCount = 0;
  let liveScore = 0;
  qs.forEach((q) => {
    const chosen = state.answers[`${exam.id}::${q.id}`] || [];
    if (chosen.length) answeredCount++;
    liveScore += scoreQuestion(q, chosen);
  });

  document.getElementById("qcmProgressPill").textContent = `Répondu : ${answeredCount} / ${qs.length}`;
  const on20 = qs.length ? (liveScore / qs.length) * 20 : 0;
  document.getElementById("qcmLiveScorePill").textContent =
    `Score : ${liveScore.toFixed(2)} / ${qs.length} (${on20.toFixed(2)} / 20)`;

  if (!qs.length) {
    listEl.innerHTML = `<div class="empty-state">Série en cours de préparation.</div>`;
    return;
  }

  const filteredQs = qs.filter((q) => {
    const chosen = state.answers[`${exam.id}::${q.id}`] || [];
    const matchText = !query || q.text.toLowerCase().includes(query);
    if (!matchText) return false;
    if (state.questionFilter === "unanswered") return chosen.length === 0;
    if (state.questionFilter === "wrong") return scoreQuestion(q, chosen) < 1;
    return true;
  });

    if (!filteredQs.length) {
    listEl.innerHTML = '<div class="empty-state">Aucune question ne correspond au filtre.</div>';
    return;
  }

  // TODO: أكمل هنا عرض الأسئلة في listEl إذا لم يكن موجوداً قبل السطر 360
}

