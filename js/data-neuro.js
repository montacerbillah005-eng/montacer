/* ==========================================================================
   Moon Q — Neurologie Dataset (CAT ECOS — chaque CAT séparée)
   File: js/data-neuro.js
   ========================================================================== */

window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [], cat: [] };
window.MOON_Q_DATA.lessons = Array.isArray(window.MOON_Q_DATA.lessons)
  ? window.MOON_Q_DATA.lessons
  : [];
window.MOON_Q_DATA.exams = Array.isArray(window.MOON_Q_DATA.exams)
  ? window.MOON_Q_DATA.exams
  : [];
window.MOON_Q_DATA.mindMaps = Array.isArray(window.MOON_Q_DATA.mindMaps)
  ? window.MOON_Q_DATA.mindMaps
  : [];
window.MOON_Q_DATA.cat = Array.isArray(window.MOON_Q_DATA.cat)
  ? window.MOON_Q_DATA.cat
  : [];

const NEURO_CAT_BATCH = [
  {
    id: "neuro-cat-cephalees",
    module: "Neuro",
    title: "CAT ECOS — Céphalées",
    context: "Évaluation d'une céphalée aiguë ou subaiguë (éliminer les causes graves puis traitement symptomatique).",
    redFlags: "Céphalées douteuses : HIC, méningite, hémorragie cérébrale, thrombophlébite, dissection, Horton (>50 ans), glaucome aigu, sinusite.",
    steps: [
      {
        label: "1. Céphalées douteuses (explorations)",
        points: [
          "IRM (HIC), PL (méningite, hémorragie cérébrale), angioscanner (thrombophlébite, dissection artérielle cervicale).",
          "VS et CRP (céphalée subaiguë > 50 ans : maladie de Horton), FO (glaucome aigu), radiologie de la face (sinusite)."
        ]
      },
      {
        label: "2. Traitement",
        points: [
          "Maladie de Horton : Cortancyl 1 mg/kg/j pendant 3 semaines puis dégression progressive.",
          "Céphalée simple : Paracétamol cp/inj (max 6 g/j) ou Diantalvic gél (2 gél x3/j)."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-migraine-algies-vasculaires",
    module: "Neuro",
    title: "CAT ECOS — Migraine et algies vasculaires de la face",
    context: "Prise en charge des crises migraineuses et algies vasculaires de la face.",
    redFlags: "Vérifier contre-indications aux dérivés ergotés et antalgiques associés.",
    steps: [
      {
        label: "1. Traitement de crise / fond",
        points: [
          "Efferalgan codéine 500 mg efferv (2 cp x2/j) ou Diantalvic gél (2 gél x3/j) ; Aspégic sachet 500 mg (1 sac x2/j).",
          "Sanmigran 0,5 mg cp (1 cp/j le soir x3 j, puis x2/j, puis x3/j au 7e j) ou DHE sol buvable (30 gttes x3/j adulte ; 10-15 gttes x3/j enfant avant repas)."
        ]
      },
      {
        label: "2. Adjuvants",
        points: [
          "Primpéran cp 10 mg : 3 cp/j selon clinique."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-nevralgie-trijumeau",
    module: "Neuro",
    title: "CAT ECOS — Névralgie du trijumeau",
    context: "Douleur neuropathique paroxystique du territoire trigéminal.",
    redFlags: "Surveillance des effets indésirables et adaptation progressive par paliers.",
    steps: [
      {
        label: "1. Traitement médicamenteux",
        points: [
          "Tégrétol cp 200 mg : 200 mg/j pendant 3 jours, puis +100 mg chaque 3-7 jours jusqu'à 800-1200 mg/j (max 2000 mg/j)."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-paralysie-faciale-peripherique",
    module: "Neuro",
    title: "CAT ECOS — Paralysie faciale périphérique isolée",
    context: "Protection oculaire stricte et traitement symptomatique.",
    redFlags: "Risque de kératite/ulcération cornéenne en l'absence d'occlusion palpébrale.",
    steps: [
      {
        label: "1. Soins oculaires diurnes & nocturnes",
        points: [
          "Journée : larmes artificielles (1 gtte x8/j), Vit B12 (1 gtte x4/j).",
          "Soir : Vit A pommade ophtalmique au coucher (+ occlusion des paupières)."
        ]
      },
      {
        label: "2. Options thérapeutiques",
        points: [
          "Selon protocoles : Solupred 20 mg cp (1 mg/kg/j x8 j puis dégression sur 3 semaines), vasodilatateurs selon indication."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-tremblement-essentiel",
    module: "Neuro",
    title: "CAT ECOS — Tremblement essentiel de l'adulte",
    context: "Prise en charge symptomatique du tremblement d'action/postural.",
    redFlags: "Vérifier contre-indications aux bêtabloquants/barbituriques.",
    steps: [
      {
        label: "1. Traitement",
        points: [
          "Gardénal : 50 mg/j en prise unique (2-3 mg/kg/j).",
          "Alternative : Avlocardyl cp 40 mg (80-240 mg/j)."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-crampes",
    module: "Neuro",
    title: "CAT ECOS — Crampes",
    context: "Traitement symptomatique et hydratation.",
    redFlags: "Rechercher troubles hydro-électrolytiques ou étiologie sous-jacente.",
    steps: [
      {
        label: "1. Conduite à tenir",
        points: [
          "Myolastan cp : 2 cp/j pendant 10 jours.",
          "SSI 0,9% : perfusion de 250 cc."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-crise-epilepsie",
    module: "Neuro",
    title: "CAT ECOS — Crise d'épilepsie",
    context: "Sécurisation des voies aériennes, arrêt de la crise, traitement de fond et éducation.",
    redFlags: "Grand mal / état de mal : matériel d'intubation à proximité, risque d'hypoxie.",
    steps: [
      {
        label: "1. Mesures immédiates",
        points: [
          "PLS, LVAS (canule de Guédel ; intubation/ventilation si grand mal), VVP, restriction hydrique."
        ]
      },
      {
        label: "2. Traitement de la crise & grand mal",
        points: [
          "Rivotril inj 1 mg (IVL/IM, à renouveler après 5 min) ou Valium inj 10 mg (IR ou 10-20 mg IVL/IM).",
          "Grand mal : Rivotril + Gardénal inj (20 mg/kg/20 min IVL dans SSI 0,9%) ; si échec (intubé) : Pentothal ou Thiopental."
        ]
      },
      {
        label: "3. Traitement de fond & conseils",
        points: [
          "Généralisée TC / partielle : Dépakine 500 mg ou Tégrétol 200 mg LP ; petit mal : Dépakine (15→30 mg/kg/j).",
          "Éviter alcool, manque de sommeil, lumière intermittente ; conduite auto après 6 mois sans crise ; arrêt progressif après 2 ans sans crise."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-traumatisme-cranien",
    module: "Neuro",
    title: "CAT ECOS — Traumatisme crânien grave",
    context: "Urgence vitale relevant de la réanimation.",
    redFlags: "Perte de conscience, détresse respiratoire, hémorragie, HTIC.",
    steps: [
      {
        label: "1. Urgence & imagerie",
        points: [
          "2 VVP (SSI 0,9%, macromolécules si hémorragie), intubation/ventilation + Guédel (6 L/min) si coma, à jeun, restriction hydrique, demi-assis, minerve.",
          "Radiologie : crâne F/P, C1-C2 bouche ouverte, TLT, scanner cérébral."
        ]
      },
      {
        label: "2. Traitement médical",
        points: [
          "Solumédrol inj (120-500 mg/j IVL), Perfalgan (2-6 fl), Clamoxyl 1 g inj (3 g IVD), SAT si indication.",
          "Mannitol 10% (500-1000 ml/24h IVL en milieu spécialisé) ou Citicoline 500 mg/4 ml (500-750 mg/24h)."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-avc-hemorragique",
    module: "Neuro",
    title: "CAT ECOS — AVC hémorragique",
    context: "Urgence neurologique : hospitalisation immédiate.",
    redFlags: "Troubles de conscience, HTA sévère, coagulopathie/anticoagulants.",
    steps: [
      {
        label: "1. Mesures d'urgence & diagnostic",
        points: [
          "O2 (6 L/min), intubation/ventilation + Guédel si coma, SNG, position demi-assise, restriction hydrique.",
          "Scanner ou IRM cérébrale (examen de certitude) ; avis neurochirurgical si indication."
        ]
      },
      {
        label: "2. Contrôle tensionnel & hémostase",
        points: [
          "Loxen 1-5 mg IVSE ; Mannitol 20% (usage très spécialisé) ; Rivotril IVL si convulsion.",
          "Thrombopénie : concentré plaquettaire ; anticoagulants : sulfate de protamine ; AVK : Vit K ou PPSB."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-avc-ischemique",
    module: "Neuro",
    title: "CAT ECOS — AVC ischémique",
    context: "Hospitalisation urgente (< 3h), bilan étiologique, prophylaxie et rééducation.",
    redFlags: "Éliminer un AVC hémorragique par IRM/TDM avant anticoagulation/thrombolyse.",
    steps: [
      {
        label: "1. Phase aiguë & reperfusion",
        points: [
          "VVP, SG 5%, Aspirine 1 g IV (Ranitidine 50 mg si ulcéreux), O2 (4 L/min), demi-assis (30°), Loxen si TA > 200/120 mmHg.",
          "IRM urgente ; Héparine IVSE (300-500 UI/kg/j) ou HBPM ; Thrombolyse (Actilyse) si < 3h (18-85 ans) avec précaution."
        ]
      },
      {
        label: "2. Bilan, prophylaxie & kinésithérapie",
        points: [
          "Bilan : ECG, glycémie, TLT, FNS/TP/TCK/plaquettes, bilan rénal/hépatique/lipidique, écho-doppler TSA/DTC, ETT/ETO.",
          "Prophylaxie : Aspégic 250 mg ou Plavix 75 mg, contrôle HTA/dyslipidémie/tabac ; kinésithérapie précoce (6-12 mois)."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-meningites",
    module: "Neuro",
    title: "CAT ECOS — Méningites",
    context: "Antibiothérapie probabiliste urgente puis adaptation microbiologique, formes virales et mycosiques.",
    redFlags: "Purpura fulminans, détresse respiratoire, œdème cérébral, convulsions.",
    steps: [
      {
        label: "1. Méningite purulente (probabiliste & adaptation)",
        points: [
          "VVP, ventilation, lutte anti-œdème ; Clamoxyl (200 mg/kg/j) ou Claforan (200-300 mg/kg/j) ou Rocéphine (70-100 mg/kg/j) ; Dexaméthasone 10 mg avant ATB.",
          "Adaptation : méningocoque (7-10 j), pneumocoque (2 sem + vancomycine), Listeria (3 sem + gentamicine), BGN (4 sem), TB (12 mois) ; prophylaxie (spiramycine/rifampicine)."
        ]
      },
      {
        label: "2. Méningites virales & mycosiques",
        points: [
          "Virale : Zovirax (15 mg/kg/8h IVL 2-3 sem), Rivotril/Gardénal si besoin.",
          "Mycosiques : Candida (Ancotil/Fungizone 4-8 sem), Cryptococcose (Fungizone/Ancotil/Triflucan 6-8 sem)."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-comas-non-traumatiques",
    module: "Neuro",
    title: "CAT ECOS — Comas non traumatiques",
    context: "Stabilisation ABC, test glycémique systématique, antidotes et bilan étiologique.",
    redFlags: "Détresse respiratoire, collapsus, hypoglycémie, coma fébrile/méningé.",
    steps: [
      {
        label: "1. Stabilisation & antidotes",
        points: [
          "LVAS (intubation/ventilation si besoin), VVP, dextro ; 20 ml G30% IVD systématique ; sonde gastrique et vésicale ; nursing/prévention.",
          "Vit B1 dans G5% (éthylisme) ; Naloxone (Narcan) si opiacés ; Flumazénil (Anexate) si benzodiazépines."
        ]
      },
      {
        label: "2. Examens clinique, bio & imagerie",
        points: [
          "Constantes et examen neurologique complet.",
          "Bilan : ionogramme, urée/créat, glycémie, calcémie, NFS, bilan hépatique, GDS, toxiques, hémocultures/ECBU ; ECG, TLT, scanner cérébral, PL, EEG."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-guillain-barre",
    module: "Neuro",
    title: "CAT ECOS — Syndrome de Guillain-Barré",
    context: "Polyradiculonévrite aiguë inflammatoire : surveillance respiratoire/autonome et bilan.",
    redFlags: "Atteinte respiratoire, troubles du rythme/bradycardie sévère.",
    steps: [
      {
        label: "1. Phase aiguë",
        points: [
          "SG 5% 1500 cc/j, NaCl 6 g/l, KCl 2 g/l, Vit B1-B6 ; anticoagulation préventive (Calci­parine/Héparine) ; Atropine si bradycardie ; SNG & kinésithérapie."
        ]
      },
      {
        label: "2. Bilan complémentaire",
        points: [
          "Ionogramme, glycémie, FNS/plaquettes/TP/TCK, PL, sérologies (HIV, Lyme, HBs), GDS, ECG, TLT, ECBU, EMG (bloc/ralentissement)."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-sclerose-en-plaques",
    module: "Neuro",
    title: "CAT ECOS — Sclérose en plaques",
    context: "Traitement des poussées, symptômes associés et traitement de fond.",
    redFlags: "Poussée sévère, rétention urinaire, infections intercurrentes.",
    steps: [
      {
        label: "1. Poussée & symptômes",
        points: [
          "Solumédrol bolus (1-1,5 g/j sur 2h x3 j) + KCl ; spasticité (Baclofène/Dantrolène) ; troubles urinaires (Ditropan/Xatral) ; douleur (Tégrétol)."
        ]
      },
      {
        label: "2. Fond & explorations",
        points: [
          "Immunosuppresseurs (Imurel + contrôle hématologique) ou immunomodulateurs (Rebif/copolymère).",
          "IRM, potentiels évoqués multimodaux (PEA, PEV, PES, PEM), LCR, sérologies et bilan métabolique."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-neuropathies-peripheriques-diffuses",
    module: "Neuro",
    title: "CAT ECOS — Neuropathies périphériques diffuses",
    context: "Traitement étiologique/carentiel et éviction toxique.",
    redFlags: "Intoxications (métaux lourds, organophosphorés) et carences sévères.",
    steps: [
      {
        label: "1. Carences & métabolique",
        points: [
          "Alcoolo-carentielle : Vit B1 500 mg IM (21-30 j), Vit B1-B6, sevrage ; diabétique : équilibre glycémique + B1-B6 ; folates : Spéciafoldine ; isoniazide : Vit B6."
        ]
      },
      {
        label: "2. Toxiques / métaux lourds",
        points: [
          "Arsenic/mercure/or : Dimercaprol (BAL) ; organophosphorés : Pralidoxine (Contrathion) ; plomb : EDTA calcique + SSI 0,9%."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-asthenie",
    module: "Neuro",
    title: "CAT ECOS — Asthénie",
    context: "Démarche diagnostique étiologique systématique.",
    redFlags: "Fièvre/souffle (endocardite), signes d'anémie sévère ou déficit focal.",
    steps: [
      {
        label: "1. Bilan étiologique",
        points: [
          "FNS, VS, ionogramme, calcémie, kaliémie, bilan martial, CPK, glycémie, TSH.",
          "EMG (si atteinte musculaire), hémocultures, échocardiographie si suspicion d'endocardite d'Osler."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-vertiges",
    module: "Neuro",
    title: "CAT ECOS — Vertiges",
    context: "Soulagement symptomatique et repos.",
    redFlags: "Signes centraux neurologiques associés (à explorer en urgence).",
    steps: [
      {
        label: "1. Traitement & repos",
        points: [
          "Tanganil IVD lente (renouvelable 1 fois si persistance), Primpéran (1 cp x3/j), Serc 8 mg ou Vastarel 20 mg (1 cp x3/j pendant 1 mois).",
          "Repos au lit et arrêt de travail."
        ]
      }
    ]
  },
  {
    id: "neuro-cat-complications-alcoolisme",
    module: "Neuro",
    title: "CAT ECOS — Complications neurologiques de l'alcoolisme",
    context: "Prise en charge aiguë (ivresse, coma, delirium, Gayet-Wernicke, sevrage) et chronique.",
    redFlags: "Hypoglycémie, Gayet-Wernicke (ne pas donner SG5% seul avant Vit B1), risque suicidaire en delirium tremens, cirrhose.",
    steps: [
      {
        label: "1. Urgences aiguës",
        points: [
          "Ivresse pathologique : SG30% + glucagon, sédatif ; coma éthylique : VVP, LVAS, G30%, macromolécules, Vit B1/B6/PP + bilan/TDM si chute.",
          "Delirium tremens : SSI 0,9% + SG, vitamines, Valium (précaution IH) ; Gayet-Wernicke : Vit B1 (500 mg-1 g) + SSI 0,9% (éviter SG5% seul)."
        ]
      },
      {
        label: "2. Sevrage & formes chroniques",
        points: [
          "Sevrage : SG5%/SSI, Vit B1/B6/PP, Valium (éviter si cirrhose) ; neuropathie : vitamines + Spéciafoldine (Rivotril/amitriptyline si douleur).",
          "Atrophie cérébelleuse : sevrage + marche ; Marchiafava-Bignami : symptomatique ; myélinolyse centro-pontine : pronostic sombre."
        ]
      }
    ]
  }
];

const existingNeuroCatIds = new Set(window.MOON_Q_DATA.cat.map((c) => c && c.id));
for (const item of NEURO_CAT_BATCH) {
  if (!existingNeuroCatIds.has(item.id)) {
    window.MOON_Q_DATA.cat.push(item);
    existingNeuroCatIds.add(item.id);
  }
}

if (typeof window.renderDashboard === "function") {
  window.renderDashboard();
}
if (window.state && window.state.currentView === "lessons") {
  if (window.state.section === "cat" && typeof window.renderCatView === "function") {
    window.renderCatView();
  } else if (window.state.section === "mindmaps" && typeof window.renderMindMapsView === "function") {
    window.renderMindMapsView();
  } else if (window.state.section === "qcm" && typeof window.renderQcmView === "function") {
    window.renderQcmView();
  } else if (typeof window.renderLessonsView === "function") {
    window.renderLessonsView();
  }
}
