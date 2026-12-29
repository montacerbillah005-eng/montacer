/* ==========================================================================
   Moon Q — Onco-Hématologie QCM Dataset
   File: js/data-hemato-qcm.js
   ========================================================================== */

(function initHematoQcmDataset() {
  window.MOON_Q_DATA = window.MOON_Q_DATA || {
    lessons: [],
    exams: [],
    mindMaps: [],
    cat: []
  };
  window.MOON_Q_DATA.exams = Array.isArray(window.MOON_Q_DATA.exams)
    ? window.MOON_Q_DATA.exams
    : [];

  const MODULE_NAME = "Hémato";

  const HEMATO_QCM_BATCH = [
    // ================= 2025/2026 — Rotation 1 =================
    {
      id: "hemato-2526-r1-q1",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "8- Coagulopathies acquises",
      multi: true,
      question: "Quel(s) signe(s) distingue (nt) la fibrinolyse primitive de la CIVD ?",
      options: {
        A: "Absence de thrombopénie",
        B: "Absence de thrombose",
        C: "Bilan de coagulation standard (TP, TCA) normal",
        D: "Présence de thrombose"
      },
      answers: ["A", "B"]
    },
    {
      id: "hemato-2526-r1-q2",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "13- Les lymphomes",
      multi: true,
      question: "Quels sont les signes généraux du lymphome de Hodgkin ?",
      options: {
        A: "Prurit",
        B: "Toux",
        C: "Sueurs profuses mouillant le linge",
        D: "Fièvre sans foyer évident"
      },
      answers: ["C", "D"]
    },
    {
      id: "hemato-2526-r1-q3",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "13- Les lymphomes",
      multi: false,
      question: "Le lymphome de Hodgkin présente les caractéristiques suivantes :",
      options: {
        A: "Adénopathies généralisées compressives",
        B: "Installation lente sur quelques semaines à quelques mois",
        C: "Frottis ganglionnaire monomorphe à la ponction",
        D: "Pathologie du sujet âgé de plus de 80 ans"
      },
      answers: ["B"]
    },
    {
      id: "hemato-2526-r1-q4",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "19- Thérapie cellulaire",
      multi: false,
      question: "Quelles cellules souches hématopoïétiques sont utilisées en procréation médicalement assistée ?",
      options: {
        A: "Totipotentes",
        B: "Pluripotentes",
        C: "Multipotentes",
        D: "Unipotentes"
      },
      answers: ["A"]
    },
    {
      id: "hemato-2526-r1-q5",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "19- Thérapie cellulaire",
      multi: false,
      question: "Le phénomène de homing des cellules souches hématopoïétiques correspond :",
      options: {
        A: "À la domiciliation des cellules souches au niveau de la niche",
        B: "À la libération des cellules souches dans la circulation",
        C: "À l'autorenouvellement des cellules souches",
        D: "À la différenciation cellulaire"
      },
      answers: ["A"]
    },
    {
      id: "hemato-2526-r1-q6",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "19- Thérapie cellulaire",
      multi: true,
      question: "L'intensification thérapeutique avec autogreffe de cellules souches hématopoïétiques est indiquée :",
      options: {
        A: "En première ligne des lymphomes non hodgkiniens",
        B: "En deuxième ligne du lymphome de Hodgkin",
        C: "En première ligne de la leucémie aiguë",
        D: "En première ligne du myélome multiple chez un patient < 65 ans"
      },
      answers: ["B", "D"]
    },
    {
      id: "hemato-2526-r1-q7",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "1- Hématimétrie",
      multi: true,
      question: "Patient âgé de 70 ans présentant des mélénas peu abondants depuis 6 mois (GB 10 000/mm³, Hb 8 g/dL, VGM 66 fL, CCMH 20%, Plaquettes 400 000/mm³). Interprétation de la NFS :",
      options: {
        A: "Anémie normocytaire normochrome",
        B: "Hyperplaquettose",
        C: "Anémie microcytaire hypochrome modérée",
        D: "Numération leucocytaire et plaquettaire normales",
        E: "Anémie sévère"
      },
      answers: ["C", "D"]
    },
    {
      id: "hemato-2526-r1-q8",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "3- Anémies carentielles",
      multi: true,
      question: "Quelle est l'étiologie la plus probable de cette anémie ?",
      options: {
        A: "Ferriprive",
        B: "Sidéropénique",
        C: "Inflammatoire",
        D: "Carence en folates et vitamine B12",
        E: "Sidéroblastique"
      },
      answers: ["A", "B"]
    },
    {
      id: "hemato-2526-r1-q9",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "3- Anémies carentielles",
      multi: false,
      question: "Quel est le diagnostic le plus probable ?",
      options: {
        A: "Saignement hémorroïdaire",
        B: "Saignement sur néoplasie colique probable",
        C: "Syndrome myélodysplasique",
        D: "Anémie par carence d'apport",
        E: "Anémie par carence en folates"
      },
      answers: ["B"]
    },
    {
      id: "hemato-2526-r1-q10",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "15- Prévention et dépistage des cancers",
      multi: false,
      question: "Augmentation de l'incidence des cancers hépatiques liée à une épidémie d'hépatite C à Barika ; campagne de dépistage :",
      options: {
        A: "Dépistage de masse",
        B: "Dépistage individuel",
        C: "Dépistage d'une population à risque",
        D: "Prévention tertiaire"
      },
      answers: ["C"]
    },
    {
      id: "hemato-2526-r1-q11",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "15- Prévention et dépistage des cancers",
      multi: true,
      question: "La prévention secondaire du cancer du poumon consiste en :",
      options: {
        A: "Un dépistage de masse",
        B: "Un dépistage à l'initiative du médecin",
        C: "Un dépistage ciblé en présence de facteurs de risque",
        D: "Une radiographie thoracique biannuelle"
      },
      answers: ["B", "C"]
    },
    {
      id: "hemato-2526-r1-q12",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "14- Épidémiologie, cancérogenèse et facteurs de risque",
      multi: true,
      question: "Concernant les proto-oncogènes, quelles propositions sont justes ?",
      options: {
        A: "Gènes normalement présents dans le génome",
        B: "Leur transformation nécessite la mutation des deux allèles",
        C: "Il s'agit d'une perte de fonction",
        D: "Régulateurs positifs de la prolifération cellulaire"
      },
      answers: ["A", "D"]
    },
    {
      id: "hemato-2526-r1-q22",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "11- Leucémies chroniques",
      multi: true,
      question: "Diagnostic biologique de la LMC en phase chronique :",
      options: {
        A: "Hyperleucocytose souvent > 100 000/mm³",
        B: "Myélémie harmonieuse > 20% au frottis sanguin",
        C: "Éosinophilie et basophilie possibles",
        D: "La ponction médullaire est indispensable au diagnostic",
        E: "Score de phosphatase alcaline leucocytaire effondré"
      },
      answers: ["A", "B", "C"]
    },
    {
      id: "hemato-2526-r1-q28",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "10- Leucémies aiguës",
      multi: false,
      question: "Définition cytologique d'une leucémie aiguë selon l'OMS :",
      options: {
        A: "Présence de > 10% de blastes",
        B: "Hyperleucocytose > 100 000/mm³",
        C: "Présence de ≥ 20% de blastes dans le sang ou la moelle osseuse",
        D: "Présence de corps d'Auer dans 50% des cellules"
      },
      answers: ["C"]
    },
    {
      id: "hemato-2526-r1-q35",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "4- Hémostase",
      multi: true,
      question: "TP 100%, TCA = 56 s (témoin 28 s), NFS normale. Ces résultats évoquent :",
      options: {
        A: "Un trouble de l'hémostase primaire",
        B: "Un trouble de la voie endogène de la coagulation",
        C: "Une hémophilie probable",
        D: "Un trouble de la voie exogène"
      },
      answers: ["B", "C"]
    },
    {
      id: "hemato-2526-r1-q37",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "7- Hémophilie",
      multi: false,
      question: "Dosage du facteur VIII à 0,5%. Cela confirme :",
      options: {
        A: "Hémophilie A modérée",
        B: "Hémophilie B sévère",
        C: "Hémophilie A sévère sporadique",
        D: "Hémophilie A sévère familiale"
      },
      answers: ["C"]
    },
    {
      id: "hemato-2526-r1-q38",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "12- Les dysglobulinémies",
      multi: true,
      question: "Le myélome multiple est :",
      options: {
        A: "Une hémopathie bénigne",
        B: "Une hémopathie maligne lymphoproliférative chronique",
        C: "Une hémopathie myéloproliférative chronique",
        D: "Caractérisé par une immunoglobuline monoclonale",
        E: "Caractérisé par une prolifération de plasmocytes malins"
      },
      answers: ["B", "D"]
    },
    {
      id: "hemato-2526-r1-q50",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 1",
      lesson: "1- Hématimétrie",
      multi: true,
      question: "Parmi les anomalies suivantes, lesquelles relèvent d'une poïkilocytose ?",
      options: {
        A: "Drépanocytes",
        B: "Sphérocytes",
        C: "Macrocytes",
        D: "Polychromatophiles",
        E: "Microcytes"
      },
      answers: ["A", "B"]
    },

    // ================= 2025/2026 — Rotation 2 =================
    {
      id: "hemato-2526-r2-q1",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 2",
      lesson: "13- Les lymphomes",
      multi: true,
      question: "La classification histologique du lymphome de Hodgkin prend en considération :",
      options: {
        A: "La richesse en cellules tumorales de l'infiltration du ganglion",
        B: "La VS",
        C: "Le stade anatomique",
        D: "La richesse en cellules non tumorales"
      },
      answers: ["A", "D"]
    },
    {
      id: "hemato-2526-r2-q9",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 2",
      lesson: "19- Thérapie cellulaire",
      multi: true,
      question: "L'allogreffe de cellules souches hématopoïétiques est indiquée dans :",
      options: {
        A: "Toutes les aplasies médullaires quel que soit l'âge",
        B: "Toutes les bêta-thalassémies homozygotes majeures",
        C: "Toutes les drépanocytoses",
        D: "Les aplasies médullaires sévères de moins de 45 ans"
      },
      answers: ["B", "D"]
    },
    {
      id: "hemato-2526-r2-q18",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 2",
      lesson: "16- Les échelles d'évaluation et classification du cancer",
      multi: false,
      question: "Quelle échelle est utilisée pour évaluer la douleur neuropathique ?",
      options: {
        A: "L'échelle EVA",
        B: "Le DN4",
        C: "Le score de Glasgow",
        D: "La classification RECIST"
      },
      answers: ["B"]
    },
    {
      id: "hemato-2526-r2-q21",
      module: MODULE_NAME,
      year: "2025/2026",
      session: "Rotation 2",
      lesson: "16- Les échelles d'évaluation et classification du cancer",
      multi: false,
      question: "Augmentation des lésions cibles de 15% selon RECIST signifie :",
      options: {
        A: "Une progression de la maladie",
        B: "Une régression partielle de la maladie",
        C: "Une maladie stable",
        D: "Une régression quasi-complète de la maladie"
      },
      answers: ["C"]
    }
  ];

  const seen = new Set(
    window.MOON_Q_DATA.exams.map((q) => q && q.id).filter(Boolean)
  );
  for (const item of HEMATO_QCM_BATCH) {
    if (!seen.has(item.id)) {
      window.MOON_Q_DATA.exams.push(item);
      seen.add(item.id);
    }
  }

  if (typeof window.registerMoonQBatch === "function") {
    window.registerMoonQBatch("exams", HEMATO_QCM_BATCH);
  }

  if (typeof window.renderDashboard === "function") {
    window.renderDashboard();
  }
  if (window.state && window.state.currentView === "qcm" && typeof window.renderQcmView === "function") {
    window.renderQcmView();
  }
})();
