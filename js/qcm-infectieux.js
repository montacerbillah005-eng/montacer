/* ==========================================================================
   Moon Q — QCM Infectieux Batch (Extracted from Maladies Infectieuses.html)
   File: js/qcm-infectieux.js
   ========================================================================== */
(function () {
  const INFECTIEUX_LESSONS = [
    "Bactériémie à BGN", "Dermohypodermites", "Choc septique", "Fièvre typhoïde et paratyphoïde", "Infections à staph.",
    "Méningites purulentes", "Méningites à liquide clair", "Infections à streptocoque et post streptococcique", "Brucellose", "Amibiase",
    "Tétanos", "Leptospiroses", "Paludisme", "Diphtérie", "Diarrhées aigües infectieuses et TIAC",
    "FBM", "Infection à VIH", "Varicelle / Zona", "Rage et morsure par un animal", "Cholera",
    "Infections nosocomiales", "MNI", "Rubéole / Toxoplasmose",
    "TD 01. Démarche diagnostique", "TD 02. Règles de prescription des ATB", "TD 03. CAT devant un Ictère fébrile", "TD 04. AES", "TD 05. CAT devant une Coqueluche",
    "TP 01. Approche diagnostique", "TP 02. Cas cliniques", "TP 03. Sérologies / Hémoculture", "TP 04. Paludisme", "TP 05. AES", "Autres"
  ];

  const LETTERS = ["A", "B", "C", "D", "E"];

  // [year, rot, lessonIdx, question, options[], answersStr]
  const RAW_INFECTIEUX_DATA = [
    // ===== 2026 - ROTATION 2 =====
    [2026,2,5,"Cas clinique: Un jeune adulte se présente au pavillon des urgences pour des céphalées, vomissements évoluant dans un contexte fébrile. L'interrogatoire retrouve un début aigu de 24 h, avec symptomatologie similaire chez sa sœur âgée de 6 ans. Quel est le germe le plus probable :",["Le streptococcus pneumoniae","Haemophilus influenzae","Le staphylococcus aureus","Le Neisseria meningitidis"],"D"],
    [2026,2,5,"Que faites-vous pour confirmer le diagnostic :",["Numération formule sanguine","Hémo cultures","La Neuro imagerie","Ponction lombaire avec étude cytochimique et bacteriologique du LCS"],"BD"],
    [2026,2,5,"Quel antibiotique que vous prescrivez ?",["Amoxicilline","Cephalosporine de 3ème génération","Amoxicilline + Gentamycin","Vancomycin + cephalosporine de 3ème génération"],"A"],
    [2026,2,5,"La méningite au streptococcus pneumoniae est :",["Grave dominée par la forme meningo-encéphalique","Contagieuse","Suivient surtout chez un immunocompetent","N'a pas un caractère récidivant"],"A"],
    [2026,2,6,"La méningoencéphalite tuberculeuse n'est pas évoquée en cas :",["D'absence de cicatrice BCG","De Contage tuberculeux, antécédents de tuberculose pulmonaire","De Méningite, aiguë, avec une alteration des fonctions supérieures, voir un syndrome confusionnel","Méningite survenant dans le cadre d'une miliaire ou de polysérite"],"C"],
    [2026,2,5,"Les Signes Physiques du syndrome méningé sont :",["Vomissements en jet","Raideur de la nuque","Troubles du transit","Fièvre, frissons, faces vultureux"],"B"],
    [2026,2,6,"La méningo-encéphalite herpétique est :",["L'infection la plus fréquente en Algérie","Suivient uniquement en cas de primo-infection ou réactivation d'HSV de type I","Se présente souvent par des troubles du caractère et du comportement, aphasie et des hallucinations","La PCR rapide est très utile"],"CD"],
    [2026,2,6,"Un LCS clair lymphocytaire protéinorachis inférieur à 1g et normoglucorrachique évoque :",["Méningoencéphalite herpétique","Méningite virale bénigne","Méningite à arbovirus","Méningoencéphalite tuberculeuse"],"AB"],
    [2026,2,5,"Le streptococcus pneumoniae est un :",["Cocabacile gram positif en gram de café résistant","Un Cocci gram positif en flamme de bougie très sensible","Peut se présenter au début par un LCS normal","Souvent sensible au céfotaxime"],"D"],
    [2026,2,2,"Le qSOFA comprend trois critères. Lequel ne fait pas partie du qSOFA ?",["Pression artérielle systolique <= 100 mm Hg","Fréquence respiratoire >= 22/min","Confusion (Glasgow < 15)","Bradycardie <= 50 b/min"],"D"],
    [2026,2,2,"Un choc septique se caractérise par :",["Sepsis + PAS < 90 mmHg malgré remplissage","Sepsis + besoin de vasopresseurs pour maintenir PAM >= 65 mmHg + lactatémie >= 2 mmol/L","Sepsis + fréquence cardiaque > 120/min","Sepsis + lactate > 4 mmol/L"],"B"],
    [2026,2,0,"Parmi les bacilles Gram-négatif suivants, lequel est le + fréquent en bactériémie communautaire ?",["Pseudomonas aeruginosa","Klebsiella pneumoniae","Escherichia coli","Acinetobacter baumannii"],"C"],
    [2026,2,16,"La pandémie de l'infection à rétrovirus ne cesse de s'accroître. Quelles sont parmi les situations suivantes celles qui peuvent exposer à la contamination par le VIH ?",["Baignade en piscine","Partage de seringues","Tatouage","Voie verticale"],"BCD"],
    [2026,2,16,"L'histoire naturelle de l'infection à VIH passe par trois phases. Voici quelques situations cliniques, préciser-la (les) quelle(s) est(sont) classante(s) ?",["Candidose oesophagienne","Dermite seborrheique","Toxoplasmose","Pneumocystose"],"ACD"],
    [2026,2,16,"Les progrès en matière de prise en charge thérapeutique de l'infection à VIH avancent à pas géants. Quel(s) est(sont) le(les) objectif(s) du traitement antirétroviral ?",["Baisse de la charge virale","Augmentation de la virémie résiduelle","Elimination de la transmission","Avoir une bonne réponse immunologique"],"ACD"],
    // ===== 2026 - ROTATION 1 =====
    [2026,1,6,"Les méningites virales communautaires se distinguent des méningites bactériennes par :",["Début progressif sur plusieurs semaines","Présence d'un LCS trouble avec PNN altérés","Hypoglycorachie avec hyperprotéinorachie","LCS clair lymphocytaire normoglucorrachique"],"D"],
    [2026,1,5,"Un LCS purulent avec hypoglycorachie marquée évoque en premier :",["Méningite tuberculeuse","Méningite bactérienne à pneumocoque","Méningite virale","Méningoencéphalite herpétique"],"B"],
    [2026,1,5,"Le Streptococcus pneumoniae est caractérisé par :",["Cocci Gram positif en diplocoque en flamme de bougie","Bonne sensibilité aux macrolides dans tous les cas","Peut présenter une résistance à la pénicilline","Coccobacille Gram négatif"],"AC"],
    [2026,1,5,"Les signes de gravité d'une méningite bactérienne sont :",["Purpura fulminans extensif","Signes de localisation neurologique","Photophobie","Vomissements en jet isolés"],"AB"],
    [2026,1,5,"Quel traitement empirique d'urgence prescrivez-vous ?",["Amoxicilline seule par voie orale","Céfotaxime IV + dexamethasone","Ciprofloxacine orale","Vancomycine + Céphalosporine de 3ème génération IV"],"B"],
    [2026,1,2,"Le choc septique est défini par :",["Hypotension artérielle malgré le remplissage vasculaire","Souffrances des organes associés à l'infection","Taux de lactates élevé","Fièvre isolée à 40°C"],"ABC"],
    [2026,1,0,"En faveur d'une bactériémie à bacille Gram négatif, on retrouve :",["Une porte d'entrée urinaire ou digestive","Un choc septique hypodynamique","Une leucocyturie et nitrites positifs à l'ECBU","Une éosinophilie marquée"],"AC"],
    // ===== 2025 - ROTATION 3 =====
    [2025,3,6,"Les méningites aiguës virales sont définies par :",["Début aigu dont le diagnostic est souvent orienté par les symptômes accompagnateurs","Syndrome infectieux associé à un syndrome méningé","LCS clair lymphocytaire hyperprotéinorachique normoglycorachique","Syndrome méningé avec un syndrome encéphalique"],"C"],
    [2025,3,5,"Le Neisseria meningitidis est un :",["Coctobacille gram negatif en grain de café sensible","Cocci gram positif en flamme de bougie","L'atteinte méningée se fait par bactériémie à l'occasion d'une pharyngite","Sensible à l'amoxicilline et résistant au céfotaxime"],"AC"],
    [2025,3,2,"Le choc septique est défini par l'association des 3 critères suivants sauf un :",["Présence d'un sepsis","Nécessite d'introduire des drogues vaso-pressives pour maintenir une PAM >= 65 mmHg, malgré un remplissage vasculaire","Lactatémie >= 2 mmol/L","La procalcitonine > 0.25 ng/mL"],"A"],
    [2025,3,7,"Le diagnostic du RAA repose sur :",["Les critères de Jones : 2 critères majeurs ou 1 critère majeur + 2 critères mineurs.","Preuve d'une infection récente à streptocoque","Uniquement Clinique","Augmentation des transaminases."],"AB"]
  ];

  function buildExamsFromRaw(rawRows) {
    const groups = new Map();

    rawRows.forEach((row, index) => {
      const [year, rot, lessonIdx, question, optsArr, ansStr] = row;
      const session = rot === 0 ? "Rattrapage" : `${rot}ème Rotation`;
      const lesson = INFECTIEUX_LESSONS[lessonIdx] || "Autres";
      const groupKey = `${year}-r${rot}`;

      if (!groups.has(groupKey)) {
        groups.set(groupKey, {
          id: `infectieux-${year}-r${rot}`,
          module: "Infectieux",
          year: String(year),
          session,
          lesson: "Maladies Infectieuses",
          questions: []
        });
      }

      const options = {};
      (optsArr || []).forEach((txt, i) => {
        if (LETTERS[i]) options[LETTERS[i]] = txt;
      });

      const answers = String(ansStr || "")
        .split("")
        .filter((ch) => LETTERS.includes(ch));

      groups.get(groupKey).questions.push({
        id: `inf-${year}-r${rot}-q${index + 1}`,
        year: String(year),
        session,
        lesson,
        multi: answers.length > 1,
        question,
        options,
        answers
      });
    });

    return Array.from(groups.values());
  }

  const INFECTIEUX_EXAMS = buildExamsFromRaw(RAW_INFECTIEUX_DATA);

  if (typeof window.registerMoonQBatch === "function") {
    window.registerMoonQBatch("exams", INFECTIEUX_EXAMS);
  } else {
    window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [], cat: [], sommaire: [] };
    window.MOON_Q_DATA.exams.push(...INFECTIEUX_EXAMS);
  }
})();
