/* ==========================================================================
   Moon Q — Application Logic (4ème, 5ème et 6ème Année Médecine)
   File: js/app.js
   ========================================================================== */

window.MOON_Q_DATA = window.MOON_Q_DATA || {
  lessons: [],
  exams: [],
  mindMaps: [],
  cat: [],
  sommaire: []
};

const MODULES_4TH_YEAR = [
  "Cardio",
  "Pneumo",
  "Infectieux",
  "Neuro",
  "Hémato",
  "Gastro"
];

const MODULES_5TH_YEAR = [
  "Gynécologie",
  "Pédiatrie",
  "Uro-néphrologie",
  "Endocrinologie",
  "Psychiatrie",
  "Traumatologie-orthopédie"
];

const MODULES_6TH_YEAR = [
  "ORL",
  "Urgences médico-chirurgicales",
  "Dermatologie",
  "Gériatrie",
  "Médecine légale et droit",
  "Ophtalmologie",
  "Maladies systémiques",
  "Médecine du travail",
  "Épidémiologie"
];

const MODULES_BY_YEAR = {
  4: MODULES_4TH_YEAR,
  5: MODULES_5TH_YEAR,
  6: MODULES_6TH_YEAR
};

const ALL_MODULES = [...MODULES_4TH_YEAR, ...MODULES_5TH_YEAR, ...MODULES_6TH_YEAR];

function foldName(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

// The displayed year always follows the selected module
function yearOfModule(mod) {
  const name = normalizeModuleName(mod);
  if (MODULES_5TH_YEAR.includes(name)) return 5;
  if (MODULES_6TH_YEAR.includes(name)) return 6;
  return 4;
}

function getActiveModules() {
  return MODULES_BY_YEAR[yearOfModule(state.selectedModule)];
}

function renderYearBar(beforeId) {
  const target = document.getElementById(beforeId);
  if (!target) return;

  const barId = `${beforeId}-years`;
  let bar = document.getElementById(barId);

  if (!bar) {
    bar = document.createElement("div");
    bar.id = barId;
    bar.className = "modules-bar year-bar";
    target.parentNode.insertBefore(bar, target);
  }

  const active = yearOfModule(state.selectedModule);

  bar.innerHTML = [4, 5, 6].map((year) => `
      <button
        type="button"
        class="module-chip ${active === year ? "active" : ""}"
        aria-pressed="${active === year}"
        style="flex:1 1 0;justify-content:center;padding-inline:0.25rem;white-space:nowrap"
        onclick="setStudyYear(${year})">
        ${year}ème année
      </button>
    `).join("");
}

function setStudyYear(year) {
  const modules = MODULES_BY_YEAR[year];
  if (!modules || yearOfModule(state.selectedModule) === year) return;

  state.selectedModule = modules[0];
  state.selectedCatId = null;
  state.yearFilter = "all";
  state.lessonFilter = "all";
  state.qcmCorrected = false;
  saveState();

  if (state.currentView === "lessons") {
    renderModuleChips();
    switchModuleSection(state.section || "qcm");
    syncSimulationNav();
  } else if (state.currentView === "sommaire") {
    renderSommaireTabView();
  } else {
    renderDashboard();
  }
}

const MODULE_VISUALS = {
  Cardio: {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path class="mq-anim-heart" d="M12 21s-7-4.6-9.5-9.2C.7 8.3 3.1 4.5 7 4.5c2.1 0 3.8 1.1 5 2.7 1.2-1.6 2.9-2.7 5-2.7 3.9 0 6.3 3.8 4.5 7.3C19 16.4 12 21 12 21z"/></svg>',
    redFlags: "Douleur thoracique, OAP, syncope, choc cardiogénique, troubles du rythme graves"
  },
  Pneumo: {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path class="mq-anim-lungs" d="M12 4v7M9 11c-3.5 0-6 2.8-6 6.5V20h6v-9zm6 0c3.5 0 6 2.8 6 6.5V20h-6v-9z"/></svg>',
    redFlags: "Détresse respiratoire, SpO2 < 90%, hémoptysie massive, EP grave, pneumothorax compressif"
  },
  Infectieux: {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path class="mq-anim-pulse" d="M12 3l7 3v6c0 5-3.2 8.2-7 9-3.8-.8-7-4-7-9V6l7-3z"/></svg>',
    redFlags: "Sepsis / choc septique, méningite bactérienne, purpura fulminans, neutropénie fébrile"
  },
  Neuro: {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle class="mq-anim-pulse" cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',
    redFlags: "Déficit focal aigu (AVC), GCS ≤ 8, HTIC, état de mal épileptique, syndrome méningé"
  },
  "Hémato": {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path class="mq-anim-pulse" d="M12 3C7.5 9 6 12.2 6 15a6 6 0 0 0 12 0c0-2.8-1.5-6-6-12z"/></svg>',
    redFlags: "Pancytopénie fébrile, hémorragie grave / CIVD, hyperleucocytose > 100 G/L, syndrome de lyse"
  },
  Gastro: {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path class="mq-anim-lungs" d="M5 12c0-4 3.5-7 8-7 4 0 6 2 6 4.5S16.5 14 12 14H9v5H5v-7z"/></svg>',
    redFlags: "Hémorragie digestive haute/basse, péritonite, angiocholite, encéphalopathie hépatique"
  }
};

const GRADING_META = {
  improved: { label: "Partiel amélioré", hint: "Pénalité équilibrée sans 0 brutal" },
  simple: { label: "Partiel simple", hint: "Points partiels avec pénalité modérée" },
  strict: { label: "Tout ou rien", hint: "1 si réponse exacte à 100%, sinon 0" }
};

const SIMULATION_CONFIG = {
  defaultExamDate: "2027-01-15T08:30:00",
  examDatesByModule: {
    Cardio: "2027-02-04T08:30:00",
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
  theme: "moonq_theme_v1",
  sommaire: "moonq_sommaire_progress_v1",
  profiles: "moonq_profiles_v1",
  activeProfile: "moonq_active_profile_v1"
};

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
    .replace(/'/g, "\\'")
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "\\r");
}

function normalizeModuleName(mod) {
  const s = String(mod || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  if (!s) return "Cardio";
  const exact = ALL_MODULES.find((name) => foldName(name) === s);
  if (exact) return exact;
  if (s.includes("cardio")) return "Cardio";
  if (s.includes("pneumo") || s.includes("respir")) return "Pneumo";
  if (s.includes("infect")) return "Infectieux";
  if (s.includes("neuro")) return "Neuro";
  if (s.includes("hemato") || s.includes("onco")) return "Hémato";
  if (s.includes("gastro") || s.includes("hepato")) return "Gastro";

  return String(mod).trim();
}

function getModuleIconHtml(mod) {
  const key = normalizeModuleName(mod);
  const svg = MODULE_VISUALS[key]?.icon ||
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2V5zM4 20a2 2 0 0 0 2 1h13v-3"/></svg>';
  return `<span class="mq-mod-icon" aria-hidden="true">${svg}</span>`;
}

function getModuleRedFlags(mod) {
  const key = normalizeModuleName(mod);
  return MODULE_VISUALS[key]?.redFlags || "";
}

/* ==========================================================================
   Multi-User Profiles & Per-Profile Storage Isolation
   ========================================================================== */

function loadProfilesRegistry() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.profiles);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveProfilesRegistry(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.profiles, JSON.stringify(list));
  } catch {}
}

function getActiveProfileId() {
  try {
    return localStorage.getItem(STORAGE_KEYS.activeProfile) || "default";
  } catch {
    return "default";
  }
}

function getActiveProfile() {
  const activeId = getActiveProfileId();
  const list = loadProfilesRegistry();

  return (
    list.find((p) => p && p.id === activeId) || {
      id: activeId,
      name: "Étudiant",
      faculty: "Faculté de Médecine",
      year: "4ème Année Médecine",
      email: ""
    }
  );
}

function getScopedStateKey() {
  const id = getActiveProfileId();
  return id === "default" ? STORAGE_KEYS.state : `${STORAGE_KEYS.state}__${id}`;
}

function getScopedSommaireKey() {
  const id = getActiveProfileId();
  return id === "default" ? STORAGE_KEYS.sommaire : `${STORAGE_KEYS.sommaire}__${id}`;
}

function saveUserProfile({ id, name, faculty, year, email }) {
  const cleanName = String(name || "").trim();
  if (!cleanName) return null;

  const profileId =
    id || `user_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  const list = loadProfilesRegistry();

  const nextProfile = {
    id: profileId,
    name: cleanName,
    faculty: String(faculty || "").trim(),
    year: String(year || "").trim(),
    email: String(email || "").trim(),
    updatedAt: new Date().toISOString()
  };

  const idx = list.findIndex((p) => p && p.id === profileId);

  if (idx >= 0) list[idx] = nextProfile;
  else list.push(nextProfile);

  saveProfilesRegistry(list);

  try {
    localStorage.setItem(STORAGE_KEYS.activeProfile, profileId);
  } catch {}

  renderProfileBadge();
  return nextProfile;
}

function switchUserProfile(profileId) {
  if (!profileId) return;

  try {
    localStorage.setItem(STORAGE_KEYS.activeProfile, profileId);
  } catch {}

  location.reload();
}

function openProfileModal() {
  const modal = document.getElementById("profileModal");
  const p = getActiveProfile();
  const list = loadProfilesRegistry();
  const sel = document.getElementById("profSwitchSelect");

  if (sel) {
    sel.innerHTML =
      `<option value="">-- Comptes enregistrés --</option>` +
      list
        .map(
          (item) =>
            `<option value="${escapeAttr(item.id)}" ${item.id === p.id ? "selected" : ""}>${escapeAttr(item.name)} (${escapeAttr(item.email || "sans email")})</option>`
        )
        .join("");
  }

  const setVal = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.value = value || "";
  };

  setVal("profName", p.name);
  setVal("profFaculty", p.faculty);
  setVal("profYear", p.year);
  setVal("profEmail", p.email);

  modal?.classList.add("open");
}

function saveProfileFromModal() {
  const current = getActiveProfile();

  const isNew =
    document.getElementById("profName")?.value?.trim() !== current.name &&
    !current.email;

  const saved = saveUserProfile({
    id: !isNew && current.id && !current.id.startsWith("default")
      ? current.id
      : undefined,
    name: document.getElementById("profName")?.value,
    faculty: document.getElementById("profFaculty")?.value,
    year: document.getElementById("profYear")?.value,
    email: document.getElementById("profEmail")?.value
  });

  if (saved) {
    document.getElementById("profileModal")?.classList.remove("open");
    location.reload();
  }
}

function exportMoonQBackup() {
  const payload = {
    exportedAt: new Date().toISOString(),
    profile: getActiveProfile(),
    state: JSON.parse(localStorage.getItem(getScopedStateKey()) || "{}"),
    sommaire: JSON.parse(localStorage.getItem(getScopedSommaireKey()) || "{}")
  };

  const blob = new Blob(
    [JSON.stringify(payload, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = `moonq-backup-${(payload.profile.name || "user")
    .replace(/\s+/g, "-")
    .toLowerCase()}.json`;

  a.click();
  URL.revokeObjectURL(url);
}

function importMoonQBackup(file) {
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || "{}"));

      if (data.profile && data.profile.name) {
        saveUserProfile(data.profile);
      }

      if (data.state && typeof data.state === "object") {
        localStorage.setItem(
          getScopedStateKey(),
          JSON.stringify(data.state)
        );
      }

      if (data.sommaire && typeof data.sommaire === "object") {
        localStorage.setItem(
          getScopedSommaireKey(),
          JSON.stringify(data.sommaire)
        );
      }

      location.reload();
    } catch (err) {
      console.error("Import backup failed:", err);
      alert("Impossible d'importer cette sauvegarde. Vérifie le fichier JSON.");
    }
  };

  reader.readAsText(file);
}

function renderProfileBadge() {
  const outer = document.getElementById("activeProfileBadge");
  if (!outer) return;

  let inner = document.getElementById("auth-user-badge");
  if (!inner) {
    inner = document.createElement("span");
    inner.id = "auth-user-badge";
    outer.textContent = "";
    outer.appendChild(inner);
  }

  const fb = window.MOON_Q_USER;
  if (fb) {
    inner.textContent = fb.email || fb.name || "Connecté";
    return;
  }

  const p = getActiveProfile();
  inner.textContent = `${p.name} • ${p.year || "Médecine"}`;
}

function toggleFocusMode() {
  document.body.classList.toggle("mq-focus-mode");
}

function getLessonsData() {
  return Array.isArray(window.MOON_Q_DATA?.lessons)
    ? window.MOON_Q_DATA.lessons
    : [];
}

function getExamsData() {
  return Array.isArray(window.MOON_Q_DATA?.exams)
    ? window.MOON_Q_DATA.exams
    : [];
}

function getMindMapsData() {
  return Array.isArray(window.MOON_Q_DATA?.mindMaps)
    ? window.MOON_Q_DATA.mindMaps
    : [];
}

function getRawCatData() {
  return Array.isArray(window.MOON_Q_DATA?.cat)
    ? window.MOON_Q_DATA.cat
    : [];
}

// Titles are numbered by the interface, so drop a number typed in the title.
function getCatData() {
  return getRawCatData().map((c) => ({ ...c, title: String(c.title || "").replace(/^\d+\.\s*/, "") }));
}

function getSommaireData() {
  const raw = window.MOON_Q_DATA?.sommaire;

  if (Array.isArray(raw)) return raw;
  if (raw && typeof raw === "object") return Object.values(raw);

  return [];
}

function findSommaireForModule(mod) {
  const target = normalizeModuleName(mod);
  const list = getSommaireData();

  return list.find((s) => {
    if (!s || typeof s !== "object") return false;

    const m = normalizeModuleName(s.module || s.id || s.title || "");

    return (
      m === target ||
      String(s.id || "").toLowerCase().includes(target.toLowerCase())
    );
  });
}

function getModuleReadiness(mod) {
  const normalized = normalizeModuleName(mod);
  const som = findSommaireForModule(normalized);
  const progress = loadSommaireProgress();

  let somTotal = 0;
  let somDone = 0;

  if (som && Array.isArray(som.groups)) {
    for (const group of som.groups) {
      const cols = Array.isArray(group.columns) ? group.columns : [];
      const items = Array.isArray(group.items) ? group.items : [];

      for (const item of items) {
        for (const col of cols) {
          somTotal++;

          if (progress[`${item.id}__${col}`]) {
            somDone++;
          }
        }
      }
    }
  }

  const somPct = somTotal
    ? Math.round((somDone / somTotal) * 100)
    : 0;

  const questions = getFlattenedQuestions(normalized);

  const answered = questions.filter(
    (q) => (state.answers[q.id] || []).length > 0
  ).length;

  const qcmPct = questions.length
    ? Math.round((answered / questions.length) * 100)
    : 0;

  if (somTotal && questions.length) {
    return Math.round((somPct + qcmPct) / 2);
  }

  return somTotal ? somPct : qcmPct;
}

function getTopMistakeLesson() {
  const counts = {};
  const bank = new Map(getFlattenedQuestions().map((q) => [String(q.id), q]));

  for (const saved of Object.values(state.mistakes || {})) {
    if (!saved) continue;
    const mistake = bank.get(String(saved.id)) || saved;

    const label =
      `${normalizeModuleName(mistake.module)} — ${mistake.lesson || "Général"}`;

    counts[label] = (counts[label] || 0) + 1;
  }

  const entries = Object.entries(counts)
    .sort((a, b) => b[1] - a[1]);

  return entries.length
    ? { label: entries[0][0], count: entries[0][1] }
    : null;
}

function getFlattenedQuestions(moduleFilter = null) {
  const targetMod = moduleFilter
    ? normalizeModuleName(moduleFilter)
    : null;

  const out = [];
  const seen = new Set();

  for (const item of getExamsData()) {
    if (!item || typeof item !== "object") continue;

    const itemMod = normalizeModuleName(item.module);

    if (targetMod && itemMod !== targetMod) continue;

    if (Array.isArray(item.questions)) {
      item.questions.forEach((q, idx) => {
        if (!q || typeof q !== "object") return;

        const qId = q.id || `${item.id || "exam"}-q${idx + 1}`;

        if (seen.has(qId)) return;
        seen.add(qId);

        out.push({
          ...q,
          id: qId,
          module: itemMod,
          year: q.year || item.year || "Autre",
          session: q.session || item.session || item.title || "Série",
          lesson: q.lesson || item.lesson || "Général",
          multi: Boolean(
            q.multi ||
            (Array.isArray(q.answers) && q.answers.length > 1)
          )
        });
      });
    } else if (item.question && item.options) {
      const qId = item.id || `q-${out.length + 1}`;

      if (seen.has(qId)) continue;
      seen.add(qId);

      out.push({
        ...item,
        id: qId,
        module: itemMod,
        year: item.year || "Autre",
        session: item.session || "Série",
        lesson: item.lesson || "Général",
        multi: Boolean(
          item.multi ||
          (Array.isArray(item.answers) && item.answers.length > 1)
        )
      });
    }
  }

  return out;
}

function registerMoonQBatch(kind, items) {
  try {
    if (!Array.isArray(items) || !items.length) return;

    window.MOON_Q_DATA = window.MOON_Q_DATA || {
      lessons: [],
      exams: [],
      mindMaps: [],
      cat: [],
      sommaire: []
    };

    if (!Array.isArray(window.MOON_Q_DATA[kind])) {
      window.MOON_Q_DATA[kind] = [];
    }

    const bucket = window.MOON_Q_DATA[kind];
    const seen = new Set(
      bucket.map((item) => item && item.id).filter(Boolean)
    );

    for (const item of items) {
      if (!item || typeof item !== "object") continue;
      if (item.id && seen.has(item.id)) continue;

      bucket.push(item);

      if (item.id) seen.add(item.id);
    }

    renderDashboard();

    if (state.currentView === "sommaire") {
      renderSommaireTabView();
    } else if (state.currentView === "lessons") {
      if (state.section === "cat") renderCatView();
      else if (state.section === "mindmaps") renderMindMapsView();
      else if (state.section === "qcm") renderQcmView();
      else renderLessonsView();
    }
  } catch (err) {
    console.error("registerMoonQBatch error:", err);
  }
}function loadSavedState() {
  const fallback = {
    currentView: "dashboard",
    selectedModule: "Neuro",
    section: "cat",
    selectedLessonId: null,
    selectedExamId: null,
    selectedMindMapId: null,
    selectedCatId: null,
    mindMapZoom: 1,
    gradingMode: "improved",
    questionFilter: "all",
    yearFilter: "all",
    lessonFilter: "all",
    sommaireFilter: "all",
    searchQuery: "",
    qcmCorrected: false,
    correctedQ: {},
    answers: {},
    mistakes: {},
    qcmResume: {}
  };

  try {
    const raw = localStorage.getItem(getScopedStateKey());
    if (!raw) return fallback;

    const p = JSON.parse(raw);

    return {
      ...fallback,
      ...p,
      // Search is intentionally session-only: never reopen the app with a hidden filter.
      searchQuery: "",
      selectedModule: normalizeModuleName(
        p.selectedModule || fallback.selectedModule
      ),
      answers:
        p.answers && typeof p.answers === "object"
          ? p.answers
          : {},
      mistakes:
        p.mistakes && typeof p.mistakes === "object"
          ? Object.fromEntries(Object.entries(p.mistakes).map(([id, m]) =>
              [id, { id: m?.id || id, userAnswers: m?.userAnswers || [] }]))
          : {},
      qcmResume:
        p.qcmResume && typeof p.qcmResume === "object"
          ? p.qcmResume
          : {},
      mindMapZoom: Number.isFinite(Number(p.mindMapZoom))
        ? Math.min(2.5, Math.max(0.5, Number(p.mindMapZoom)))
        : 1
    };
  } catch {
    return fallback;
  }
}

const state = loadSavedState();
window.state = state;

// Refresh the visible interface after cloud data has been restored.
window.addEventListener("moonq:cloud-restored", () => {
  try {
    renderDashboard();
    navigateTo(state.currentView || "dashboard");
  } catch (error) {
    console.error("Moon Q cloud restore UI refresh failed:", error);
  }
});

function saveState() {
  try {
    localStorage.setItem(
      getScopedStateKey(),
      JSON.stringify(state)
    );
    window.dispatchEvent(new CustomEvent("moonq:data-changed", {
      detail: { kind: "state" }
    }));
  } catch {}
}

function resetSommaireFilters() {
  state.searchQuery = "";
  state.sommaireFilter = "all";

  const searchEl = document.getElementById("globalSearch");
  if (searchEl) searchEl.value = "";

  saveState();
  renderSommaireTabView();
}

/* ==========================================================================
   Medical Blueprint Background
   ========================================================================== */

function buildMedicalPatternDataUri(strokeHex) {
  const svgPattern = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="320" height="320"
         viewBox="0 0 320 320"
         fill="none"
         stroke="${strokeHex}"
         stroke-width="1.35"
         stroke-linecap="round"
         stroke-linejoin="round">

      <g transform="translate(36 38) rotate(-28)">
        <rect x="0" y="0" width="44" height="18" rx="9"/>
        <line x1="22" y1="0" x2="22" y2="18"/>
      </g>

      <g transform="translate(155 34)">
        <path d="M8 6v10a10 10 0 0 0 20 0V6"/>
        <path d="M18 26v6a10 10 0 0 0 20 0v-5"/>
        <circle cx="38" cy="23" r="4"/>
      </g>

      <g transform="translate(245 72) rotate(35)">
        <rect x="0" y="5" width="34" height="10" rx="2"/>
        <line x1="34" y1="10" x2="48" y2="10"/>
        <line x1="-12" y1="10" x2="0" y2="10"/>
        <line x1="-12" y1="5" x2="-12" y2="15"/>
      </g>

      <path d="M24 165h38l7-16 11 32 9-21h36" opacity="0.85"/>

      <g transform="translate(175 142)">
        <rect x="6" y="0" width="14" height="6" rx="1"/>
        <rect x="2" y="6" width="22" height="32" rx="4"/>
        <line x1="2" y1="18" x2="24" y2="18"/>
      </g>

      <g transform="translate(65 238) rotate(18)">
        <rect x="0" y="0" width="48" height="16" rx="6"/>
        <line x1="16" y1="0" x2="16" y2="16"/>
        <circle cx="24" cy="8" r="1.2" fill="${strokeHex}"/>
      </g>

      <g transform="translate(228 220) rotate(-18)">
        <path d="M8 0h12M10 0v32a4 4 0 0 0 8 0V0"/>
        <line x1="10" y1="14" x2="18" y2="14"/>
      </g>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgPattern)}`;
}

function updateMedicalBackgroundTheme(theme) {
  const layer = document.querySelector(
    "#mqMedicalBg .mq-medical-bg__layer"
  );

  if (!layer) return;

  const strokeHex = theme === "dark" ? "#9fb2c8" : "#5a6d87";

  layer.style.backgroundImage =
    `url("${buildMedicalPatternDataUri(strokeHex)}")`;
}

function ensureMedicalBackground() {
  if (document.getElementById("mqMedicalBg")) {
    updateMedicalBackgroundTheme(
      document.documentElement.getAttribute("data-theme") || "dark"
    );
    return;
  }

  const wrap = document.createElement("div");
  wrap.id = "mqMedicalBg";
  wrap.className = "mq-medical-bg";
  wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML = `<div class="mq-medical-bg__layer"></div>`;

  document.body.prepend(wrap);

  const currentTheme =
    document.documentElement.getAttribute("data-theme") || "dark";

  updateMedicalBackgroundTheme(currentTheme);
}

function applyTheme(theme) {
  const t = theme === "dark" ? "dark" : "light";

  document.documentElement.setAttribute("data-theme", t);
  updateMedicalBackgroundTheme(t);

  try {
    localStorage.setItem(STORAGE_KEYS.theme, t);
  } catch {}
}

function toggleTheme() {
  const cur =
    document.documentElement.getAttribute("data-theme") || "dark";

  applyTheme(cur === "light" ? "dark" : "light");
}

function openQuickHelp() {
  document.getElementById("helpModal")?.classList.add("open");
}

function closeQuickHelp(e) {
  if (
    e &&
    e.target &&
    e.currentTarget &&
    e.target !== e.currentTarget
  ) return;

  document.getElementById("helpModal")?.classList.remove("open");
}

/* ==========================================================================
   Simulation Countdown & Navigation
   ========================================================================== */

function getExamCountdown(moduleName = state.selectedModule) {
  const mod = normalizeModuleName(moduleName || "Cardio");

  const iso =
    SIMULATION_CONFIG.examDatesByModule?.[mod] ||
    (yearOfModule(mod) === 4 ? SIMULATION_CONFIG.defaultExamDate : "");

  const target = new Date(iso).getTime();

  if (Number.isNaN(target)) {
    return {
      diffMs: 0,
      daysLeft: 0,
      isUnlocked: false,
      examDateIso: iso
    };
  }

  const diffMs = target - Date.now();
  const daysLeft = Math.ceil(diffMs / 86400000);

  const isUnlocked =
    diffMs > 0 &&
    daysLeft <= SIMULATION_CONFIG.windowDays;

  return {
    diffMs,
    daysLeft,
    isUnlocked,
    examDateIso: iso
  };
}

function syncSimulationNav() {
  const { daysLeft, isUnlocked } =
    getExamCountdown(state.selectedModule);

  const tab = document.querySelector(
    '.nav-tab[data-view="simulation"]'
  );

  const badge = document.getElementById("simBadge");

  if (tab) {
    tab.classList.toggle("locked", !isUnlocked);
    tab.setAttribute("aria-disabled", String(!isUnlocked));
  }

  if (badge) {
    badge.textContent = isUnlocked
      ? `J-${Math.max(daysLeft, 0)}`
      : "🔒";
  }
}

function navigateTo(viewName) {
  const allowed = [
    "dashboard",
    "lessons",
    "review",
    "simulation",
    "sommaire"
  ];

  const targetView = allowed.includes(viewName)
    ? viewName
    : "dashboard";

  state.currentView = targetView;
  saveState();

  document.querySelectorAll(".main-content > .view").forEach((sec) => {
    const match = sec.id === `view-${targetView}`;

    sec.classList.toggle("active", match);
    sec.style.display = match ? "block" : "none";
  });

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.dataset.view === targetView
    );
  });

  if (targetView === "dashboard") {
    renderDashboard();
  } else if (targetView === "lessons") {
    renderModuleChips();
    switchModuleSection(state.section || "cat");
  } else if (targetView === "review") {
    renderReviewView();
  } else if (targetView === "simulation") {
    renderSimulationView();
  } else if (targetView === "sommaire") {
    renderSommaireTabView();
  }

  updateScrollProgress();
}

function openModule(moduleName, section = "qcm") {
  const mod = normalizeModuleName(moduleName);

  state.selectedModule = ALL_MODULES.includes(mod)
    ? mod
    : "Cardio";

  state.section = [
    "qcm",
    "mindmaps",
    "cat",
    "cases"
  ].includes(section)
    ? section
    : "qcm";

  state.selectedCatId = null;
  state.yearFilter = "all";
  state.lessonFilter = "all";
  state.qcmCorrected = false;

  saveState();
  navigateTo("lessons");
}

function switchModuleSection(section) {
  if (section !== "qcm" && state.searchQuery) {
    state.searchQuery = "";
    const box = document.getElementById("globalSearch");
    if (box) box.value = "";
  }
  const next = [
    "qcm",
    "mindmaps",
    "cat",
    "cases"
  ].includes(section)
    ? section
    : "qcm";

  state.section = next;
  saveState();

  const lessonsBox = document.getElementById(
    "moduleLessonsContainer"
  );

  const qcmBox = document.getElementById("view-qcm");
  const mindMapsBox = document.getElementById("view-mindmaps");
  const catBox = document.getElementById("view-cat");
  const casesBox = document.getElementById("view-cases");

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
  setBtn("btnModuleCases", next === "cases");

  if (lessonsBox) {
    lessonsBox.style.display =
      next === "lessons" ? "grid" : "none";
  }

  if (qcmBox) {
    qcmBox.style.display =
      next === "qcm" ? "block" : "none";
  }

  if (mindMapsBox) {
    mindMapsBox.style.display =
      next === "mindmaps" ? "block" : "none";
  }

  if (catBox) {
    catBox.style.display =
      next === "cat" ? "block" : "none";
  }
  if (casesBox) {
    casesBox.style.display = next === "cases" ? "block" : "none";
  }

  const modName = state.selectedModule || "Cardio";

  if (next === "qcm") {
    const title = document.getElementById("moduleQcmTitle");

    if (title) {
      title.innerHTML =
        `${getModuleIconHtml(modName)} Banque QCM — ${escapeAttr(modName)}`;
    }

    renderQcmView();
  } else if (next === "mindmaps") {
    const title = document.getElementById("moduleMindMapTitle");

    if (title) {
      title.innerHTML =
        `${getModuleIconHtml(modName)} Mind Maps — ${escapeAttr(modName)}`;
    }

    renderMindMapsView();
  } else if (next === "cat") {
    const title = document.getElementById("moduleCatTitle");

    if (title) {
      title.innerHTML =
        `${getModuleIconHtml(modName)} Conduite à tenir (ECOS) — ${escapeAttr(modName)}`;
    }

    renderCatView();
  } else if (next === "cases") {
    renderCasesView();
  } else {
    renderLessonsView();
  }
}

function renderModuleChips() {
  const bar = document.getElementById("fourthYearModulesBar");
  if (!bar) return;

  renderYearBar("fourthYearModulesBar");

  bar.innerHTML = getActiveModules().map((mod) => {
    const active = state.selectedModule === mod ? "active" : "";

    return `
      <button
        type="button"
        class="module-chip ${active}"
        onclick="openModule('${escapeJsArg(mod)}', state.section || 'cat')">
        ${getModuleIconHtml(mod)}
        <span>${escapeAttr(mod)}</span>
      </button>
    `;
  }).join("");

  // keep the selected module visible in the swipeable row on phones
  const current = bar.querySelector(".module-chip.active");
  if (current) bar.scrollLeft = current.offsetLeft - bar.offsetLeft - 12;
}

function setSearchQuery(value) {
  state.searchQuery = (value || "").trim().toLowerCase();
  saveState();

  if (state.currentView === "lessons") {
    if (state.section === "cat") renderCatView();
    else if (state.section === "mindmaps") renderMindMapsView();
    else if (state.section === "qcm") renderQcmView();
    else renderLessonsView();
  } else if (state.currentView === "review") {
    renderReviewView();
  } else if (state.currentView === "sommaire") {
    renderSommaireTabView();
  }
}

function changeGradingMode(mode) {
  if (!GRADING_META[mode]) return;

  state.gradingMode = mode;
  saveState();

  syncGradingControls();

  if (
    state.currentView === "lessons" &&
    state.section === "qcm"
  ) {
    renderQcmView();
  }
}

function syncGradingControls() {
  const meta =
    GRADING_META[state.gradingMode] || GRADING_META.improved;

  const dashSel = document.getElementById(
    "dashboardGradingSelect"
  );

  const qcmSel = document.getElementById("gradingModeSelect");
  const hint = document.getElementById("dashGradingHint");

  if (dashSel) dashSel.value = state.gradingMode;
  if (qcmSel) qcmSel.value = state.gradingMode;
  if (hint) hint.textContent = meta.hint;
}

function animateCounter(id, targetValue) {
  const el = document.getElementById(id);
  if (!el) return;

  const target = Number(targetValue) || 0;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || target === 0) {
    el.textContent = String(target);
    el.dataset.mqVal = String(target);
    return;
  }

  const start = Number(el.dataset.mqVal || 0);
  const duration = 420;
  const t0 = performance.now();

  function step(now) {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const cur = Math.round(start + (target - start) * eased);

    el.textContent = String(cur);

    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      el.dataset.mqVal = String(target);
    }
  }

  requestAnimationFrame(step);
}

function renderDashboard() {
  const lessons = getLessonsData();
  const allQuestions = getFlattenedQuestions();
  const revCount = Object.keys(state.mistakes || {}).length;

  animateCounter("statLessonsCount", lessons.length);
  animateCounter("statExamsCount", allQuestions.length);
  animateCounter("statReviewCount", revCount);

  const badgeEl = document.getElementById("dashReviewCount");
  if (badgeEl) badgeEl.textContent = String(revCount);

  syncGradingControls();
  syncSimulationNav();
  renderProfileBadge();

  const topMistakeEl = document.getElementById("dashTopMistake");

  if (topMistakeEl) {
    const top = getTopMistakeLesson();

    topMistakeEl.innerHTML = top
      ? `<strong>Priorité révision :</strong> ${escapeAttr(top.label)} (${top.count} erreur${top.count > 1 ? "s" : ""})`
      : `<strong>Priorité révision :</strong> Aucune erreur enregistrée`;
  }

  const dashboardLessons = document.getElementById("dashLessonsList");

  if (dashboardLessons) {
    dashboardLessons.innerHTML = getActiveModules().map((mod) => {
      const count = lessons.filter(
        (lesson) => normalizeModuleName(lesson?.module) === mod
      ).length;

      const readiness = getModuleReadiness(mod);

      return `
        <button
          type="button"
          class="mini-item"
          onclick="openModule('${escapeJsArg(mod)}', 'lessons')">
          <span>
            ${getModuleIconHtml(mod)}
            <strong>${escapeAttr(mod)}</strong>
          </span>
          <span>${readiness}% prêt • ${count} résumé(s) →</span>
        </button>
      `;
    }).join("");
  }

  const dashboardExams = document.getElementById("dashExamsList");

  if (dashboardExams) {
    renderYearBar("dashExamsList");

    dashboardExams.innerHTML = getActiveModules().map((mod) => {
      const moduleQuestions = getFlattenedQuestions(mod);
      const count = moduleQuestions.length;
      const answered = moduleQuestions.reduce((total, question) => {
        return total + (Array.isArray(state.answers?.[question.id]) && state.answers[question.id].length ? 1 : 0);
      }, 0);
      const progress = count ? Math.round((answered / count) * 100) : 0;

      return `
        <button
          type="button"
          class="mini-item module-qcm-progress"
          onclick="openModule('${escapeJsArg(mod)}', 'qcm')">
          <span class="module-qcm-progress-heading">
            <span>
              ${getModuleIconHtml(mod)}
              <strong>${escapeAttr(mod)}</strong>
            </span>
            <span class="module-qcm-progress-count">${answered} / ${count} QCM • ${progress}%</span>
          </span>
          <span class="module-qcm-progress-track" role="progressbar"
            aria-label="تقدم ${escapeAttr(mod)}"
            aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}">
            <span style="width:${progress}%;"></span>
          </span>
        </button>
      `;
    }).join("");
  }
}

/* ==========================================================================
   Sommaire (To-Do List)
   ========================================================================== */

function loadSommaireProgress() {
  try {
    return JSON.parse(
      localStorage.getItem(getScopedSommaireKey()) || "{}"
    );
  } catch {
    return {};
  }
}

function saveSommaireProgress(progress) {
  try {
    localStorage.setItem(
      getScopedSommaireKey(),
      JSON.stringify(progress)
    );
    window.dispatchEvent(new CustomEvent("moonq:data-changed", {
      detail: { kind: "sommaire" }
    }));
  } catch {}
}

function toggleSommaireCheck(itemId, colName) {
  const progress = loadSommaireProgress();
  const key = `${itemId}__${colName}`;

  progress[key] = !progress[key];

  saveSommaireProgress(progress);

  const targetId =
    state.currentView === "sommaire"
      ? "sommaireContainer"
      : "moduleLessonsContainer";

  renderSommaireView(targetId);
}

function setSommaireFilter(filterVal) {
  state.sommaireFilter = [
    "all",
    "incomplete",
    "missing_qcm"
  ].includes(filterVal)
    ? filterVal
    : "all";

  saveState();

  const targetId =
    state.currentView === "sommaire"
      ? "sommaireContainer"
      : "moduleLessonsContainer";

  renderSommaireView(targetId);
}

function selectSommaireModule(modName) {
  state.selectedModule = normalizeModuleName(modName);
  saveState();
  renderSommaireTabView();
}

function renderSommaireTabView() {
  const bar = document.getElementById("sommaireModulesBar");
  const box = document.getElementById("sommaireContainer");

  if (!bar || !box) return;

  const currentMod = normalizeModuleName(state.selectedModule);

  renderYearBar("sommaireModulesBar");

  bar.innerHTML = getActiveModules().map((mod) => {
    const active = currentMod === mod ? "active" : "";

    return `
      <button
        type="button"
        class="module-chip ${active}"
        onclick="selectSommaireModule('${escapeJsArg(mod)}')">
        ${getModuleIconHtml(mod)}
        <span>${escapeAttr(mod)}</span>
      </button>
    `;
  }).join("");

  const data = findSommaireForModule(currentMod);

  if (!data) {
    box.style.display = "block";
    box.innerHTML = `
      <div class="empty-state">
        <h3>Aucun sommaire chargé pour ${escapeAttr(currentMod)}</h3>
      </div>
    `;
    return;
  }

  renderSommaireView("sommaireContainer");
}

function renderSommaireView(containerId = "moduleLessonsContainer") {
  const container = document.getElementById(containerId);
  if (!container) return;

  const mod = normalizeModuleName(state.selectedModule);
  const data = findSommaireForModule(mod);

  if (!data) return;

  const progress = loadSommaireProgress();
  const query = (state.searchQuery || "").trim().toLowerCase();
  const filterMode = state.sommaireFilter || "all";

  let totalChecks = 0;
  let doneChecks = 0;
  let rawItemsCount = 0;

  const groupsHtml = (data.groups || []).map((group) => {
    const cols = Array.isArray(group.columns)
      ? group.columns
      : [];

    const rawItems = Array.isArray(group.items)
      ? group.items
      : [];

    rawItemsCount += rawItems.length;

    let groupTotal = 0;
    let groupDone = 0;

    const headerCols = cols.map((col) => `
      <th style="
        text-align:center;
        padding:8px 6px;
        font-size:12px;
        position:sticky;
        top:0;
        background:var(--surface-2);
      ">${escapeAttr(col)}</th>
    `).join("");

    let lastWeek = "";

    const rowsHtml = rawItems
      .filter((item) => {
        if (!item || typeof item !== "object") return false;

        const titleText = String(
          item.title || item.label || item.name || ""
        );

        if (query && !titleText.toLowerCase().includes(query)) {
          return false;
        }

        const statuses = cols.map(
          (col) => Boolean(progress[`${item.id}__${col}`])
        );

        const allDone =
          cols.length > 0 && statuses.every(Boolean);

        if (filterMode === "incomplete" && allDone) {
          return false;
        }

        if (filterMode === "missing_qcm") {
          const qcmCols = cols.filter((col) => /qcm/i.test(col));

          if (
            qcmCols.length &&
            qcmCols.every(
              (col) => Boolean(progress[`${item.id}__${col}`])
            )
          ) {
            return false;
          }
        }

        return true;
      })
      .map((item) => {
        const titleText =
          item.title || item.label || item.name || "Sans titre";

        const weekRow =
          item.week && item.week !== lastWeek
            ? `
              <tr>
                <td
                  colspan="${cols.length + 1}"
                  class="sommaire-week-cell">
                  ${escapeAttr(item.week)}
                </td>
              </tr>
            `
            : "";

        lastWeek = item.week;

        const checksHtml = cols.map((col) => {
          const key = `${item.id}__${col}`;
          const checked = Boolean(progress[key]);

          totalChecks++;
          groupTotal++;

          if (checked) {
            doneChecks++;
            groupDone++;
          }

          return `
            <td style="
              text-align:center;
              padding:7px 5px;
              border-bottom:1px solid var(--border);
            ">
              <input
                type="checkbox"
                class="sommaire-check"
                aria-label="${escapeAttr(titleText)} — ${escapeAttr(col)}"
                ${checked ? "checked" : ""}
                onchange="toggleSommaireCheck(
                  '${escapeJsArg(item.id)}',
                  '${escapeJsArg(col)}'
                )"
              />
            </td>
          `;
        }).join("");

        return `
          ${weekRow}
          <tr>
            <td class="sommaire-title-cell">
              ${escapeAttr(titleText)}
            </td>
            ${checksHtml}
          </tr>
        `;
      }).join("");

    const groupPct = groupTotal
      ? Math.round((groupDone / groupTotal) * 100)
      : 0;

    return `
      <section class="panel" style="
        padding:0;
        overflow:hidden;
        margin-bottom:16px;
      ">
        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:10px 14px;
          background:var(--surface-2);
          border-bottom:1px solid var(--border);
          gap:8px;
          flex-wrap:wrap;
        ">
          <h4 style="margin:0;font-size:15px;">
            ${escapeAttr(group.label || "Groupe")}
          </h4>
          <span class="badge">
            ${groupDone} / ${groupTotal} (${groupPct}%)
          </span>
        </div>

        <div style="overflow-x:auto;">
          <table class="sommaire-table">
            <thead>
              <tr style="border-bottom:1px solid var(--border);">
                <th style="
                  text-align:left;
                  padding:8px 10px;
                  font-size:12px;
                  position:sticky;
                  top:0;
                  background:var(--surface-2);
                ">Intitulé</th>
                ${headerCols}
              </tr>
            </thead>

            <tbody>
              ${rowsHtml || `
                <tr>
                  <td
                    colspan="${cols.length + 1}"
                    style="
                      padding:14px;
                      text-align:center;
                      color:var(--text-muted);
                    ">
                    Aucun élément selon le filtre actuel.
                  </td>
                </tr>
              `}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }).join("");

  const pct = totalChecks
    ? Math.round((doneChecks / totalChecks) * 100)
    : 0;

  const hasActiveFilter =
    Boolean(query) || filterMode !== "all";

  const filterNotice =
    rawItemsCount > 0 &&
    totalChecks === 0 &&
    hasActiveFilter
      ? `
        <div class="panel" style="
          margin-bottom:14px;
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:10px;
          flex-wrap:wrap;
        ">
          <span>
            Filtre ou recherche actif :
            ${query ? `"${escapeAttr(query)}"` : escapeAttr(filterMode)}
          </span>

          <button
            type="button"
            class="btn-primary-sm"
            onclick="resetSommaireFilters()">
            Réinitialiser les filtres
          </button>
        </div>
      `
      : "";

  container.style.display = "block";

  container.innerHTML = `
    <div class="panel" style="margin-bottom:14px;">
      <div style="
        display:flex;
        justify-content:space-between;
        align-items:center;
        gap:10px;
        flex-wrap:wrap;
      ">
        <h3 style="
          margin:0;
          display:flex;
          align-items:center;
          gap:8px;
        ">
          ${getModuleIconHtml(mod)}
          <span>${escapeAttr(data.title || mod)}</span>
        </h3>

        <span class="badge">
          ${doneChecks} / ${totalChecks} (${pct}%)
        </span>
      </div>

      <div style="
        height:8px;
        background:color-mix(in srgb, var(--border) 70%, var(--surface-2));
        border-radius:99px;
        overflow:hidden;
        margin-top:9px;
      ">
        <div style="
          height:100%;
          width:${pct}%;
          background:linear-gradient(90deg,var(--accent),var(--accent-teal));
          transition:width .32s var(--ease-out);
        "></div>
      </div>

      <div class="sommaire-filter-row">
        <button
          type="button"
          class="${filterMode === "all" ? "btn-primary-sm" : "btn-outline-sm"}"
          onclick="setSommaireFilter('all')">
          Tous
        </button>

        <button
          type="button"
          class="${filterMode === "incomplete" ? "btn-primary-sm" : "btn-outline-sm"}"
          onclick="setSommaireFilter('incomplete')">
          Non terminés
        </button>

        <button
          type="button"
          class="${filterMode === "missing_qcm" ? "btn-primary-sm" : "btn-outline-sm"}"
          onclick="setSommaireFilter('missing_qcm')">
          QCM à compléter
        </button>
      </div>
    </div>

    ${filterNotice}
    ${groupsHtml}
  `;
}

/* ==========================================================================
   Lessons Reader — Select, Remember & Continue Learning
   ========================================================================== */

function selectLesson(lessonId) {
  state.selectedLessonId = String(lessonId);
  saveState();
  renderLessonsView();

  const reader = document.getElementById("lessonReader");

  if (reader) {
    reader.scrollIntoView({
      behavior: window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start"
    });
  }
}

function renderLessonsView() {
  const catalogEl = document.getElementById("lessonsCatalog");
  const readerEl = document.getElementById("lessonReader");

  if (!catalogEl || !readerEl) return;

  const mod = normalizeModuleName(state.selectedModule);

  const list = getLessonsData().filter(
    (lesson) => normalizeModuleName(lesson?.module) === mod
  );

  if (!list.length) {
    state.selectedLessonId = null;
    saveState();

    catalogEl.innerHTML = `
      <div class="empty-state">
        Aucun résumé pour ${escapeAttr(mod)}.
      </div>
    `;

    readerEl.innerHTML = `
      <div class="empty-state">
        Contenu en préparation.
      </div>
    `;

    return;
  }

  let current = list.find(
    (lesson) =>
      String(lesson.id) === String(state.selectedLessonId)
  );

  if (!current) {
    current = list[0];
    state.selectedLessonId = current.id ?? null;
    saveState();
  }

  catalogEl.innerHTML = list.map((lesson, index) => {
    const lessonId = lesson.id ?? `lesson-${index}`;
    const active =
      String(lessonId) === String(state.selectedLessonId);

    return `
      <button
        type="button"
        class="lesson-item ${active ? "active" : ""}"
        aria-current="${active ? "true" : "false"}"
        onclick="selectLesson('${escapeJsArg(lessonId)}')">
        <strong>
          ${escapeAttr(lesson.title || `Cours ${index + 1}`)}
        </strong>
      </button>
    `;
  }).join("");

  const title = current.title || "Cours";
  const content =
    current.content ||
    current.text ||
    current.description ||
    "Contenu en préparation.";

  readerEl.innerHTML = `
    <div class="lesson-reader-content">
      <div class="lesson-reader-heading">
        <span class="badge">${escapeAttr(mod)}</span>
        <h2>${escapeAttr(title)}</h2>
      </div>

      <div class="lesson-content">
        ${content}
      </div>
    </div>
  `;

  observeReveals(readerEl);
}/* ==========================================================================
   QCM BANK — Filtrage, Réponses, Correction, Score & Review
   ========================================================================== */

function scoreQuestion(userChoices, correctAnswers, mode = "improved") {
  const chosen = Array.from(new Set(userChoices || [])).sort();
  const correct = Array.from(new Set(correctAnswers || [])).sort();

  if (!correct.length || !chosen.length) return 0;

  const isExact =
    chosen.length === correct.length &&
    chosen.every((value, index) => value === correct[index]);

  if (mode === "strict") return isExact ? 1 : 0;

  const goodPicked = chosen.filter(
    (value) => correct.includes(value)
  ).length;

  const wrongPicked = chosen.filter(
    (value) => !correct.includes(value)
  ).length;

  if (mode === "simple") {
    return Math.max(
      0,
      Math.min(1, (goodPicked - wrongPicked) / correct.length)
    );
  }

  if (isExact) return 1;

  const penalty = wrongPicked * (0.5 / correct.length);

  return Math.max(
    0,
    Math.min(1, goodPicked / correct.length - penalty)
  );
}

function getFilteredQcmQuestions() {
  const mod = normalizeModuleName(state.selectedModule);
  let list = getFlattenedQuestions(mod);

  if (state.yearFilter && state.yearFilter !== "all") {
    list = list.filter((q) => q.year === state.yearFilter);
  }

  if (state.lessonFilter && state.lessonFilter !== "all") {
    list = list.filter((q) => q.lesson === state.lessonFilter);
  }

  const viewKey = [mod, state.yearFilter, state.lessonFilter, state.questionFilter, state.searchQuery].join("|");
  if (viewKey !== touchedViewKey) {
    touchedViewKey = viewKey;
    qcmPage = 1;
    touchedQuestions.clear();
  }

  if (state.questionFilter === "unanswered") {
    list = list.filter(
      (q) => touchedQuestions.has(q.id) || !(state.answers[q.id] || []).length
    );
  } else if (state.questionFilter === "wrong") {
    list = list.filter(
      (q) => touchedQuestions.has(q.id) || Boolean(state.mistakes[q.id])
    );
  }

  if (state.searchQuery) {
    const search = state.searchQuery;

    list = list.filter((q) => {
      const options = Object.values(q.options || {}).join(" ");

      return `
        ${q.question || ""}
        ${q.lesson || ""}
        ${q.year || ""}
        ${q.session || ""}
        ${options}
      `.toLowerCase().includes(search);
    });
  }

  return list;
}

function setQcmYearFilter(year) {
  qcmPage = 1;
  state.yearFilter = year || "all";
  saveState();
  renderQcmView();
}

function setQcmLessonFilter(lesson) {
  qcmPage = 1;
  state.lessonFilter = lesson || "all";
  saveState();
  renderQcmView();
}

function setQcmFilter(filterVal) {
  qcmPage = 1;
  state.questionFilter = filterVal || "all";
  saveState();
  renderQcmView();
}

function saveQcmResume(questionId) {
  const questions = getFilteredQcmQuestions();
  const index = questions.findIndex((q) => String(q.id) === String(questionId));
  if (index < 0) return;

  state.qcmResume = state.qcmResume || {};
  state.qcmResume[normalizeModuleName(state.selectedModule)] = {
    questionId: String(questionId),
    page: Math.floor(index / QCM_PAGE_SIZE) + 1,
    yearFilter: state.yearFilter || "all",
    lessonFilter: state.lessonFilter || "all",
    questionFilter: state.questionFilter || "all"
  };
  saveState();
}

function resumeQcm() {
  const saved = state.qcmResume?.[normalizeModuleName(state.selectedModule)];
  if (!saved?.questionId) return;

  state.yearFilter = saved.yearFilter || "all";
  state.lessonFilter = saved.lessonFilter || "all";
  state.questionFilter = saved.questionFilter || "all";

  const questions = getFilteredQcmQuestions();
  const index = questions.findIndex((q) => String(q.id) === String(saved.questionId));
  if (index < 0) {
    qcmPage = 1;
    renderQcmView();
    return;
  }

  qcmPage = Math.floor(index / QCM_PAGE_SIZE) + 1;
  renderQcmView();
  requestAnimationFrame(() => {
    document.querySelector(`.qcm-card[data-qid="${CSS.escape(String(saved.questionId))}"]`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function toggleQcmOption(questionId, optionKey, isMulti) {
  saveQcmResume(questionId);
  touchedQuestions.add(questionId);

  const current = Array.isArray(state.answers[questionId])
    ? [...state.answers[questionId]]
    : [];

  if (isMulti) {
    const idx = current.indexOf(optionKey);

    if (idx >= 0) current.splice(idx, 1);
    else current.push(optionKey);

    state.answers[questionId] = current;
  } else {
    state.answers[questionId] = [optionKey];
  }

  saveState();
  renderQcmView(questionId);
}

// questions touched in the current view stay visible even if the filter would now hide them
const touchedQuestions = new Set();
let touchedViewKey = "";

// Keep long question lists readable without changing the underlying question bank.
const QCM_PAGE_SIZE = 20;
let qcmPage = 1;

function changeQcmPage(nextPage) {
  qcmPage = Math.max(1, Number(nextPage) || 1);
  renderQcmView();
}

function isQuestionCorrected(id) {
  return state.qcmCorrected || Boolean(state.correctedQ?.[id]);
}

function updateMistake(q) {
  const correctAns = Array.isArray(q.answers) ? q.answers : [];
  if (!correctAns.length) return;

  const userAns = state.answers[q.id] || [];
  const score = scoreQuestion(userAns, correctAns, state.gradingMode);

  if (userAns.length > 0 && score < 1) {
    // Store only compact review metadata. Question text/options already live in the question bank.
    state.mistakes[q.id] = {
      id: q.id,
      userAnswers: userAns
    };
  } else if (score === 1 && state.mistakes[q.id]) {
    delete state.mistakes[q.id];
  }
}

function correctOneQuestion(questionId) {
  saveQcmResume(questionId);
  const q = getFilteredQcmQuestions().find((item) => String(item.id) === String(questionId));
  if (!q || !(state.answers[q.id] || []).length) return;

  touchedQuestions.add(q.id);
  state.correctedQ = state.correctedQ || {};
  state.correctedQ[q.id] = true;
  updateMistake(q);

  saveState();
  renderDashboard();
  renderQcmView(q.id);
}

function retryOneQuestion(questionId) {
  saveQcmResume(questionId);
  const q = getFilteredQcmQuestions().find((item) => String(item.id) === String(questionId));
  if (!q) return;

  touchedQuestions.add(q.id);
  delete state.answers[q.id];
  delete state.correctedQ?.[q.id];

  saveState();
  renderQcmView(q.id);
}

function correctQcmSeries() {
  const questions = getFilteredQcmQuestions();

  state.qcmCorrected = true;

  questions.forEach(updateMistake);

  saveState();
  renderDashboard();
  renderQcmView();
}

function resetQcmSeries() {
  const questions = getFilteredQcmQuestions();

  for (const q of questions) {
    delete state.answers[q.id];
    delete state.correctedQ?.[q.id];
  }

  state.qcmCorrected = false;

  saveState();
  renderQcmView();
}

// onlyId: redraw just that card (much faster than rebuilding hundreds of cards)
function renderQcmView(onlyId) {
  const listEl = document.getElementById("questionsList");
  if (!listEl) return;

  const mod = normalizeModuleName(state.selectedModule);
  const allModQuestions = getFlattenedQuestions(mod);

  const yearSelect = document.getElementById("yearFilterSelect");

  if (yearSelect && onlyId === undefined) {
    const years = Array.from(
      new Set(
        allModQuestions
          .map((q) => q.year)
          .filter(Boolean)
      )
    ).sort().reverse();

    yearSelect.innerHTML =
      `<option value="all" ${state.yearFilter === "all" ? "selected" : ""}>Toutes années</option>` +
      years.map((year) => `
        <option
          value="${escapeAttr(year)}"
          ${state.yearFilter === year ? "selected" : ""}>
          ${escapeAttr(year)}
        </option>
      `).join("");
  }

  const lessonSelect =
    document.getElementById("examSelect") ||
    document.getElementById("lessonFilterSelect");

  if (lessonSelect && onlyId === undefined) {
    const lessons = Array.from(
      new Set(
        allModQuestions
          .map((q) => q.lesson)
          .filter(Boolean)
      )
    );

    lessonSelect.innerHTML =
      `<option value="all" ${state.lessonFilter === "all" ? "selected" : ""}>Tous les cours</option>` +
      lessons.map((lesson) => `
        <option
          value="${escapeAttr(lesson)}"
          ${state.lessonFilter === lesson ? "selected" : ""}>
          ${escapeAttr(lesson)}
        </option>
      `).join("");
  }

  const questions = getFilteredQcmQuestions();

  const answeredCount = questions.filter(
    (q) => (state.answers[q.id] || []).length > 0
  ).length;

  let totalScore = 0;

  totalScore = questions
    .filter((q) => isQuestionCorrected(q.id))
    .reduce(
      (sum, q) =>
        sum + scoreQuestion(
          state.answers[q.id] || [],
          q.answers || [],
          state.gradingMode
        ),
      0
    );

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(value);
  };

  setText("answeredCount", answeredCount);
  setText("totalQuestionsCount", questions.length);

  setText(
    "scoreDisplay",
    `${totalScore.toFixed(2).replace(/\.00$/, "")} / ${questions.length}`
  );

  setText(
    "qcmProgressPill",
    `Répondu : ${answeredCount} / ${questions.length}`
  );

  setText(
    "qcmLiveScorePill",
    `Score : ${totalScore.toFixed(2).replace(/\.00$/, "")} / ${questions.length}`
  );

  const scoreCard = document.getElementById("finalScoreCard");

  if (scoreCard) {
    scoreCard.style.display =
      state.qcmCorrected && questions.length
        ? "flex"
        : "none";

    const sur20 = questions.length
      ? ((totalScore / questions.length) * 20).toFixed(2)
      : "0.00";

    setText("finalScoreValue", `${sur20} / 20`);

    setText(
      "finalScoreDesc",
      `${totalScore.toFixed(2).replace(/\.00$/, "")} / ${questions.length} (${GRADING_META[state.gradingMode]?.label || ""})`
    );
  }

  if (!questions.length) {
    listEl.innerHTML = `
      <div class="empty-state">
        <h3>Aucune série QCM pour ${escapeAttr(mod)}</h3>
      </div>
    `;
    return;
  }

  const savedResume = state.qcmResume?.[mod];

  const pageCount = Math.max(1, Math.ceil(questions.length / QCM_PAGE_SIZE));
  qcmPage = Math.min(Math.max(1, qcmPage), pageCount);
  const pageStart = (qcmPage - 1) * QCM_PAGE_SIZE;
  const visibleQuestions = questions.slice(pageStart, pageStart + QCM_PAGE_SIZE);

  const paginationHtml = pageCount > 1 ? `
    <nav class="qcm-pagination" aria-label="Navigation des questions"
      style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:14px 0;padding:10px;border:1px solid var(--border);border-radius:12px;">
      <button type="button" class="btn-outline-sm" onclick="changeQcmPage(${qcmPage - 1})"
        ${qcmPage === 1 ? "disabled" : ""}>Précédent</button>
      <span style="font-size:13px;color:var(--text-muted);text-align:center;">
        Page <strong>${qcmPage}</strong> / ${pageCount}
        · Questions ${pageStart + 1}–${Math.min(pageStart + QCM_PAGE_SIZE, questions.length)} sur ${questions.length}
      </span>
      <button type="button" class="btn-outline-sm" onclick="changeQcmPage(${qcmPage + 1})"
        ${qcmPage === pageCount ? "disabled" : ""}>Suivant</button>
    </nav>
  ` : "";

  const cardHtml = (q, idx) => {
    const userAns = Array.isArray(state.answers[q.id])
      ? state.answers[q.id]
      : [];

    const correctAns = Array.isArray(q.answers)
      ? q.answers
      : [];

    const corrected = isQuestionCorrected(q.id);

    const score = corrected
      ? scoreQuestion(userAns, correctAns, state.gradingMode)
      : null;

    const optionsHtml = Object.entries(q.options || {})
      .map(([key, optionText]) => {
        const checked = userAns.includes(key);
        const isCorrect = correctAns.includes(key);

        let stateClass = "";

        if (corrected) {
          if (isCorrect) stateClass = "option-correct";
          else if (checked && !isCorrect) stateClass = "option-wrong";
        }

        const inputType = q.multi ? "checkbox" : "radio";

        return `
          <label class="
            qcm-option
            ${checked ? "selected" : ""}
            ${stateClass}
          " style="
            display:flex;
            align-items:flex-start;
            gap:8px;
            padding:8px 10px;
            border:1px solid var(--border);
            border-radius:8px;
            margin-top:6px;
            cursor:pointer;
          ">
            <input
              type="${inputType}"
              name="q-${escapeAttr(q.id)}"
              value="${escapeAttr(key)}"
              ${checked ? "checked" : ""}
              ${corrected ? "disabled" : ""}
              onchange="toggleQcmOption(
                '${escapeJsArg(q.id)}',
                '${escapeJsArg(key)}',
                ${q.multi}
              )"
            />

            <span>
              <strong>${escapeAttr(key)})</strong>
              ${escapeAttr(optionText)}
            </span>
          </label>
        `;
      }).join("");

    const badge = corrected
      ? `
        <span class="badge" style="margin-left:auto;">
          ${score.toFixed(2).replace(/\.00$/, "")} / 1
        </span>
      `
      : "";

    return `
      <article
        class="qcm-card panel mq-reveal"
        data-qid="${escapeAttr(q.id)}"
        style="animation-delay:${Math.min(idx * 18, 240)}ms;">

        <div style="
          display:flex;
          flex-wrap:wrap;
          gap:8px;
          align-items:center;
          font-size:12px;
          color:var(--text-muted);
          margin-bottom:6px;
        ">
          <span><strong>Q${idx + 1}</strong></span>
          <span>• ${escapeAttr(q.year)} ${escapeAttr(q.session || "")}</span>
          <span>• ${escapeAttr(q.lesson || "")}</span>
          ${q.multi ? `<span>• Choix multiples</span>` : ""}
          ${badge}
        </div>

        <p style="margin:6px 0 8px;font-weight:600;">
          ${escapeAttr(q.question)}
        </p>

        <div class="qcm-options">
          ${optionsHtml}
        </div>

        ${
          corrected
            ? `
              <div style="
                margin-top:8px;
                font-size:13px;
                color:var(--text-muted);
              ">
                ${
                  correctAns.length
                    ? `Corrigé : <strong>${escapeAttr(correctAns.join(", "))}</strong>`
                    : `<strong>Corrigé non disponible</strong>`
                }
              </div>
            `
            : ""
        }

        ${
          state.qcmCorrected
            ? ""
            : `
              <div style="display:flex;justify-content:flex-end;margin-top:10px;">
                ${
                  corrected
                    ? `<button type="button" class="btn-outline-sm"
                         onclick="retryOneQuestion('${escapeJsArg(q.id)}')">Refaire</button>`
                    : `<button type="button" class="btn-primary-sm"
                         ${userAns.length ? "" : 'disabled style="opacity:.45;cursor:default;"'}
                         onclick="correctOneQuestion('${escapeJsArg(q.id)}')">Corriger</button>`
                }
              </div>
            `
        }
      </article>
    `;
  };

  if (onlyId !== undefined) {
    const idx = questions.findIndex((q) => String(q.id) === String(onlyId));
    const card = Array.from(listEl.querySelectorAll(".qcm-card"))
      .find((el) => el.dataset.qid === String(onlyId));

    if (idx >= 0 && card) {
      const box = document.createElement("div");
      box.innerHTML = cardHtml(questions[idx], idx);
      const fresh = box.firstElementChild;
      fresh.classList.remove("mq-reveal");
      fresh.style.animation = "none";
      card.replaceWith(fresh);
      return;
    }
  }

  const hasResume = Boolean(savedResume?.questionId);
  const resumeBar = hasResume ? `
    <div class="qcm-resume-bar" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 14px;padding:12px;border:1px solid var(--border);border-radius:12px;">
      <span style="font-size:13px;color:var(--text-muted);">لديك مراجعة سابقة في هذه المادة</span>
      <button type="button" class="btn-primary-sm" onclick="resumeQcm()">كمّل من وين حبست</button>
    </div>
  ` : "";

  listEl.innerHTML =
    resumeBar +
    paginationHtml +
    visibleQuestions.map((q, index) => cardHtml(q, pageStart + index)).join("") +
    paginationHtml;

  observeReveals(listEl);
}

/* ==========================================================================
   Mind Maps — Selection, Display & Zoom
   ========================================================================== */

function getMindMapIdentifier(map, index) {
  return String(map?.id ?? `mindmap-${index}`);
}

function selectMindMap(mapId) {
  state.selectedMindMapId = String(mapId);
  saveState();
  renderMindMapsView();
}

function zoomMindMap(direction) {
  const current = Number(state.mindMapZoom) || 1;

  state.mindMapZoom = Math.min(
    2.5,
    Math.max(0.5, current + Number(direction || 0.1))
  );

  state.mindMapZoom = Math.round(state.mindMapZoom * 100) / 100;

  saveState();
  applyMindMapZoom();
}

function resetMindMapZoom() {
  state.mindMapZoom = 1;
  saveState();
  applyMindMapZoom();
}

function applyMindMapZoom() {
  const canvas = document.getElementById("mindMapCanvas");
  if (!canvas) return;

  const content = canvas.querySelector(".mq-mindmap-zoom-content");

  if (content) {
    content.style.transform = `scale(${state.mindMapZoom || 1})`;
    content.style.transformOrigin = "top center";
  }

  const label = document.getElementById("mindMapZoomLabel");

  if (label) {
    label.textContent =
      `${Math.round((state.mindMapZoom || 1) * 100)}%`;
  }
}

function renderMindMapsView() {
  const mod = normalizeModuleName(state.selectedModule);
  const availableMaps = getMindMapsData().filter((map) => normalizeModuleName(map?.module) === mod);
  if (!availableMaps.length) {
    const canvas = document.getElementById('mindMapCanvas');
    const select = document.getElementById('mindMapSelect');
    if (select) select.innerHTML = '<option value="">قريباً</option>';
    if (canvas) canvas.innerHTML = `
      <div class="empty-state">
        <h3>Mind Maps — ${escapeAttr(mod)}</h3>
        <p class="module-coming-soon">قريباً</p>
        <p>Les cartes mentales de ce module seront ajoutées progressivement.</p>
      </div>
    `;
    return;
  }
  if (typeof window.renderProfessionalMindMapsView === "function") {
    window.renderProfessionalMindMapsView(getMindMapsData().filter((map) => normalizeModuleName(map?.module) === normalizeModuleName(state.selectedModule)), normalizeModuleName(state.selectedModule), state, saveState);
    return;
  }
  const canvasEl = document.getElementById("mindMapCanvas");
  if (!canvasEl) return;

  const mod = normalizeModuleName(state.selectedModule);

  const maps = getMindMapsData().filter(
    (map) => normalizeModuleName(map?.module) === mod
  );

  const selectEl = document.getElementById("mindMapSelect");

  if (!maps.length) {
    if (selectEl) {
      selectEl.innerHTML = `<option value="">Aucune Mind Map</option>`;
    }

    canvasEl.innerHTML = `
      <div class="empty-state">
        <h3>Aucune Mind Map pour ${escapeAttr(mod)}</h3>
        <p>Les cartes mentales de ce module seront affichées ici dès leur ajout.</p>
      </div>
    `;

    return;
  }

  let currentIndex = maps.findIndex(
    (map, index) =>
      getMindMapIdentifier(map, index) ===
      String(state.selectedMindMapId)
  );

  if (currentIndex < 0) {
    currentIndex = 0;
    state.selectedMindMapId =
      getMindMapIdentifier(maps[0], 0);
    saveState();
  }

  const current = maps[currentIndex];

  if (selectEl) {
    selectEl.innerHTML = maps.map((map, index) => {
      const id = getMindMapIdentifier(map, index);
      const title = map.title || map.name || `Mind Map ${index + 1}`;

      return `
        <option
          value="${escapeAttr(id)}"
          ${id === String(state.selectedMindMapId) ? "selected" : ""}>
          ${escapeAttr(title)}
        </option>
      `;
    }).join("");
  }

  const title = current.title || current.name || "Mind Map";

  const imageUrl =
    current.image ||
    current.src ||
    current.url ||
    current.imageUrl ||
    "";

  let contentHtml = "";

  if (imageUrl && typeof imageUrl === "string") {
    const safeUrl = escapeAttr(imageUrl);

    contentHtml = `
      <img
        src="${safeUrl}"
        alt="${escapeAttr(title)}"
        loading="lazy"
        style="
          display:block;
          max-width:100%;
          height:auto;
          margin:0 auto;
          border-radius:14px;
        "
      />
    `;
  } else if (current.content || current.description) {
    contentHtml = `
      <div class="mq-mindmap-text">
        ${current.content || escapeAttr(current.description || "")}
      </div>
    `;
  } else if (Array.isArray(current.branches) && current.branches.length) {
    const centerLabel = current.center || title;
    const branchesHtml = current.branches.map((branch, index) => {
      const bTitle = branch?.title || branch?.label || `Branche ${index + 1}`;
      const bItems = Array.isArray(branch?.items) ? branch.items : [];
      return `
        <article class="mq-mindmap-branch">
          <h4>${escapeAttr(bTitle)}</h4>
          ${
            bItems.length
              ? `<ul>${bItems.map((it) => `<li>${escapeAttr(it)}</li>`).join("")}</ul>`
              : ""
          }
        </article>
      `;
    }).join("");

    contentHtml = `
      <div class="mq-mindmap-hub">
        <div class="mq-mindmap-center">${escapeAttr(centerLabel)}</div>
        <div class="mq-mindmap-grid">${branchesHtml}</div>
      </div>
    `;
  } else if (Array.isArray(current.nodes) && current.nodes.length) {
    contentHtml = `
      <div class="mq-mindmap-nodes">
        ${current.nodes.map((node, index) => {
          const nodeTitle =
            typeof node === "string"
              ? node
              : node.title || node.label || node.name || `Élément ${index + 1}`;

          const nodeDescription =
            typeof node === "object"
              ? node.description || node.content || ""
              : "";

          return `
            <article class="panel" style="margin:10px 0;">
              <h4>${escapeAttr(nodeTitle)}</h4>
              ${
                nodeDescription
                  ? `<p>${escapeAttr(nodeDescription)}</p>`
                  : ""
              }
            </article>
          `;
        }).join("")}
      </div>
    `;
  } else {
    contentHtml = `
      <div class="empty-state">
        <h3>Contenu indisponible</h3>
        <p>Cette Mind Map ne contient pas encore d'image ou de contenu affichable.</p>
      </div>
    `;
  }

  canvasEl.innerHTML = `
    <div style="
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      flex-wrap:wrap;
      margin-bottom:14px;
    ">
      <h3 style="margin:0;">${escapeAttr(title)}</h3>
    </div>

    <div style="
      overflow:auto;
      max-width:100%;
      padding:12px;
      border-radius:14px;
    ">
      <div
        class="mq-mindmap-zoom-content"
        style="
          transform:scale(${state.mindMapZoom || 1});
          transform-origin:top center;
          transition:transform .2s ease;
          min-width:min-content;
        ">
        ${contentHtml}
      </div>
    </div>
  `;

  applyMindMapZoom();
}

function renderCasesView() {
  const box = document.getElementById("casesContent");
  if (!box) return;
  const mod = normalizeModuleName(state.selectedModule);
  const items = (window.MOON_Q_DATA?.cases || []).filter(item =>
    normalizeModuleName(item?.module) === mod
  );
  if (!items.length) {
    box.innerHTML = '<div class="empty-state"><h3>Cas cliniques — ' + escapeAttr(mod) + '</h3><p class="module-coming-soon">قريباً</p><p>Les cas cliniques de ce module seront ajoutés progressivement.</p></div>';
    return;
  }
  const groups = new Map();
  items.forEach(item => {
    const key = item.catId || item.catTitle || "Divers";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });
  box.innerHTML = '<div class="panel" style="margin-bottom:14px;"><h3>Cas cliniques — ' + escapeAttr(mod) + '</h3><p style="color:var(--text-muted);">Lis le scénario, réponds aux questions, puis affiche le corrigé raisonné.</p></div>' +
    Array.from(groups.values()).map(group =>
      '<section class="panel" style="margin:0 0 16px;"><h3>' + escapeAttr(group[0].catTitle || "Cas clinique") + '</h3>' +
      group.map((item, index) =>
        '<article class="panel" style="margin:12px 0;padding:14px;"><h4>Cas ' + (index + 1) + ' — ' + escapeAttr(item.title) + '</h4>' +
        '<p style="line-height:1.7;"><strong>Présentation :</strong> ' + escapeAttr(item.scenario) + '</p>' +
        '<h5>Questions</h5><ol style="padding-left:22px;line-height:1.7;">' + (item.questions || []).map(q => '<li>' + escapeAttr(q) + '</li>').join("") + '</ol>' +
        '<details style="margin-top:12px;border-top:1px solid var(--border);padding-top:12px;"><summary style="cursor:pointer;font-weight:700;color:var(--accent);">Afficher le corrigé raisonné</summary><ol style="padding-left:22px;line-height:1.75;margin-top:12px;">' + (item.correction || []).map(answer => '<li style="margin-bottom:8px;">' + escapeAttr(answer) + '</li>').join("") + '</ol></details></article>'
      ).join("") + '</section>'
    ).join("") +
    '<p style="font-size:12px;color:var(--text-muted);">Support pédagogique : les décisions réelles dépendent de l’évaluation clinique, des recommandations actualisées et des protocoles locaux.</p>';
}

/* ==========================================================================
   CAT (ECOS)
   ========================================================================== */

function getModuleCatItems() {
  const mod = normalizeModuleName(state.selectedModule);

  const items = getCatData().filter(
    (cat) => normalizeModuleName(cat?.module) === mod
  );

  const query = state.searchQuery || "";

  if (!query) return items;

  return items.filter((cat) => {
    const stepsText = (cat.steps || [])
      .map((step) =>
        `${step.label || ""} ${(step.points || []).join(" ")}`
      )
      .join(" ");

    return `
      ${cat.title || ""}
      ${cat.redFlags || ""}
      ${cat.rawText || ""}
      ${stepsText}
    `.toLowerCase().includes(query);
  });
}

function selectCatItem(catId) {
  state.selectedCatId = catId;

  saveState();
  renderCatView();

  document.querySelector(".cat-pdf-sheet")?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function jumpToCatStep(stepIndex) {
  document.getElementById(`cat-sec-${stepIndex}`)?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function formatCatPointHtml(text) {
  return escapeAttr(text).replace(
    /\b(Ou\s*:|NB\s*:|Attention\s*:|Conseils?\s*:|Indications?\s*:|Contre-indications?\s*:)/gi,
    '<span class="cat-inline-label">$1</span>'
  );
}

function renderCatView() {
  const selectEl = document.getElementById("catSelect");
  const contentEl = document.getElementById("catContent");

  if (!contentEl) return;

  const modName = normalizeModuleName(state.selectedModule);
  const modFlags = getModuleRedFlags(modName);

  const flagsBanner = modFlags
    ? `
      <div class="cat-pdf-alert" style="margin-bottom:12px;">
        <strong>Red Flags (${escapeAttr(modName)}) :</strong>
        ${escapeAttr(modFlags)}
      </div>
    `
    : "";

  const items = getModuleCatItems();

  if (selectEl) selectEl.style.display = items.length ? "" : "none";

  if (!items.length) {
    if (selectEl) {
      selectEl.innerHTML = `<option value="">Aucune fiche CAT</option>`;
    }

    contentEl.innerHTML = `
      ${flagsBanner}
      <div class="empty-state">
        <h3>Fiches CAT (ECOS) ${escapeAttr(modName)} bientôt disponibles</h3>
        <button type="button" class="btn-primary-sm" onclick="switchModuleSection('qcm')">
          S’entraîner avec les QCM
        </button>
      </div>
    `;

    return;
  }

  const current =
    items.find(
      (cat) => String(cat.id) === String(state.selectedCatId)
    ) || items[0];

  state.selectedCatId = current.id;

  if (selectEl) {
    selectEl.innerHTML = items.map((cat, index) => `
      <option
        value="${escapeAttr(cat.id)}"
        ${cat.id === current.id ? "selected" : ""}>
        ${index + 1}. ${escapeAttr(cat.title || cat.id)}
      </option>
    `).join("");
  }

  const steps = Array.isArray(current.steps)
    ? current.steps
    : [];

  const tocHtml = steps.length > 1
    ? `
      <nav class="cat-pdf-toc" aria-label="Sommaire">
        ${steps.map((step, index) => `
          <button
            type="button"
            class="cat-pdf-toc-link"
            onclick="jumpToCatStep(${index})">
            ${escapeAttr(step.label || `Partie ${index + 1}`)}
          </button>
        `).join("")}
      </nav>
    `
    : "";

  const sectionsHtml = steps.map((step, index) => {
    const points = Array.isArray(step.points)
      ? step.points
      : [];

    const linesHtml = points.map((point) => `
      <p class="cat-pdf-line">
        ${formatCatPointHtml(point)}
      </p>
    `).join("");

    return `
      <section
        id="cat-sec-${index}"
        class="cat-pdf-section">

        <h4 class="cat-pdf-h4">
          ${escapeAttr(step.label || `Partie ${index + 1}`)}
        </h4>

        <div class="cat-pdf-lines">
          ${linesHtml}
        </div>
      </section>
    `;
  }).join("");

  const redFlagsHtml = current.redFlags
    ? `
      <div class="cat-pdf-alert">
        <strong>Repères / Urgence :</strong>
        ${escapeAttr(current.redFlags)}
      </div>
    `
    : "";

  const rawTextHtml = current.rawText
    ? `
      <details class="cat-pdf-raw">
        <summary>Texte brut original (PDF)</summary>
        <pre class="cat-pdf-pre">${escapeAttr(current.rawText)}</pre>
      </details>
    `
    : "";

  const idx = items.findIndex(
    (cat) => cat.id === current.id
  );

  const prev = idx > 0 ? items[idx - 1] : null;
  const next = idx < items.length - 1 ? items[idx + 1] : null;

  contentEl.innerHTML = `
    ${flagsBanner}

    <article class="cat-pdf-sheet">
      <header class="cat-pdf-header">
        <div class="cat-pdf-meta">
          <span class="cat-pdf-module">
            ${getModuleIconHtml(modName)}
            ${escapeAttr(modName)}
          </span>

          <div style="display:flex;gap:8px;align-items:center;">
            <span>Fiche ${idx + 1} / ${items.length}</span>

            <button
              type="button"
              class="btn-outline-sm"
              onclick="toggleFocusMode()">
              Focus
            </button>
          </div>
        </div>

        <h3 class="cat-pdf-title">
          ${escapeAttr(current.title || "")}
        </h3>

        ${
          current.context
            ? `<p class="cat-pdf-subtitle">${escapeAttr(current.context)}</p>`
            : ""
        }
      </header>

      ${tocHtml}
      ${redFlagsHtml}

      <div class="cat-pdf-body">
        ${sectionsHtml}
      </div>

      ${rawTextHtml}

      <footer class="cat-pdf-footer">
        ${
          prev
            ? `
              <button
                type="button"
                class="btn-outline-sm"
                onclick="selectCatItem('${escapeJsArg(prev.id)}')">
                ← ${escapeAttr(prev.title)}
              </button>
            `
            : "<span></span>"
        }

        ${
          next
            ? `
              <button
                type="button"
                class="btn-primary-sm"
                onclick="selectCatItem('${escapeJsArg(next.id)}')">
                ${escapeAttr(next.title)} →
              </button>
            `
            : "<span></span>"
        }
      </footer>
    </article>
  `;
}

/* ==========================================================================
   Review & Simulation
   ========================================================================== */

function renderReviewView() {
  const el = document.getElementById("reviewList");
  if (!el) return;

  const questionById = new Map(getFlattenedQuestions().map((q) => [String(q.id), q]));
  const mistakes = Object.values(state.mistakes || {}).map((mistake) => {
    const question = questionById.get(String(mistake?.id || ""));
    return question ? { ...question, ...mistake } : mistake;
  });

  if (!mistakes.length) {
    el.innerHTML = `
      <div class="empty-state">
        Aucune question enregistrée pour le moment.
      </div>
    `;
    return;
  }

  el.innerHTML = mistakes.map((mistake, index) => {
    const userAnswers = Array.isArray(mistake.userAnswers) ? mistake.userAnswers : [];
    const correctAnswers = Array.isArray(mistake.answers) ? mistake.answers : [];
    const optionsHtml = Object.entries(mistake.options || {}).map(([key, value]) => {
      const isCorrect = correctAnswers.includes(key);
      const isUserAnswer = userAnswers.includes(key);
      const style = isCorrect
        ? "border-color:var(--success);background:rgba(34,197,94,.08);"
        : isUserAnswer
          ? "border-color:var(--danger);background:rgba(239,68,68,.08);"
          : "border-color:var(--border);";
      const marker = isCorrect ? "✓ Réponse correcte" : isUserAnswer ? "✕ Votre réponse" : "";
      return `
        <div style="display:flex;align-items:flex-start;gap:8px;padding:9px 10px;margin-top:6px;border:1px solid;border-radius:9px;${style}">
          <strong>${escapeAttr(key)})</strong>
          <span style="flex:1;">${escapeAttr(value)}</span>
          ${marker ? `<small style="font-weight:600;white-space:nowrap;">${marker}</small>` : ""}
        </div>
      `;
    }).join("");

    return `
      <article class="qcm-card panel mq-reveal">
        <div style="font-size:12px;color:var(--text-muted);margin-bottom:6px;">
          #${index + 1}
          • ${escapeAttr(mistake.module || "")}
          • ${escapeAttr(mistake.year || "")}
          • ${escapeAttr(mistake.lesson || "")}
        </div>
        <p style="margin:6px 0 10px;font-weight:600;">
          ${escapeAttr(mistake.question || "Question indisponible dans la banque actuelle.")}
        </p>
        <div style="font-size:13px;">
          ${optionsHtml || "<p>Les choix de réponse ne sont pas disponibles.</p>"}
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:12px;">
          <button type="button" class="btn-primary-sm"
            onclick="retryMistakeQuestion('${escapeJsArg(mistake.id)}','${escapeJsArg(mistake.module || state.selectedModule)}')">
            Réessayer la question
          </button>
        </div>
      </article>
    `;
  }).join("");

  observeReveals(el);
}

function retryMistakeQuestion(questionId, moduleName) {
  const mod = normalizeModuleName(moduleName);
  state.selectedModule = ALL_MODULES.includes(mod) ? mod : state.selectedModule;
  state.yearFilter = "all";
  state.lessonFilter = "all";
  state.questionFilter = "all";
  state.qcmCorrected = false;

  const questions = getFilteredQcmQuestions();
  const index = questions.findIndex((q) => String(q.id) === String(questionId));
  if (index < 0) return;

  delete state.answers[questionId];
  delete state.correctedQ?.[questionId];
  touchedQuestions.add(questions[index].id);

  qcmPage = Math.floor(index / QCM_PAGE_SIZE) + 1;
  state.qcmResume = state.qcmResume || {};
  state.qcmResume[state.selectedModule] = {
    questionId: String(questionId),
    page: qcmPage,
    yearFilter: "all",
    lessonFilter: "all",
    questionFilter: "all"
  };

  saveState();
  navigateTo("lessons");
  state.section = "qcm";
  switchModuleSection("qcm");
  requestAnimationFrame(() => {
    document.querySelector(`.qcm-card[data-qid="${CSS.escape(String(questionId))}"]`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function clearSavedMistakes() {
  state.mistakes = {};

  saveState();
  renderReviewView();
  renderDashboard();
}

function renderSimulationView() {
  const container = document.getElementById("simulationContainer");

  if (!container) return;

  const countdown = getExamCountdown(state.selectedModule);

  if (!countdown.isUnlocked) {
    container.innerHTML = `
      <div class="sim-locked-card">
        <span class="badge">🔒 Verrouillé</span>
        <h2>Simulation d'examen</h2>
        <p>
          La simulation sera disponible dans les 14 derniers jours
          avant la date prévue de l'examen.
        </p>
      </div>
    `;

    return;
  }

  container.innerHTML = `
    <div class="sim-locked-card">
      <span class="badge">Disponible</span>
      <h2>Simulation d'examen</h2>
      <p>La période de simulation est ouverte.</p>
      <p>
        Banque de questions :
        ${getFlattenedQuestions(state.selectedModule).length}
      </p>
      <button
        type="button"
        class="btn-primary-sm"
        onclick="openModule('${escapeJsArg(state.selectedModule)}','qcm')">
        Commencer la révision QCM
      </button>
    </div>
  `;
}

/* ==========================================================================
   Unified Motion Helpers
   ========================================================================== */

function ensureScrollProgressBar() {
  if (document.getElementById("mqScrollProgress")) return;

  const bar = document.createElement("div");

  bar.id = "mqScrollProgress";
  bar.setAttribute("aria-hidden", "true");

  bar.style.cssText =
    "position:fixed;top:0;left:0;height:2px;width:0;z-index:60;pointer-events:none;" +
    "background:linear-gradient(90deg,var(--accent),var(--accent-teal));" +
    "transition:width 80ms linear;";

  document.body.appendChild(bar);
}

function updateScrollProgress() {
  const bar = document.getElementById("mqScrollProgress");
  if (!bar) return;

  const doc = document.documentElement;

  const max = Math.max(
    1,
    doc.scrollHeight - doc.clientHeight
  );

  const pct = Math.min(
    100,
    Math.max(0, (window.scrollY / max) * 100)
  );

  bar.style.width = `${pct}%`;
}

function observeReveals(root = document) {
  const targets = root.querySelectorAll(".mq-reveal");

  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -24px 0px"
    }
  );

  targets.forEach((el) => io.observe(el));
}

function initDesktopSpotlight() {
  if (
    !window.matchMedia ||
    !window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    return;
  }

  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(
      ".stat-card, .panel, .qcm-card"
    );

    if (!card) return;

    const rect = card.getBoundingClientRect();

    card.style.setProperty(
      "--mx",
      `${((e.clientX - rect.left) / rect.width) * 100}%`
    );

    card.style.setProperty(
      "--my",
      `${((e.clientY - rect.top) / rect.height) * 100}%`
    );
  }, { passive: true });
}

/* ==========================================================================
   Global Functions
   ========================================================================== */

window.registerMoonQBatch = registerMoonQBatch;
window.navigateTo = navigateTo;
window.openModule = openModule;
window.switchModuleSection = switchModuleSection;

window.setSearchQuery = setSearchQuery;
window.changeGradingMode = changeGradingMode;

window.toggleTheme = toggleTheme;
window.openQuickHelp = openQuickHelp;
window.closeQuickHelp = closeQuickHelp;

window.selectLesson = selectLesson;

window.selectMindMap = selectMindMap;
window.zoomMindMap = zoomMindMap;
window.resetMindMapZoom = resetMindMapZoom;

window.selectCatItem = selectCatItem;
window.jumpToCatStep = jumpToCatStep;

window.clearSavedMistakes = clearSavedMistakes;

window.resumeQcm = resumeQcm;
window.changeQcmPage = changeQcmPage;
window.toggleQcmOption = toggleQcmOption;
window.correctQcmSeries = correctQcmSeries;
window.correctOneQuestion = correctOneQuestion;
window.retryOneQuestion = retryOneQuestion;
window.gradeCurrentExam = correctQcmSeries;
window.resetQcmSeries = resetQcmSeries;
window.resetCurrentExam = resetQcmSeries;

window.setQcmYearFilter = setQcmYearFilter;
window.setYearFilter = setQcmYearFilter;

window.setQcmLessonFilter = setQcmLessonFilter;
window.selectExam = setQcmLessonFilter;

window.setQcmFilter = setQcmFilter;
window.setQuestionFilter = setQcmFilter;

window.setSommaireFilter = setSommaireFilter;
window.resetSommaireFilters = resetSommaireFilters;

window.renderQcmView = renderQcmView;
window.renderDashboard = renderDashboard;

window.toggleSommaireCheck = toggleSommaireCheck;
window.renderSommaireView = renderSommaireView;
window.selectSommaireModule = selectSommaireModule;
window.renderSommaireTabView = renderSommaireTabView;

window.openProfileModal = openProfileModal;
window.renderProfileBadge = renderProfileBadge;
window.saveProfileFromModal = saveProfileFromModal;
window.switchUserProfile = switchUserProfile;

window.exportMoonQBackup = exportMoonQBackup;
window.importMoonQBackup = importMoonQBackup;

window.toggleFocusMode = toggleFocusMode;

/* ==========================================================================
   App Initialization
   ========================================================================== */

function bootApp() {
  ensureMedicalBackground();

  let savedTheme = "dark";

  try {
    savedTheme =
      localStorage.getItem(STORAGE_KEYS.theme) || "dark";
  } catch {
    savedTheme = "dark";
  }

  applyTheme(savedTheme);

  ensureScrollProgressBar();
  initDesktopSpotlight();

  window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("mq-focus-mode")) {
      document.body.classList.remove("mq-focus-mode");
      return;
    }
    document.getElementById("helpModal")?.classList.remove("open");
    if (!document.body.classList.contains("auth-locked")) {
      document.getElementById("profileModal")?.classList.remove("open");
    }
  });

  renderModuleChips();
  renderDashboard();
  navigateTo(state.currentView || "dashboard");

  updateScrollProgress();
}

window.addEventListener("load", () => {
  try {
    renderDashboard();

    if (state.currentView === "sommaire") {
      renderSommaireTabView();
    }
  } catch (error) {
    console.error("Moon Q initialization error:", error);
  }
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootApp);
} else {
  bootApp();
}

/* ==========================================================================
   MOON Q — CONTINUE LEARNING
   ========================================================================== */


