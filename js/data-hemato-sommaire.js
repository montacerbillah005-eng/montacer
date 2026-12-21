/* ==========================================================================
   Moon Q — Sommaire (Suivi de cours) : Onco-hématologie
   File: js/data-hemato-sommaire.js
   ========================================================================== */

(function () {
  const SOMMAIRE_HEMATO = {
    id: "sommaire-hemato",
    module: "Hémato",
    title: "Suivi de cours — Onco-hématologie (Dr Maroua)",
    groups: [
      {
        id: "cours",
        label: "Les cours",
        columns: ["C1", "C2", "C3", "C4", "C5"],
        items: [
          { id: "hem-c01", week: "Cours", title: "01. Hémogramme normal." },
          { id: "hem-c02", week: "Cours", title: "02. Anémies hémolytiques." },
          { id: "hem-c03", week: "Cours", title: "03. Anémies carentielles." },
          { id: "hem-c04", week: "Cours", title: "04. Physiologie de l'hémostase." },
          { id: "hem-c05", week: "Cours", title: "05. Principes thérapeutiques et parcours de soins en oncologie." },
          { id: "hem-c06", week: "Cours", title: "06. Purpura thrombopénique immunologique." },
          { id: "hem-c07", week: "Cours", title: "07. Cytopénie et aplasie médullaire." },
          { id: "hem-c08", week: "Cours", title: "08. Coagulopathies acquises." },
          { id: "hem-c09", week: "Cours", title: "09. Hémophilies et autres coagulopathies congénitales." },
          { id: "hem-c10", week: "Cours", title: "10. Épidémiologie, charge liée aux cancers, cancérogenèse et facteurs de risque." },
          { id: "hem-c11", week: "Cours", title: "11. Groupes sanguins et transfusion." },
          { id: "hem-c12", week: "Cours", title: "12. Prévention et dépistage du cancer." },
          { id: "hem-c13", week: "Cours", title: "13. Thérapie cellulaire." },
          { id: "hem-c14", week: "Cours", title: "14. Les échelles d'évaluation et classification en Cancérologie." },
          { id: "hem-c15", week: "Cours", title: "15. Les lymphomes." },
          { id: "hem-c16", week: "Cours", title: "16. Myélome et maladie de Waldenstrom." },
          { id: "hem-c17", week: "Cours", title: "17. Les leucémies aiguës." },
          { id: "hem-c18", week: "Cours", title: "18. Les leucémies chroniques." },
          { id: "hem-c19", week: "Cours", title: "19. Principes diagnostiques et bilan pré-thérapeutiques en oncologie." }
        ]
      },
      {
        id: "td",
        label: "Travaux dirigés (TD)",
        columns: ["C1", "C2", "C3", "C4", "C5"],
        items: [
          { id: "hem-td01", week: "TD", title: "01. CAT devant une anémie." },
          { id: "hem-td02", week: "TD", title: "02. Syndrome hémorragique." },
          { id: "hem-td03", week: "TD", title: "03. Urgences métaboliques." },
          { id: "hem-td04", week: "TD", title: "04. Douleur." },
          { id: "hem-td05", week: "TD", title: "05. Transfusion." },
          { id: "hem-td06", week: "TD", title: "06. ADN-SPM." },
          { id: "hem-td07", week: "TD", title: "07. Diagnostic des cancers." }
        ]
      }
    ]
  };

  if (typeof window.registerMoonQBatch === "function") {
    window.registerMoonQBatch("sommaire", [SOMMAIRE_HEMATO]);
  } else {
    window.MOON_Q_DATA = window.MOON_Q_DATA || {};
    window.MOON_Q_DATA.sommaire = window.MOON_Q_DATA.sommaire || [];
    window.MOON_Q_DATA.sommaire.push(SOMMAIRE_HEMATO);
  }
})();
