const DATA = window.MOON_Q_DATA || { lessons: [], exams: [] };

const FOURTH_YEAR_MODULES = [
  "Cardio",
  "Pneumo",
  "Infectieux",
  "Neuro",
  "Hémato",
  "Gastro"
];

const STORAGE_KEYS = {
  theme: "moonq_theme",
  answers: "moonq_answers_v1",
  checked: "moonq_checked_v1",
  mode: "moonq_grading_mode",
  notes: "moonq_lesson_notes_v1"
};

let state = {
  view: "dashboard",
  lessonModule: "Cardio",
  selectedLessonId: (DATA.lessons[0] && DATA.lessons[0].id) || null,
  selectedExamId: (DATA.exams[0] && DATA.exams[0].id) || null,
  gradingMode: localStorage.getItem(STORAGE_KEYS.mode) || "improved",
  qFilter: "all",
  gradedExams: {},
  answers: JSON.parse(localStorage.getItem(STORAGE_KEYS.answers) || "{}"),
  checked: JSON.parse(localStorage.getItem(STORAGE_KEYS.checked) || "{}"),
  notes: JSON.parse(localStorage.getItem(STORAGE_KEYS.notes) || "{}")
};

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  document.documentElement.setAttribute("data-theme", saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_KEYS.theme, next);
}

function navigateTo(viewName) {
  state.view = viewName;
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
  });

  if (viewName === "dashboard") renderDashboard();
  if (viewName === "lessons") renderLessonsView();
  if (viewName === "qcm") renderQcmView();
  if (viewName === "review") renderReviewView();
}

function getQuestionScore(q, selected) {
  if (!selected || selected.length === 0) return 0;
  let good = 0;
  let bad = 0;
  for (let i = 0; i < selected.length; i++) {
    if (q.ans.includes(selected[i])) good++;
    else bad++;
  }

  if (state.gradingMode === "strict") {
    return (bad === 0 && good === q.ans.length) ? 1 : 0;
  }

  if (state.gradingMode === "simple") {
    if (bad > 0) return 0;
    return good / q.ans.length;
  }

  if (q.ans.length === 1) {
    return (bad === 0 && good === 1) ? 1 : 0;
  }
  const wrongTotal = q.opts.length - q.ans.length;
  const gain = good / q.ans.length;
  const penalty = wrongTotal > 0 ? (bad / wrongTotal) : bad;
  return Math.max(0, gain - penalty);
}

function getCurrentExam() {
  return DATA.exams.find(e => e.id === state.selectedExamId) || DATA.exams[0] || { id: "", title: "", questions: [] };
}

function getExamAnswers(examId) {
  return state.answers[examId] || {};
}

function getExamChecked(examId) {
  return state.checked[examId] || {};
}

function getMistakeItems() {
  const items = [];
  DATA.exams.forEach(exam => {
    const exAns = getExamAnswers(exam.id);
    (exam.questions || []).forEach(q => {
      const sel = exAns[q.id] || [];
      if (sel.length > 0) {
        const score = getQuestionScore(q, sel);
        if (score < 1) {
          items.push({ exam, q, selected: sel, score });
        }
      }
    });
  });
  return items;
}

function renderDashboard() {
  const totalQuestions = DATA.exams.reduce((sum, ex) => sum + (ex.questions ? ex.questions.length : 0), 0);
  const mistakes = getMistakeItems();

  document.getElementById("statLessonsCount").textContent = DATA.lessons.length;
  document.getElementById("statExamsCount").textContent = `${DATA.exams.length} (${totalQuestions} Q)`;
  document.getElementById("statReviewCount").textContent = mistakes.length;
  document.getElementById("dashReviewCount").textContent = mistakes.length;

  const dashLessons = document.getElementById("dashLessonsList");
  dashLessons.innerHTML = FOURTH_YEAR_MODULES.map(mod => {
    const count = DATA.lessons.filter(l => l.module === mod).length;
    return `
      <div class="mini-item" onclick="openModule('${mod}', 'lessons')">
        <div>
          <strong>${mod}</strong>
          <span>4ème année • ${count} résumé(s)</span>
        </div>
        <span class="pill-tag">Cours</span>
      </div>
    `;
  }).join("");

  const dashExams = document.getElementById("dashExamsList");
  dashExams.innerHTML = FOURTH_YEAR_MODULES.map(mod => {
    const exam = DATA.exams.find(e => e.module === mod);
    const qCount = exam && exam.questions ? exam.questions.length : 0;
    return `
      <div class="mini-item" onclick="openModule('${mod}', 'qcm')">
        <div>
          <strong>${mod} — QCM</strong>
          <span>4ème année • ${qCount} question(s)</span>
        </div>
        <span class="pill-tag">QCM</span>
      </div>
    `;
  }).join("");
}

function filterLessonsByModule(moduleName) {
  state.lessonModule = moduleName;
  const match = DATA.lessons.find(l => l.module === moduleName);
  if (match) state.selectedLessonId = match.id;
  renderLessonsView();
}

function openLesson(lessonId) {
  const found = DATA.lessons.find(l => l.id === lessonId);
  if (found) state.lessonModule = found.module;
  state.selectedLessonId = lessonId;
  navigateTo("lessons");
  if (typeof switchModuleSection === "function") switchModuleSection("lessons");
}

function renderLessonsView() {
  const modules = ["Tous", ...new Set([...FOURTH_YEAR_MODULES, ...DATA.lessons.map(l => l.module)])];
  const filtersEl = document.getElementById("lessonModuleFilters");
  if (filtersEl) {
    filtersEl.innerHTML = modules.map(m => `
      <button class="pill-btn ${state.lessonModule === m ? "active" : ""}" onclick="setLessonModule('${m.replace(/'/g, "\\'")}')">${m}</button>
    `).join("");
  }

  document.querySelectorAll("#fourthYearModulesBar .module-chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.module === state.lessonModule);
  });

  const filtered = state.lessonModule === "Tous"
    ? DATA.lessons
    : DATA.lessons.filter(l => l.module === state.lessonModule);

  if (!filtered.some(l => l.id === state.selectedLessonId)) {
    state.selectedLessonId = filtered[0] ? filtered[0].id : null;
  }

  const catalogEl = document.getElementById("lessonsCatalog");
  catalogEl.innerHTML = filtered.map(l => `
    <button class="lesson-nav-item ${l.id === state.selectedLessonId ? "active" : ""}" onclick="selectLesson('${l.id}')">
      <strong>${l.title}</strong>
      <small>${l.module}</small>
    </button>
  `).join("") || `<div class="empty-state">Aucun résumé ajouté dans ${state.lessonModule} pour le moment.</div>`;

  const activeLesson = filtered.find(l => l.id === state.selectedLessonId);
  const readerEl = document.getElementById("lessonReader");
  if (!activeLesson) {
    readerEl.innerHTML = `<div class="empty-state">Sélectionne un résumé ou ajoute tes fiches dans <code>js/data/lessons.js</code>.</div>`;
    return;
  }

  const savedNote = state.notes[activeLesson.id] || "";
  readerEl.innerHTML = `
    <div class="lesson-meta">
      <span class="pill-tag">${activeLesson.module}</span>
      <span class="q-badge">${activeLesson.readTime || activeLesson.subtitle || "Fiche"}</span>
    </div>
    <h2>${activeLesson.title}</h2>
    <div class="key-points-box">
      <h3>Points Clés &amp; Repères</h3>
      <ul>
        ${(activeLesson.keyPoints || []).map(pt => `<li>${pt}</li>`).join("")}
      </ul>
    </div>
    <div class="lesson-body-text">${activeLesson.summary || activeLesson.content || ""}</div>
    <div class="personal-note-box">
      <label for="lessonNoteInput">Notes personnelles (enregistrées automatiquement sur cet appareil)</label>
      <textarea id="lessonNoteInput" class="note-textarea" placeholder="Ajoute tes remarques, astuces ou questions sur ce cours..." oninput="saveLessonNote('${activeLesson.id}', this.value)">${savedNote}</textarea>
    </div>
  `;
}

function setLessonModule(mod) {
  state.lessonModule = mod;
  renderLessonsView();
}

function selectLesson(id) {
  state.selectedLessonId = id;
  renderLessonsView();
}

function saveLessonNote(id, value) {
  state.notes[id] = value;
  localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(state.notes));
}

function openExam(examId) {
  const found = DATA.exams.find(e => e.id === examId);
  state.selectedExamId = examId;
  if (found && found.module) {
    state.lessonModule = found.module;
    if (typeof openModule === "function") {
      openModule(found.module, "qcm");
      return;
    }
  }
  navigateTo("qcm");
}

function selectExam(examId) {
  state.selectedExamId = examId;
  renderQcmView();
}

function changeGradingMode(mode) {
  state.gradingMode = mode;
  localStorage.setItem(STORAGE_KEYS.mode, mode);
  renderQcmView();
}

function setQuestionFilter(val) {
  state.qFilter = val;
  renderQcmView();
}

function renderQcmView() {
  const selectEl = document.getElementById("examSelect");
  selectEl.innerHTML = DATA.exams.map(ex => `
    <option value="${ex.id}" ${ex.id === state.selectedExamId ? "selected" : ""}>${ex.title}</option>
  `).join("");

  document.getElementById("gradingModeSelect").value = state.gradingMode;
  document.getElementById("qFilterSelect").value = state.qFilter;

  const exam = getCurrentExam();
  const qs = exam.questions || [];
  const exAns = getExamAnswers(exam.id);
  const exChk = getExamChecked(exam.id);
  const isExamGraded = !!state.gradedExams[exam.id];

  let totalScore = 0;
  let answeredCount = 0;
  qs.forEach(q => {
    const sel = exAns[q.id] || [];
    if (sel.length > 0) answeredCount++;
    totalScore += getQuestionScore(q, sel);
  });

  const note20 = qs.length > 0 ? ((totalScore / qs.length) * 20).toFixed(2) : "0.00";
  document.getElementById("qcmProgressPill").textContent = `Répondu : ${answeredCount} / ${qs.length}`;
  document.getElementById("qcmLiveScorePill").textContent = `Score : ${totalScore.toFixed(2)} / ${qs.length} (${note20} / 20)`;

  const finalCard = document.getElementById("finalScoreCard");
  if (isExamGraded && qs.length > 0) {
    const pct = ((totalScore / qs.length) * 100).toFixed(1);
    finalCard.style.display = "block";
    document.getElementById("finalScoreValue").textContent = `${totalScore.toFixed(2)} / ${qs.length} (${note20} / 20)`;
    document.getElementById("finalScoreDesc").textContent = `Réussite : ${pct}% — Mode : ${state.gradingMode}`;
  } else {
    finalCard.style.display = "none";
  }

  const listEl = document.getElementById("questionsList");
  if (!qs.length) {
    listEl.innerHTML = `<div class="empty-state">Cette série ne contient pas encore de questions. Ajoute tes QCM dans <code>js/data/exams.js</code>.</div>`;
    return;
  }

  const visibleQs = qs.filter(q => {
    const sel = exAns[q.id] || [];
    const sc = getQuestionScore(q, sel);
    if (state.qFilter === "unanswered") return sel.length === 0;
    if (state.qFilter === "wrong") return sel.length > 0 && sc < 1;
    return true;
  });

  listEl.innerHTML = visibleQs.map(q => {
    const sel = exAns[q.id] || [];
    const showRes = isExamGraded || !!exChk[q.id];
    const sc = getQuestionScore(q, sel);

    let cardStateClass = "";
    let badgeHtml = "";
    if (showRes) {
      if (sc === 1) {
        cardStateClass = "is-ok";
        badgeHtml = `<span class="q-score-tag ok">✓ Juste (+1.00)</span>`;
      } else if (sc > 0) {
        cardStateClass = "is-part";
        badgeHtml = `<span class="q-score-tag part">◐ Partiel (+${sc.toFixed(2)})</span>`;
      } else {
        cardStateClass = "is-ko";
        badgeHtml = `<span class="q-score-tag ko">✗ Faux (0.00)</span>`;
      }
    }

    const optsHtml = (q.opts || []).map(optStr => {
      const letter = optStr.trim().charAt(0);
      const isChecked = sel.includes(letter);
      let cls = "opt-row";
      if (isChecked && !showRes) cls += " selected";
      if (showRes) {
        const rightOpt = q.ans.includes(letter);
        if (isChecked && rightOpt) cls += " ans-ok";
        else if (isChecked && !rightOpt) cls += " ans-ko";
        else if (!isChecked && rightOpt) cls += " ans-miss";
      }
      return `
        <label class="${cls}">
          <input type="checkbox" ${isChecked ? "checked" : ""} ${showRes ? "disabled" : ""} onchange="toggleQcmOption('${exam.id}', '${q.id}', '${letter}')">
          <span>${optStr}</span>
        </label>
      `;
    }).join("");

    return `
      <div class="q-card ${cardStateClass}">
        <div class="q-top">
          <span class="q-badge">${q.type || "QCM"}</span>
          ${badgeHtml}
        </div>
        <div class="q-prompt">${q.num || ""} ${q.text}</div>
        <div class="opts-list">${optsHtml}</div>
        ${!showRes ? `<div class="q-footer"><button class="btn-outline-sm" onclick="checkSingleQcm('${exam.id}', '${q.id}')">Corriger la question</button></div>` : ""}
        ${showRes ? `<div class="q-exp"><strong>Réponse(s) : ${(q.ans || []).join(", ")}</strong><br>${q.exp || ""}</div>` : ""}
      </div>
    `;
  }).join("");
}

function toggleQcmOption(examId, qId, letter) {
  if (!state.answers[examId]) state.answers[examId] = {};
  const arr = state.answers[examId][qId] ? [...state.answers[examId][qId]] : [];
  const idx = arr.indexOf(letter);
  if (idx > -1) arr.splice(idx, 1);
  else arr.push(letter);
  arr.sort();
  if (arr.length === 0) delete state.answers[examId][qId];
  else state.answers[examId][qId] = arr;
  localStorage.setItem(STORAGE_KEYS.answers, JSON.stringify(state.answers));
  renderQcmView();
}

function checkSingleQcm(examId, qId) {
  if (!state.checked[examId]) state.checked[examId] = {};
  state.checked[examId][qId] = true;
  localStorage.setItem(STORAGE_KEYS.checked, JSON.stringify(state.checked));
  renderQcmView();
}

function gradeCurrentExam() {
  const exam = getCurrentExam();
  if (!exam.id) return;
  state.gradedExams[exam.id] = true;
  renderQcmView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetCurrentExam() {
  const exam = getCurrentExam();
  if (!exam.id) return;
  delete state.answers[exam.id];
  delete state.checked[exam.id];
  delete state.gradedExams[exam.id];
  localStorage.setItem(STORAGE_KEYS.answers, JSON.stringify(state.answers));
  localStorage.setItem(STORAGE_KEYS.checked, JSON.stringify(state.checked));
  renderQcmView();
}

function renderReviewView() {
  const mistakes = getMistakeItems();
  const container = document.getElementById("reviewList");
  if (!mistakes.length) {
    container.innerHTML = `<div class="empty-state">Aucune erreur ou score partiel enregistré pour le moment. Les questions où tu perds des points apparaîtront ici automatiquement.</div>`;
    return;
  }

  container.innerHTML = mistakes.map(({ exam, q, selected, score }) => `
    <div class="q-card ${score > 0 ? "is-part" : "is-ko"}">
      <div class="q-top">
        <span class="q-badge">${exam.title}</span>
        <span class="q-score-tag ${score > 0 ? "part" : "ko"}">Score : ${score.toFixed(2)} / 1.00</span>
      </div>
      <div class="q-prompt">${q.num || ""} ${q.text}</div>
      <div class="q-exp">
        <strong>Tes choix :</strong> ${selected.join(", ")} • <strong>Réponse(s) :</strong> ${(q.ans || []).join(", ")}<br>
        ${q.exp || ""}
      </div>
    </div>
  `).join("");
}

function clearSavedMistakes() {
  state.answers = {};
  state.checked = {};
  state.gradedExams = {};
  localStorage.setItem(STORAGE_KEYS.answers, "{}");
  localStorage.setItem(STORAGE_KEYS.checked, "{}");
  renderReviewView();
  renderDashboard();
}

function openQuickHelp() {
  document.getElementById("helpModal").classList.add("open");
}

function closeQuickHelp(e) {
  if (!e || e.target.id === "helpModal") {
    document.getElementById("helpModal").classList.remove("open");
  }
}

initTheme();
renderDashboard();
