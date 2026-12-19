/* ==========================================================================
   Moon Q — Neurologie Dataset (CAT ECOS — Mode Étude / Contenu Intégral)
   File: js/data-neuro.js
   ========================================================================== */

(function initNeuroDataset() {
  const NEURO_CAT_BATCH = [
    {
      id: "neuro-cat-cephalees",
      module: "Neuro",
      title: "1. CEPHALÉES",
      context: "Fiche de révision ECOS — Neurologie (Page 1)",
      redFlags: "Céphalées douteuses : HIC, méningite, hémorragie cérébrale, thrombophlébite, dissection, Horton (>50 ans), glaucome aigu, sinusite.",
      steps: [
        {
          label: "A) Céphalées douteuses",
          points: [
            "IRM (HIC), PL (méningite, hémorragie cérébrale), angioscanner (thrombophlébite, dissection artérielle cervicale), VS et CRP (> 50 ans : maladie de Horton), FO (glaucome aigu), radiologie de la face (sinusite).",
            "NB : trt de la maladie de Horton : cortancyl 1 mg/kg/j pdt 3 semaines puis diminuer la dose progressivement."
          ]
        },
        {
          label: "B) Simple",
          points: [
            "1- paracétamol cp ou inj : ne pas dépasser 6 g/j.",
            "Ou : 1- diantalvic gél : 2 gél x3/j."
          ]
        }
      ],
      rawText: "CEPHALÉES : A) IRM, PL, angioscanner, VS/CRP (Horton), FO, radio face. NB: cortancyl 1 mg/kg/j. B) paracétamol (max 6g/j) ou diantalvic."
    },
    {
      id: "neuro-cat-migraine-algies-vasculaires",
      module: "Neuro",
      title: "2. MIGRAINE ET ALGIES VASCULAIRES DE LA FACE",
      context: "Fiche de révision ECOS — Neurologie (Page 1)",
      redFlags: "",
      steps: [
        {
          label: "Traitement",
          points: [
            "1- efferalgan codéine 500mg efferv : 2cp x2/j. Ou : diantalvic gél : 2gél x3/j.",
            "2- aspégic sachet 500mg : 1sac x2/j.",
            "3- sanmigran 0,5mg cp : 1cp/j le soir x3j, puis x2/j, puis x3/j au 7e j. Ou : DHE sol buvable : 30gttes x3/j adulte (10-15 enfant).",
            "4- primpéran cp 10mg : 3cp/j."
          ]
        }
      ],
      rawText: "MIGRAINE ET ALGIES VASCULAIRES DE LA FACE : efferalgan codéine, diantalvic, aspégic, sanmigran / DHE, primpéran."
    },
    {
      id: "neuro-cat-nevralgie-trijumeau",
      module: "Neuro",
      title: "3. NEVRALGIE DU TRIJUMEAU",
      context: "Fiche de révision ECOS — Neurologie (Page 1)",
      redFlags: "",
      steps: [
        {
          label: "Posologie",
          points: [
            "1- tégrétol cp 200mg : 200mg/j pdt 3j puis +100mg chaque 3-7j jusqu'à 800-1200mg/j (max 2000mg/j)."
          ]
        }
      ],
      rawText: "NEVRALGIE DU TRIJUMEAU : tégrétol 200mg/j -> 800-1200mg/j (max 2000mg/j)."
    },
    {
      id: "neuro-cat-paralysie-faciale-peripherique",
      module: "Neuro",
      title: "4. PARALYSIE FACIALE PÉRIPHÉRIQUE ISOLÉE",
      context: "Fiche de révision ECOS — Neurologie (Page 1)",
      redFlags: "",
      steps: [
        {
          label: "Traitement symptomatique",
          points: [
            "Journée : larmes artificielles (1gtte x8/j), vit B12 (1gtte x4/j).",
            "Soir : vit A pde oph au coucher (+ occlusion des paupières).",
            "Solupred 20mg cp : 1 mg/kg/j pdt 8j puis dégression sur 3 semaines ; vasodilatateurs selon avis."
          ]
        }
      ],
      rawText: "PARALYSIE FACIALE PÉRIPHÉRIQUE ISOLÉE : larmes artificielles, vit B12, vit A pde oph, solupred."
    },
    {
      id: "neuro-cat-tremblement-essentiel",
      module: "Neuro",
      title: "5. TREMBLEMENT ESSENTIEL DE L'ADULTE",
      context: "Fiche de révision ECOS — Neurologie (Page 1)",
      redFlags: "",
      steps: [
        {
          label: "Traitement",
          points: [
            "1- gardénal : 50mg/j en prise unique (2-3 mg/kg/j). Ou : avlocardyl cp 40mg : 80-240mg/j."
          ]
        }
      ],
      rawText: "TREMBLEMENT ESSENTIEL : gardénal ou avlocardyl."
    },
    {
      id: "neuro-cat-crampes",
      module: "Neuro",
      title: "6. CRAMPES",
      context: "Fiche de révision ECOS — Neurologie (Page 1)",
      redFlags: "",
      steps: [
        {
          label: "Traitement",
          points: [
            "1- myolastan cp : 2cp/j/10j. 2- SSI 0,9% : perfusion 250cc."
          ]
        }
      ],
      rawText: "CRAMPES : myolastan + SSI 0,9%."
    },
    {
      id: "neuro-cat-crise-epilepsie",
      module: "Neuro",
      title: "7. CRISE D'ÉPILEPSIE",
      context: "Fiche de révision ECOS — Neurologie (Page 2)",
      redFlags: "Grand mal : matériel d'intubation à proximité.",
      steps: [
        {
          label: "Urgence & crise",
          points: [
            "PLS, LVAS (Guédel ; intubation si grand mal), VVP, restriction hydrique.",
            "Rivotril 1mg IVL/IM (à renouveler après 5 min) ou Valium 10mg. Grand mal : Gardénal 20mg/kg/20min IVL ; si échec : Pentothal / Thiopental."
          ]
        },
        {
          label: "Fond & conseils",
          points: [
            "Dépakine 500mg / Tégrétol 200mg LP. Éviter alcool, manque de sommeil, lumière intermittente ; conduite auto après 6 mois sans crise ; arrêt progressif après 2 ans."
          ]
        }
      ],
      rawText: "CRISE D'ÉPILEPSIE : PLS, rivotril/valium, gardénal, dépakine/tégrétol, conseils."
    },
    {
      id: "neuro-cat-traumatisme-cranien",
      module: "Neuro",
      title: "8. TRAUMATISME CRÂNIEN (GRAVE)",
      context: "Fiche de révision ECOS — Neurologie (Page 2)",
      redFlags: "Réanimation.",
      steps: [
        {
          label: "Urgence & traitement",
          points: [
            "2 VVP, intubation/ventilation + Guédel (6L/min), à jeun, restriction hydrique, demi-assis, minerve ; radio crâne/C1-C2/TLT/TDM.",
            "Solumédrol, Perfalgan, Clamoxyl, SAT, Mannitol 10% ou Citicoline."
          ]
        }
      ],
      rawText: "TRAUMATISME CRÂNIEN : 2 VVP, intubation, TDM, solumédrol, perfalgan, clamoxyl, mannitol."
    },
    {
      id: "neuro-cat-avc-hemorragique",
      module: "Neuro",
      title: "9. AVC HÉMORRAGIQUE",
      context: "Fiche de révision ECOS — Neurologie (Page 3)",
      redFlags: "Hospitalisation urgente.",
      steps: [
        {
          label: "Prise en charge",
          points: [
            "O2 6L/min, intubation si coma, SNG, demi-assis, restriction hydrique, Loxen 1-5mg IVSE, Mannitol 20%, Rivotril si convulsion, sulfate de protamine / Vit K / PPSB, TDM/IRM."
          ]
        }
      ],
      rawText: "AVC HÉMORRAGIQUE : O2, Loxen, Mannitol, hémostase, TDM/IRM."
    },
    {
      id: "neuro-cat-avc-ischemique",
      module: "Neuro",
      title: "10. AVC ISCHÉMIQUE",
      context: "Fiche de révision ECOS — Neurologie (Page 3)",
      redFlags: "Délai < 3h — IRM urgente.",
      steps: [
        {
          label: "Phase aiguë & prophylaxie",
          points: [
            "VVP, SG 5%, Aspirine 1g IV, O2 4L/min, demi-assis 30°, Loxen si TA > 200/120 ; Héparine/HBPM/AVK ; Actilyse si < 3h ; bilan + écho-doppler + ETT/ETO.",
            "Aspégic 250mg ou Plavix 75mg + kinésithérapie précoce."
          ]
        }
      ],
      rawText: "AVC ISCHÉMIQUE : aspirine, IRM, héparine/actilyse, bilan, prophylaxie, kinésithérapie."
    },
    {
      id: "neuro-cat-meningites",
      module: "Neuro",
      title: "11. MÉNINGITES",
      context: "Fiche de révision ECOS — Neurologie (Pages 4–5)",
      redFlags: "Traitement probabiliste sans attendre.",
      steps: [
        {
          label: "Purulente, virale & mycosiques",
          points: [
            "Clamoxyl / Claforan / Rocéfine + Dexaméthasone + adaptation microbiologique + prophylaxie (spiramycine/rifampicine).",
            "Virale : Zovirax. Mycosiques : Candida / Cryptococcose."
          ]
        }
      ],
      rawText: "MÉNINGITES : C3G, dexaméthasone, adaptation, prophylaxie, zovirax, antifongiques."
    },
    {
      id: "neuro-cat-comas-non-traumatiques",
      module: "Neuro",
      title: "12. COMAS NON TRAUMATIQUES",
      context: "Fiche de révision ECOS — Neurologie (Page 6)",
      redFlags: "G30% 20ml IVD systématique ; Vit B1 si éthylisme.",
      steps: [
        {
          label: "CAT & bilan",
          points: [
            "LVAS, VVP, dextro, G30%, SNG, sonde vésicale, Naloxone/Anexate, bilans, TDM, PL, EEG."
          ]
        }
      ],
      rawText: "COMAS NON TRAUMATIQUES : LVAS, G30%, antidotes, bilans, TDM, PL, EEG."
    },
    {
      id: "neuro-cat-guillain-barre",
      module: "Neuro",
      title: "13. SYNDROME DE GUILLAIN-BARRÉ",
      context: "Fiche de révision ECOS — Neurologie (Page 7)",
      redFlags: "Surveillance respiratoire et cardiaque.",
      steps: [
        {
          label: "Traitement & bilan",
          points: [
            "SG5%, Vit B1-B6, NaCl, KCl, Calciparine/Héparine, Atropine, SNG, kinésithérapie ; bilan + EMG."
          ]
        }
      ],
      rawText: "GUILLAIN-BARRÉ : SG5%, B1-B6, anticoagulation, atropine, EMG."
    },
    {
      id: "neuro-cat-sclerose-en-plaques",
      module: "Neuro",
      title: "14. SCLÉROSE EN PLAQUES",
      context: "Fiche de révision ECOS — Neurologie (Page 7)",
      redFlags: "IRM + PE multimodaux.",
      steps: [
        {
          label: "Poussée & fond",
          points: [
            "Solumédrol bolus + KCl + symptomatique ; Imurel / Rebif ; IRM, PE, LCR."
          ]
        }
      ],
      rawText: "SEP : solumédrol, imurel/rebif, IRM, PE, LCR."
    },
    {
      id: "neuro-cat-neuropathies-peripheriques-diffuses",
      module: "Neuro",
      title: "15. NEUROPATHIES PÉRIPHÉRIQUES DIFFUSES",
      context: "Fiche de révision ECOS — Neurologie (Page 8)",
      redFlags: "",
      steps: [
        {
          label: "Étiologies",
          points: [
            "Alcoolo-carentielle (B1/B6), diabétique, folates, métaux lourds (BAL, EDTA), organophosphorés (Contrathion), isoniazide (B6)."
          ]
        }
      ],
      rawText: "NEUROPATHIES PÉRIPHÉRIQUES : B1/B6, BAL, EDTA, contrathion."
    },
    {
      id: "neuro-cat-asthenie",
      module: "Neuro",
      title: "16. ASTHÉNIE",
      context: "Fiche de révision ECOS — Neurologie (Page 8)",
      redFlags: "",
      steps: [
        {
          label: "Bilan",
          points: [
            "FNS, VS, ionogramme, calcémie, kaliémie, bilan martial, CPK, EMG, glycémie, TSH, hémocultures, ETT."
          ]
        }
      ],
      rawText: "ASTHÉNIE : FNS, VS, iono, CPK, TSH, ETT."
    },
    {
      id: "neuro-cat-vertiges",
      module: "Neuro",
      title: "17. VERTIGES",
      context: "Fiche de révision ECOS — Neurologie (Page 8)",
      redFlags: "",
      steps: [
        {
          label: "Traitement",
          points: [
            "Tanganil IVD lente, Primpéran, Serc 8mg / Vastarel 20mg, repos et arrêt de travail."
          ]
        }
      ],
      rawText: "VERTIGES : Tanganil, Primpéran, Serc/Vastarel."
    },
    {
      id: "neuro-cat-complications-alcoolisme",
      module: "Neuro",
      title: "18. COMPLICATIONS NEUROLOGIQUES DE L'ALCOOLISME",
      context: "Fiche de révision ECOS — Neurologie (Pages 9–10)",
      redFlags: "Gayet-Wernicke : SSI 0,9% (pas de SG5% seul).",
      steps: [
        {
          label: "Aiguës & chroniques",
          points: [
            "Ivresse, coma éthylique, delirium tremens, Gayet-Wernicke (Vit B1 + SSI), sevrage, neuropathie, atrophie cérébelleuse, Marchiafava-Bignami."
          ]
        }
      ],
      rawText: "ALCOOLISME : ivresse, coma, delirium, Gayet-Wernicke, sevrage."
    }
  ];

  try {
    window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [], cat: [] };
    if (typeof window.registerMoonQBatch === "function") {
      window.registerMoonQBatch("cat", NEURO_CAT_BATCH);
    } else {
      window.MOON_Q_DATA.cat = Array.isArray(window.MOON_Q_DATA.cat)
        ? window.MOON_Q_DATA.cat.concat(NEURO_CAT_BATCH)
        : NEURO_CAT_BATCH.slice();
    }
  } catch (err) {
    console.error("data-neuro.js error:", err);
  }
})();
