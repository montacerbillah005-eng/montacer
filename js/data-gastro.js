/* ==========================================================================
   Moon Q — Gastro-entérologie Dataset (Mind Map)
   File: js/data-gastro.js
   ========================================================================== */

window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [] };
window.MOON_Q_DATA.lessons = Array.isArray(window.MOON_Q_DATA.lessons)
  ? window.MOON_Q_DATA.lessons
  : [];
window.MOON_Q_DATA.exams = Array.isArray(window.MOON_Q_DATA.exams)
  ? window.MOON_Q_DATA.exams
  : [];
window.MOON_Q_DATA.mindMaps = Array.isArray(window.MOON_Q_DATA.mindMaps)
  ? window.MOON_Q_DATA.mindMaps
  : [];

const GASTRO_MINDMAPS_BATCH = [
  {
    id: "gastro-mm-cancer-colorectal-anaux",
    module: "Gastro",
    title: "Tumeurs du Côlon, du Rectum et du Canal Anal",
    center: "Cancers colorectaux & anaux",
    branches: [
      {
        title: "1. Généralités & FDR",
        items: [
          "Algérie : 3,2→11/100k, <60 ans, >90% sporadiques",
          "Séquence adénome-cancer : 80%, >10 ans",
          "FDR : >50 ans, MICI (Crohn/RCH), PAF/Lynch",
          "Moyen : dès 50 ans | Élevé/Très élevé : endoscopie"
        ]
      },
      {
        title: "2. Diagnostic & Clinique",
        items: [
          "Rectorragies, anémie ferriprive, occlusion/perforation",
          "TR et TV obligatoires, OMS, IMC",
          "Coloscopie totale + biopsies (formol 10%)",
          "Polype : taille, siège, sessile/pédiculé, dysplasie"
        ]
      },
      {
        title: "3. TNM & Bilans",
        items: [
          "TNM (8e éd. 2017) : Tis-T4b, N0-N2b, M0-M1b",
          "ACE sérique + TDM TAP (+ contraste iodé)",
          "Bilan pré-thérapeutique : groupage, crase, ECG"
        ]
      },
      {
        title: "4. Traitement Côlon",
        items: [
          "RCP : marge ≥5 cm, mésocôlon, ≥12 ganglions",
          "Urgence : stomie / résection ; Colectomie D/G/totale",
          "Adjuvant : Stade III CAPOX/FOLFOX ; Stade II MSI/dMMR",
          "Métastatique : RAS, BRAF, MMR (Anti-EGFR/VEGF/IT)"
        ]
      },
      {
        title: "5. Rectum",
        items: [
          "Haut (10–15 cm), Moyen (5–10 cm), Bas (0–5 cm)",
          "IRM pelvienne (CRM), écho-endoscopie (T1 vs T2)",
          "Néoadjuvant (25 / 45–50 Gy), TME, AAP vs Watch&Wait"
        ]
      },
      {
        title: "6. Canal Anal",
        items: [
          "<4%, carcinomes épidermoïdes (80%), HPV 16/18",
          "Anuscopie + biopsie, IRM, TEP-FDG, TDM TAP",
          "Radiochimiothérapie (MMC + 5-FU + IMRT) ; AAP si échec"
        ]
      }
    ]
  }
];

const existingGastroMindMapIds = new Set(
  window.MOON_Q_DATA.mindMaps.map((m) => m && m.id)
);
for (const mm of GASTRO_MINDMAPS_BATCH) {
  if (!existingGastroMindMapIds.has(mm.id)) {
    window.MOON_Q_DATA.mindMaps.push(mm);
    existingGastroMindMapIds.add(mm.id);
  }
}

if (typeof window.renderDashboard === "function") {
  window.renderDashboard();
}
if (window.state && window.state.currentView === "lessons") {
  if (window.state.section === "mindmaps" && typeof window.renderMindMapsView === "function") {
    window.renderMindMapsView();
  } else if (window.state.section === "qcm" && typeof window.renderQcmView === "function") {
    window.renderQcmView();
  } else if (typeof window.renderLessonsView === "function") {
    window.renderLessonsView();
  }
}
