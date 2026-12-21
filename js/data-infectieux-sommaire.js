/* ==========================================================================
   Moon Q — Sommaire (Suivi de cours) : Infectiologie
   File: js/data-infectieux-sommaire.js
   ========================================================================== */

(function () {
  const SOMMAIRE_INFECTIEUX = {
    id: "sommaire-infectieux",
    module: "Infectieux",
    title: "Suivi de cours — Infectiologie",
    groups: [
      {
        id: "cours",
        label: "Les cours",
        columns: ["C1", "C2", "C3", "C4", "C5"],
        items: [
          { id: "inf-c01", week: "Cours", title: "01. Bactériémie à BGN." },
          { id: "inf-c02", week: "Cours", title: "02. Dermohypodermites." },
          { id: "inf-c03", week: "Cours", title: "03. Choc septique." },
          { id: "inf-c04", week: "Cours", title: "04. Fièvre typhoïde et paratyphoïde." },
          { id: "inf-c05", week: "Cours", title: "05. Infections à staph." },
          { id: "inf-c06", week: "Cours", title: "06. Méningites purulentes." },
          { id: "inf-c07", week: "Cours", title: "07. Méningites à liquide clair." },
          { id: "inf-c08", week: "Cours", title: "08. Infections à streptocoque et post streptococcique." },
          { id: "inf-c09", week: "Cours", title: "09. Brucellose." },
          { id: "inf-c10", week: "Cours", title: "10. Amibiase." },
          { id: "inf-c11", week: "Cours", title: "11. Tétanos." },
          { id: "inf-c12", week: "Cours", title: "12. Leptospiroses." },
          { id: "inf-c13", week: "Cours", title: "13. Paludisme." },
          { id: "inf-c14", week: "Cours", title: "14. Diphtérie." },
          { id: "inf-c15", week: "Cours", title: "15. Diarrhées aigües infectieuses et TIAC." },
          { id: "inf-c16", week: "Cours", title: "16. FBM." },
          { id: "inf-c17", week: "Cours", title: "17. Infection à VIH." },
          { id: "inf-c18", week: "Cours", title: "18. Varicelle / Zona." },
          { id: "inf-c19", week: "Cours", title: "19. Rage et morsure par un animal." },
          { id: "inf-c20", week: "Cours", title: "20. Choléra." },
          { id: "inf-c21", week: "Cours", title: "21. Infections nosocomiales." },
          { id: "inf-c22", week: "Cours", title: "22. MNI." },
          { id: "inf-c23", week: "Cours", title: "23. Rubéole / Toxoplasmose." }
        ]
      },
      {
        id: "td",
        label: "Travaux dirigés (TD)",
        columns: ["C1", "C2", "C3", "C4", "C5"],
        items: [
          { id: "inf-td01", week: "TD", title: "01. Démarche diagnostique devant une fièvre aigue récente." },
          { id: "inf-td02", week: "TD", title: "02. Règles de prescription des ATB." },
          { id: "inf-td03", week: "TD", title: "03. CAT devant un ictère fébrile." },
          { id: "inf-td04", week: "TD", title: "04. Accidents d'exposition au sang et aux liquides biologiques." },
          { id: "inf-td05", week: "TD", title: "05. CAT devant une Coqueluche." }
        ]
      },
      {
        id: "tp",
        label: "Travaux pratiques (TP)",
        columns: ["C1", "C2", "C3", "C4", "C5"],
        items: [
          { id: "inf-tp01", week: "TP", title: "01. Approche diagnostique devant une Fièvre / Approche diagnostique devant une fièvreprotéinuries / Éruption fébrile." },
          { id: "inf-tp02", week: "TP", title: "02. Cas clinique Méningites / Cas clinique devant un sepsis." },
          { id: "inf-tp03", week: "TP", title: "03. Sérologies « Interprétation », ECBU / interprétation, Hémoculture : modalités et interprétation." },
          { id: "inf-tp04", week: "TP", title: "04. Paludisme / Conseil à donner et Chimioprophylaxie." },
          { id: "inf-tp05", week: "TP", title: "05. Accidents d'exposition au sang et aux liquides biologiques." }
        ]
      }
    ]
  };

  if (typeof window.registerMoonQBatch === "function") {
    window.registerMoonQBatch("sommaire", [SOMMAIRE_INFECTIEUX]);
  } else {
    window.MOON_Q_DATA = window.MOON_Q_DATA || {};
    window.MOON_Q_DATA.sommaire = window.MOON_Q_DATA.sommaire || [];
    window.MOON_Q_DATA.sommaire.push(SOMMAIRE_INFECTIEUX);
  }
})();
