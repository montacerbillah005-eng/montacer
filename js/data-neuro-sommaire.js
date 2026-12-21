/* ==========================================================================
   Moon Q — Sommaire (Suivi des cours) : Neurologie
   File: js/data-neuro-sommaire.js
   ========================================================================== */

(function () {
  const SOMMAIRE_NEURO = {
    id: "sommaire-neuro",
    module: "Neuro",
    title: "Suivi des cours — Neurologie",
    groups: [
      {
        id: "cours",
        label: "Les cours",
        columns: ["Couche 1", "QCM 1", "Couche 2", "QCM 2", "CAT"],
        items: [
          { id: "neuro-c01", week: "Cours", title: "1. AVC" },
          { id: "neuro-c02", week: "Cours", title: "2. Ataxies" },
          { id: "neuro-c03", week: "Cours", title: "3. Sclérose latérale amyotrophique" },
          { id: "neuro-c04", week: "Cours", title: "4. Sclérose en plaques" },
          { id: "neuro-c05", week: "Cours", title: "5. Céphalées et migraines" },
          { id: "neuro-c06", week: "Cours", title: "6. Traumatismes crânio-encéphaliques" },
          { id: "neuro-c07", week: "Cours", title: "7. Compressions médullaires lentes" },
          { id: "neuro-c08", week: "Cours", title: "8. Les épilepsies" },
          { id: "neuro-c09", week: "Cours", title: "9. L'hypertension intracrânienne" },
          { id: "neuro-c10", week: "Cours", title: "10. Hémorragie méningée" },
          { id: "neuro-c11", week: "Cours", title: "11. Craniosténoses" },
          { id: "neuro-c12", week: "Cours", title: "12. Hydrocéphalies" },
          { id: "neuro-c13", week: "Cours", title: "13. Infections et parasitoses du SNC" },
          { id: "neuro-c14", week: "Cours", title: "14. Tumeurs cérébrales" },
          { id: "neuro-c15", week: "Cours", title: "15. Encéphalite" },
          { id: "neuro-c16", week: "Cours", title: "16. Dystrophies musculaires progressives" },
          { id: "neuro-c17", week: "Cours", title: "17. Myopathies inflammatoires" },
          { id: "neuro-c18", week: "Cours", title: "18. Polyneuropathies" },
          { id: "neuro-c19", week: "Cours", title: "19. RNA : Guillain Barré" },
          { id: "neuro-c20", week: "Cours", title: "20. Malformations occipito-vertébrales" },
          { id: "neuro-c21", week: "Cours", title: "21. Malformations médullo-vertébrales" },
          { id: "neuro-c22", week: "Cours", title: "22. Myasthénie" },
          { id: "neuro-c23", week: "Cours", title: "23. Maladie de Parkinson" },
          { id: "neuro-c24", week: "Cours", title: "24. Démences" },
          { id: "neuro-c25", week: "Cours", title: "25. Coma non traumatique" }
        ]
      },
      {
        id: "td",
        label: "Les TD",
        columns: ["Couche 1", "QCM 1", "Couche 2", "QCM 2", "CAT"],
        items: [
          { id: "neuro-td1", week: "TD", title: "1. Les syndromes topographiques et médullaires" },
          { id: "neuro-td2", week: "TD", title: "2. TDM cérébrale" },
          { id: "neuro-td3", week: "TD", title: "3. CAT devant une hémiplégie" }
        ]
      }
    ]
  };

  if (typeof window.registerMoonQBatch === "function") {
    window.registerMoonQBatch("sommaire", [SOMMAIRE_NEURO]);
  } else {
    window.MOON_Q_DATA = window.MOON_Q_DATA || {};
    window.MOON_Q_DATA.sommaire = window.MOON_Q_DATA.sommaire || [];
    window.MOON_Q_DATA.sommaire.push(SOMMAIRE_NEURO);
  }
})();
