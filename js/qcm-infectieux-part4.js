/* ==========================================================================
   Moon Q — QCM Infectieux Batch (Part 4: 2022 & 2021)
   File: js/qcm-infectieux-part4.js
   ========================================================================== */
(function () {
  const LETTERS = ["A", "B", "C", "D", "E"];

  const RAW_PART_4 = [
    // 2022 - Rotation 1
    [2022,1,"Diphtérie","L'angine diphtérique :",["Est à début brutal","Est une urgence thérapeutique","Nécessite une sérothérapie antitoxique précoce","Est contagieuse uniquement à la phase d'état"],"ABC"],
    [2022,1,"Tétanos","Concernant la prévention du tétanos chez un blessé :",["L'interrogatoire sur le statut vaccinal est indispensable","La sérothérapie seule suffit chez un sujet non vacciné","L'anatoxine est administrée en IM dans un site différent des immunoglobulines","La plaie ne nécessite aucun parage si elle est superficielle"],"AC"],
    [2022,1,"Rage et morsure par un animal","Devant une morsure animale de grade III :",["Le lavage abondant à l'eau et au savon reste prioritaire","Les immunoglobulines antirabiques sont indiquées","La suture immédiate de la plaie est recommandée","La vaccination antirabique est obligatoire"],"ABD"],
    [2022,1,"Cholera","La prise en charge du choléra repose avant tout sur :",["La réhydratation rapide (orale ou IV)","L'antibiothérapie seule sans réhydratation","L'isolement et les mesures d'hygiène","La corticothérapie systématique"],"AC"],
    [2022,1,"Fièvre typhoïde et paratyphoïde","Au cours de la fièvre typhoïde, le diagnostic de certitude au 1er septénaire repose sur :",["L'hémoculture","Le sérodiagnostic de Widal et Félix","La coproculture seule","La ponction sternale systématique"],"A"],
    [2022,1,"Brucellose","Parmi les caractéristiques de la brucellose :",["C'est une zoonose à déclaration obligatoire","La fièvre est typiquement ondulante sudorale","Les hémocultures sont positives dans 100% des cas chroniques","Le traitement associe souvent doxycycline et rifampicine"],"ABD"],
    [2022,1,"Paludisme","Devant un accès pernicieux (neuropaludisme) :",["C'est une urgence vitale","Le traitement antipaludique IV est immédiat","La fièvre est toujours absente","La goutte épaisse et le frottis sanguin confirment le diagnostic"],"ABD"],
    [2022,1,"Amibiase","L'abcès amibien du foie :",["Donne classiquement une hépatomégalie douloureuse et fébrile","Se traite en première intention par métronidazole","Nécessite toujours une chirurgie ouverte","Est souvent précédé d'une dysenterie amibienne"],"ABD"],
    [2022,1,"Méningites purulentes","La corticothérapie adjuvante dans les méningites bactériennes :",["Est indiquée surtout avant ou avec la 1ère dose de C3G","Réduit le risque de surdité dans les méningites à pneumocoque","Contre-indique la ponction lombaire","Est inutile chez l'adulte"],"AB"],
    [2022,1,"Méningites à liquide clair","Devant une méningite lymphocytaire fébrile avec hypoglycorachie :",["Évoquer en priorité une méningite tuberculeuse","Éliminer une listériose ou une cryptococcose selon le terrain","Toujours écarter une cause infectieuse","Réaliser une PCR / cultures adaptées"],"ABD"],

    // 2022 - Rotation 2
    [2022,2,"Choc septique","Dans le choc septique, le vasopresseur de première intention est :",["La noradrénaline","L'adrénaline en bolus","La dopamine systématique","La dobutamine seule"],"A"],
    [2022,2,"Bactériémie à BGN","Les entérobactéries productrices de BLSE :",["Résistent à la majorité des C3G","Sont sensibles aux carbapénèmes dans la plupart des cas","Sont toujours sensibles à l'amoxicilline-acide clavulanique","Nécessitent des précautions complémentaires contact"],"ABD"],
    [2022,2,"Infections à staph.","Le SARM (Staphylococcus aureus résistant à la méticilline) :",["Est sensible aux céphalosporines anti-SARM ou glycopeptides","Nécessite une hygiène des mains stricte","Est traité efficacement par oxacilline","Peut être responsable d'infections nosocomiales"],"ABD"],
    [2022,2,"Dermohypodermites","L'érysipèle (DHBNN) du membre inférieur :",["Est le plus souvent dû au streptocoque bêta-hémolytique du groupe A","Ne nécessite pas de débridement chirurgical","Se manifeste par un placard rouge, chaud, œdémateux à limites nettes","S'accompagne toujours de crépitations sous-cutanées"],"ABC"],
    [2022,2,"Infection à VIH","Le suivi biologique d'un patient VIH+ sous ARV comporte :",["La charge virale VIH","Le taux de lymphocytes CD4","La tolérance rénale, hépatique et métabolique","Un fond d'œil mensuel chez tous les patients"],"ABC"],
    [2022,2,"Varicelle / Zona","Le traitement antiviral (aciclovir/valaciclovir) dans le zona est surtout indiqué :",["Chez le sujet âgé >= 50 ans","En cas de zona ophtalmique","Chez l'immunodéprimé","Uniquement 3 semaines après l'éruption"],"ABC"],
    [2022,2,"MNI","Le syndrome mononucléosique à l'NFS associe :",["Une hyperleucocytose à lymphocytes hyperbasophiles","Une thrombopénie modérée possible","Une neutropénie sévère constante","Une cytolyse hépatique modérée fréquente"],"ABD"],
    [2022,2,"Infections nosocomiales","La prévention des infections nosocomiales repose sur :",["L'hygiène des mains (SHA)","La maîtrise des dispositifs invasifs","Le bon usage des antibiotiques","L'arrêt de la stérilisation du matériel"],"ABC"],

    // 2021 - Rotation 1
    [2021,1,"Diarrhées aigües infectieuses et TIAC","En cas de diarrhée aiguë fébrile glairo-sanglante :",["La coproculture est justifiée","L'antibiothérapie probabiliste dépend du terrain et de la gravité","Les ralentisseurs du transit (lopéramide) sont à éviter","La réhydratation reste fondamentale"],"ABCD"],
    [2021,1,"Leptospiroses","L'ictère de la leptospirose est classiquement :",["Flamboyant (orangé) sans prurit","Associé à une insuffisance rénale aiguë","Accompagné d'hémorragies possibles","Toujours cholestatique pur sans cytolyse"],"ABC"],
    [2021,1,"FBM","Le traitement de référence de la FBM chez l'adulte est :",["La doxycycline","L'amoxicilline orale","La gentamicine seule","Le métronidazole"],"A"],
    [2021,1,"Rubéole / Toxoplasmose","Chez la femme enceinte séronégative pour la toxoplasmose :",["Bien cuire les viandes","Laver soigneusement fruits et légumes","Éviter la litière du chat ou porter des gants","Le dépistage sérologique est inutile"],"ABC"],
    [2021,1,"Infections à streptocoque et post streptococcique","La prévention du RAA repose sur :",["Le traitement antibiotique efficace des angines streptococciques","L'amoxicilline pendant 6 jours (ou benzathine pénicilline selon protocole)","La vaccination antistreptococcique universelle","L'éviction scolaire systématique d'un mois"],"AB"],
    [2021,1,"TD 02. Règles de prescription des ATB","Avant toute prescription d'antibiotique, il faut :",["Identifier ou suspecter l'infection bactérienne","Choisir la molécule adaptée au site et au terrain","Adapter la posologie (poids, fonction rénale)","Prescrire systématiquement une association de 3 antibiotiques"],"ABC"]
  ];

  const groups = new Map();
  RAW_PART_4.forEach((row, i) => {
    const [year, rot, lesson, question, opts, ansStr] = row;
    const session = rot === 0 ? "Rattrapage" : `${rot}ème Rotation`;
    const key = `p4-${year}-r${rot}`;
    if (!groups.has(key)) {
      groups.set(key, {
        id: `infectieux-${year}-r${rot}-p4`,
        module: "Infectieux",
        year: String(year),
        session,
        lesson: "Maladies Infectieuses",
        questions: []
      });
    }
    const options = {};
    (opts || []).forEach((t, j) => { if (LETTERS[j]) options[LETTERS[j]] = t; });
    const answers = String(ansStr || "").split("").filter((c) => LETTERS.includes(c));
    groups.get(key).questions.push({
      id: `inf-p4-${year}-r${rot}-q${i + 1}`,
      year: String(year),
      session,
      lesson,
      multi: answers.length > 1,
      question,
      options,
      answers
    });
  });

  const batch = Array.from(groups.values());
  if (typeof window.registerMoonQBatch === "function") {
    window.registerMoonQBatch("exams", batch);
  } else {
    window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [], cat: [], sommaire: [] };
    window.MOON_Q_DATA.exams.push(...batch);
  }
})();
