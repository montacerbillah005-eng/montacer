/* ==========================================================================
   Moon Q — Sommaire (Suivi des cours) : Cardiologie
   File: js/data-cardio-sommaire.js
   ========================================================================== */

(function () {
  const SOMMAIRE_CARDIO = {
    id: "sommaire-cardio-rotation-b",
    module: "Cardio",
    title: "Suivi des cours — Cardiologie (Rotation B) • ECOS: .../02/2027 • Examen final: 04/02/2027",
    groups: [
      {
        id: "cours",
        label: "Cours",
        columns: ["Couche 1", "Qcm 1", "Couche 2", "Qcm 2", "CAT"],
        items: [
          { id: "cardio-c1", week: "Semaine 1", title: "ECG normal" },
          { id: "cardio-c2", week: "Semaine 1", title: "Trouble de conduction" },
          { id: "cardio-c3", week: "Semaine 1", title: "Thérapeutique anti-ischémique" },
          { id: "cardio-c4", week: "Semaine 1", title: "Thérapeutique anti-thrombotique" },
          { id: "cardio-c5", week: "Semaine 1", title: "Thérapeutique: bloqueurs du SRAA / diurétiques" },

          { id: "cardio-c6", week: "Semaine 2", title: "Trouble d'excitabilité auriculaire et FA" },
          { id: "cardio-c7", week: "Semaine 2", title: "Trouble d'excitabilité ventriculaire" },
          { id: "cardio-c8", week: "Semaine 2", title: "Valvulopathie mitrale" },
          { id: "cardio-c9", week: "Semaine 2", title: "Valvulopathie aortique" },
          { id: "cardio-c10", week: "Semaine 2", title: "Évaluation RCV" },

          { id: "cardio-c11", week: "Semaine 3", title: "Syndrome coronaire chronique" },
          { id: "cardio-c12", week: "Semaine 3", title: "SCA ST(+)" },
          { id: "cardio-c13", week: "Semaine 3", title: "SCA ST(-)" },
          { id: "cardio-c14", week: "Semaine 3", title: "Insuffisance cardiaque: diagnostic et traitement" },
          { id: "cardio-c15", week: "Semaine 3", title: "HTAP" },

          { id: "cardio-c16", week: "Semaine 4", title: "Cardiopathie congénitale" },
          { id: "cardio-c17", week: "Semaine 4", title: "HTA" },
          { id: "cardio-c18", week: "Semaine 4", title: "Syndrome péricardique" },
          { id: "cardio-c19", week: "Semaine 4", title: "Pathologie de l'aorte" },
          { id: "cardio-c20", week: "Semaine 4", title: "Surveillance des porteurs des prothèses valvulaires" },

          { id: "cardio-c21", week: "Semaine 5", title: "AOMI et ischémie aiguë du membre" },
          { id: "cardio-c22", week: "Semaine 5", title: "Endocardite infectieuse" },
          { id: "cardio-c23", week: "Semaine 5", title: "MTEV" },
          { id: "cardio-c24", week: "Semaine 5", title: "Cardiopathie et grossesse" }
        ]
      },
      {
        id: "td",
        label: "TD",
        columns: ["Couche 1", "Qcm 1", "Couche 2", "Qcm 2", "CAT"],
        items: [
          { id: "cardio-td1", week: "TD", title: "1. Douleur Thoracique" },
          { id: "cardio-td2", week: "TD", title: "2. Surcharges Cavitaires" },
          { id: "cardio-td3", week: "TD", title: "3. Troubles de rythme" },
          { id: "cardio-td4", week: "TD", title: "4. Imagerie cardiaque" },
          { id: "cardio-td5", week: "TD", title: "5. Insuffisance Coronarienne" },
          { id: "cardio-td6", week: "TD", title: "6. Prise en charge d'OAP" },
          { id: "cardio-td7", week: "TD", title: "7. Fiches thérapeutiques" }
        ]
      },
      {
        id: "simulations",
        label: "Simulations",
        columns: ["Couche 1", "Qcm 1", "Couche 2", "Qcm 2", "CAT"],
        items: [
          { id: "cardio-sim1", week: "Simulations", title: "1. Syncope" },
          { id: "cardio-sim2", week: "Simulations", title: "2. Arrêt cardio-circulatoire" },
          { id: "cardio-sim3", week: "Simulations", title: "3. Dyspnée" },
          { id: "cardio-sim4", week: "Simulations", title: "4. Jeux de rôle : éducation thérapeutique CPI" }
        ]
      },
      {
        id: "td-stage",
        label: "TD de stage",
        columns: ["Couche 1", "Qcm 1", "Couche 2", "Qcm 2", "CAT"],
        items: [
          { id: "cardio-stage1", week: "TD de stage", title: "1. STEMI" },
          { id: "cardio-stage2", week: "TD de stage", title: "2. NSTEMI" },
          { id: "cardio-stage3", week: "TD de stage", title: "3. BAV + Stimulation" },
          { id: "cardio-stage4", week: "TD de stage", title: "4. Insuffisance cardiaque" }
        ]
      }
    ]
  };

  if (typeof window.registerMoonQBatch === "function") {
    window.registerMoonQBatch("sommaire", [SOMMAIRE_CARDIO]);
  } else {
    window.MOON_Q_DATA = window.MOON_Q_DATA || {};
    window.MOON_Q_DATA.sommaire = window.MOON_Q_DATA.sommaire || [];
    window.MOON_Q_DATA.sommaire.push(SOMMAIRE_CARDIO);
  }
})();
