/* ==========================================================================
   Moon Q — Pneumologie Sommaire (To-Do List)
   File: js/data-pneumo-sommaire.js
   ========================================================================== */

(function initPneumoSommaire() {
  window.MOON_Q_DATA = window.MOON_Q_DATA || {
    lessons: [],
    exams: [],
    mindMaps: [],
    cat: [],
    sommaire: []
  };

  const PNEUMO_SOMMAIRE = {
    module: "Pneumo",
    title: "Suivi des cours — Pneumologie",
    dates: {
      ecos: "jeudi 03-12-2026",
      examenFinal: "jeudi 10-12-2026"
    },
    groups: [
      {
        id: "pneumo-cours",
        label: "Les cours",
        columns: ["Couche 1", "Qcm 1", "Couche 2", "Qcm 2", "Cat"],
        items: [
          // Semaine 1
          { id: "p-c1", week: "Semaine 1", title: "1. Infections respiratoires aiguës émergentes et prévalentes : Grippes et Covid-19" },
          { id: "p-c2", week: "Semaine 1", title: "2. Abcès du poumon" },
          { id: "p-c3", week: "Semaine 1", title: "3. Infection respiratoire aiguë (généralité) – Pneumonies" },
          { id: "p-c4", week: "Semaine 1", title: "4. Primo-infection pulmonaire" },
          { id: "p-c5", week: "Semaine 1", title: "5. Tuberculose pulmonaire" },
          // Semaine 2
          { id: "p-c6", week: "Semaine 2", title: "6. Tuberculoses extra-pulmonaires" },
          { id: "p-c7", week: "Semaine 2", title: "7. Diagnostic des pleurésies purulentes" },
          { id: "p-c8", week: "Semaine 2", title: "8. DDB" },
          { id: "p-c9", week: "Semaine 2", title: "9. BPCO" },
          { id: "p-c10", week: "Semaine 2", title: "10. Diagnostic des pleurésies à liquide clair et hémorragique" },
          // Semaine 3
          { id: "p-c11", week: "Semaine 3", title: "11. Asthme" },
          { id: "p-c12", week: "Semaine 3", title: "12. Pollution / tabagisme" },
          { id: "p-c13", week: "Semaine 3", title: "13. Kyste hydatique" },
          { id: "p-c14", week: "Semaine 3", title: "14. Cancer bronchique primitif" },
          // Semaine 4
          { id: "p-c15", week: "Semaine 4", title: "15. Sarcoïdose" },
          { id: "p-c16", week: "Semaine 4", title: "16. Pneumothorax" },
          { id: "p-c17", week: "Semaine 4", title: "17. Pneumopathies infiltratives" },
          { id: "p-c18", week: "Semaine 4", title: "18. Emphysème" },
          // Semaine 5
          { id: "p-c19", week: "Semaine 5", title: "19. Embolie pulmonaire" },
          { id: "p-c20", week: "Semaine 5", title: "20. IRC" },
          { id: "p-c21", week: "Semaine 5", title: "21. Tumeurs du médiastin" },
          { id: "p-c22", week: "Semaine 5", title: "22. SAHOS" },
          // Semaine 6
          { id: "p-c23", week: "Semaine 6", title: "23. Pneumoconiose" }
        ]
      },
      {
        id: "pneumo-td",
        label: "Travaux dirigés (TD)",
        columns: ["Couche 1", "Qcm 1", "Couche 2", "Qcm 2"],
        items: [
          { id: "p-td1", week: "Semaine 1", title: "1. Bases d'interprétation radiologique" },
          { id: "p-td2", week: "Semaine 2", title: "2. Syndrome parenchymateux" },
          { id: "p-td3", week: "Semaine 2", title: "3. Syndrome interstitiel (miliaire et fibrose)" },
          { id: "p-td4", week: "Semaine 2", title: "4. Syndrome pleural" },
          { id: "p-td5", week: "Semaine 3", title: "5. Diagnostic microbiologique des infections respiratoires" },
          { id: "p-td6", week: "Semaine 3", title: "6. Syndrome bronchique" },
          { id: "p-td7", week: "Semaine 4", title: "7. EFR de base et pathologique" },
          { id: "p-td8", week: "Semaine 4", title: "8. CAT devant une hémoptysie" },
          { id: "p-td9", week: "Semaine 5", title: "9. Syndrome médiastinal" }
        ]
      },
      {
        id: "pneumo-tp",
        label: "Travaux pratiques (TP)",
        columns: ["Couche 1", "Qcm 1", "Couche 2", "Qcm 2"],
        items: [
          { id: "p-tp1", week: "Semaine 1", title: "1. Observation médicale en pneumologie" },
          { id: "p-tp2", week: "Semaine 2", title: "2. CAT devant un cas de tuberculose pulmonaire" },
          { id: "p-tp3", week: "Semaine 2", title: "3. Gestes pleuraux" },
          { id: "p-tp4", week: "Semaine 3", title: "4. Dispositifs d'inhalation" },
          { id: "p-tp5", week: "Semaine 3", title: "5. CAT devant une crise d'asthme" },
          { id: "p-tp6", week: "Semaine 4", title: "6. Oxygénothérapie, mesure et interprétation de la SpO2" }
        ]
      }
    ]
  };

  window.MOON_Q_DATA.sommaire = Array.isArray(window.MOON_Q_DATA.sommaire)
    ? window.MOON_Q_DATA.sommaire
    : [];

  const exists = window.MOON_Q_DATA.sommaire.some(
    (s) => s && s.module === PNEUMO_SOMMAIRE.module
  );
  if (!exists) {
    window.MOON_Q_DATA.sommaire.push(PNEUMO_SOMMAIRE);
  }
})();
