/* ==========================================================================
   Moon Q — QCM Infectieux Batch (Part 2: 2026 & 2025 Extra Lessons)
   File: js/qcm-infectieux-part2.js
   ========================================================================== */
(function () {
  const LETTERS = ["A", "B", "C", "D", "E"];

  const RAW_PART_2 = [
    // 2026 - Rotation 2
    [2026,2,"Leptospiroses","Concernant la leptospirose, lequel de ces réponses est juste ?",["C'est une infection virale dû à un spirochète du genre Leptospira spp.","C'est une anthropozoonose touchant l'homme et l'animal dont le rongeur","C'est une maladie purement humaine à transmission respiratoire pure","C'est une affection bactérienne qui n'affecte que les animaux domestiques"],"B"],
    [2026,2,"Leptospiroses","Quel est l'agent causal de la leptospirose et son principal réservoir animal ?",["L'agent causal est un virus et le principal réservoir est le chat","L'agent causal est un spirochète, et le principal réservoir est le bétail","L'agent causal est une bactérie et le principal réservoir est le rat","L'agent causal est un parasite se rencontre auxquels des loisirs"],"C"],
    [2026,2,"Leptospiroses","Parmi les modes de transmission suivants, lequel est le plus fréquent pour la leptospirose chez l'homme ?",["La transmission indirecte par voie aérienne lors des loisirs","La transmission directe à travers une brèche cutanée minime","La consommation de produits laitiers contaminés","L'utilisation des boîtiers de conservation contaminés par les urines des rats"],"BD"],
    [2026,2,"Rage et morsure par un animal","Cas Clinique: Un patient de 18 ans, s'est présenté au Pavillon des urgences pour des lésions siégeant au niveau du visage suite à une morsure par un animal. Cette lésion appartient à quel grade :",["Grade 1","Grade 2","Grade 1 et 2","Grade 3"],"D"],
    [2026,2,"Amibiase","Au cours de la forme intestinale de l'ambiasie, quelle est la proposition fausse ?",["Elle peut se manifester par un syndrome dysentérique","Elle donne une diarrhée glairo-sanglante avec ténesme","Le traitement associe métronidazole et un amœbicide de contact","Elle guérit spontanément sans traitement"],"D"],
    [2026,2,"Infections à staph.","Les infections à staphylocoque sont parfois gravissimes. Parmi les propositions ci-après quelle affirmation est exacte ?",["C'est un bacille Gram positif anaérobie strict","Germe ubiquitaire : surfaces, air, eau","Il est toujours pathogène quand il est isolé","Il ne produit jamais de toxines"],"B"],
    [2026,2,"Fièvre typhoïde et paratyphoïde","Quel est l'agent causal de la fièvre typhoïde ?",["Salmonella enterica Typhi","Shigella dysenteriae","Vibrio cholerae","Salmonella paratyphi C"],"A"],
    [2026,2,"MNI","Quel est l'agent responsable de la mononucléose infectieuse ?",["Cytomegalovirus","Epstein-Barr virus","Virus Herpes 6","Virus Coxsackie"],"B"],
    [2026,2,"Cholera","Quel est le signe clinique [...] :",["Diarrhée en eau de riz","Diarrhée sanglante","Fièvre élevée","Douleurs abdominales intenses"],"A"],
    [2026,2,"FBM","Quel est le signe pathognomonique de la FBM ?",["Tache noire (escarre d'inoculation)","Exanthème prurigineux","Eruption bulleuse","Ulcération orale"],"A"],
    [2026,2,"Varicelle / Zona","Chez quel terrain la varicelle est-elle la plus grave ?",["Enfant sain","Adulte","Femme enceinte","Personne âgée"],"C"],
    [2026,2,"Infections nosocomiales","Friction Hydroalcoolique :",["Se fait sur des mains visiblement souillées","Dure 30 minutes","Non nécessaire en cas de port de gants","Efficace dans plus de 95% des cas"],"D"],
    [2026,2,"Diarrhées aigües infectieuses et TIAC","La diarrhée aiguë :",["C'est l'émission d'au moins 3 selles/j","Évolue depuis au moins 4 semaines","Est à déclaration obligatoire","Est souvent de résolution spontanée"],"AD"],
    [2026,2,"Dermohypodermites","Le traitement de la dermohypodermite nécrosante repose sur certains critères, lesquels ?",["Il doit être urgent et repose uniquement sur une bi-antibiothérapie synergique","Le traitement chirurgical doit être urgent associé à une antibiothérapie","L'association synergique d'une triple antibiothérapie visant à éviter les résistances","Une greffe de peau est programmée après guérison"],"BD"],
    [2026,2,"Rubéole / Toxoplasmose","La toxoplasmose est une anthropozoonose qui se transmet par :",["La consommation de lait cru","La consommation de kystes dans la viande mal cuite","Le contact avec le chat","Voie materno-fœtale"],"BCD"],

    // 2026 - Rotation 1
    [2026,1,"TD 05. CAT devant une Coqueluche","La coqueluche est une maladie :",["Due à Bordetella pertussis","Non contagieuse","À déclaration obligatoire","Immunisante de façon définitive et durable"],"AC"],
    [2026,1,"Dermohypodermites","Quel est le traitement des Dermohypodermites Bactériennes Aiguës Nécrosantes (DHBN) et Fasciites Nécrosantes (FN) ?",["Traitement médico-chirurgical urgent","Débridement chirurgical large de l'ensemble des tissus nécrosés","Antibiotherapie IV à fortes doses","Repos au lit et surélévation du membre infecté uniquement"],"ABC"],
    [2026,1,"Paludisme","Quels sont les modes de transmission du paludisme ? Cochez les réponses exactes.",["Piqûre de l'anophèle femelle","Piqûre du phlébotome femelle","(Option C non fournie)","(Option D non fournie)"],"A"],
    [2026,1,"TD 02. Règles de prescription des ATB","Les risques d'une antibiothérapie inadéquate comprennent :",["Émergence de résistances bactériennes","Retard au diagnostic étiologique","Effets indésirables inutiles","Réduction de la durée d'hospitalisation"],"ABC"],
    [2026,1,"FBM","La fièvre boutonneuse méditerranéenne est transmise par :",["La tique du genre Rhipicephalus sanguineus","L'anophèle","Le phlébotome","La puce du rat"],"A"],
    [2026,1,"Amibiase","L'agent responsable de l'ambiasse est :",["Entamoeba histolytica","Giardia lamblia","Cryptosporidium parvum","Trichomonas vaginalis"],"A"],
    [2026,1,"Fièvre typhoïde et paratyphoïde","Cas clinique: Homme de 25 ans, au retour d'un voyage en Inde, consulte pour une fièvre progressive depuis 7 jours...",["Brucellose aiguë septicémique","Fièvre Typhoïde à son premier septénaire","Paludisme dans sa primo-invasion","Tuberculose dans sa primo-infection"],"B"],
    [2026,1,"Brucellose","Quel est le principal réservoir de Brucella melitensis ?",["Vaches et chevaux","Chiens et chats","Moutons et chèvres","Porcs et volailles"],"C"],

    // 2025 - Rotation 3
    [2025,3,"TD 05. CAT devant une Coqueluche","La Coqueluche est une toxinfection respiratoire due à (cochez les réponses justes) :",["Bacille de Bordet-Gengou","Vibrion cholerae El Tor","Bordetella pertussis","Bordetella Parapertussis"],"AB"],
    [2025,3,"Cholera","Le Choléra est une :",["Toxi-infection respiratoire due au Vibrio cholerae","Maladie des mains sales","Urgence médicale et épidémiologique","Maladie du péril fécal"],"BC"],
    [2025,3,"Diphtérie","La diphtérie est une :",["Toxi-infection intestinale due au Corynebacterium diphteriae","Très contagieuse, immunisante de déclaration obligatoire","Secondaire au Klebs-Loeffler toxinopositif","Survient à tout âge"],"D"],
    [2025,3,"Brucellose","Les antibiotiques actifs sur les Brucelles sont :",["Les bêta-lactamines","Les cyclines","Les fluoroquinolones","Les phénicolés"],"C"],
    [2025,3,"Tétanos","Quel germe est responsable de la maladie du tétanos ?",["Une bactérie gram négatif aéro-anaérobie : Clostridium tétani","Une bactérie gram positif anaérobie strict : Clostridium tétani","Une bactérie gram négatif aérobie strict : Clostridium tétani","Une bactérie gram positif anaérobie strict : Clostridium difficile"],"AC"],
    [2025,3,"Paludisme","Le paludisme est une maladie infectieuse :",["Transmise par un vecteur l'anophèle mâle","Dû à un protozoaire du genre Plasmodium","Maladie ubiquitaire touchant toute l'Algérie","Touchant le globule blanc"],"B"]
  ];

  const groups = new Map();
  RAW_PART_2.forEach((row, i) => {
    const [year, rot, lesson, question, opts, ansStr] = row;
    const session = rot === 0 ? "Rattrapage" : `${rot}ème Rotation`;
    const key = `p2-${year}-r${rot}`;
    if (!groups.has(key)) {
      groups.set(key, {
        id: `infectieux-${year}-r${rot}-p2`,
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
      id: `inf-p2-${year}-r${rot}-q${i + 1}`,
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
