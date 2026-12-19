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
      redFlags: "Céphalées douteuses : HIC, méningite, hémorragie cérébrale, thrombophlébite cérébrale, dissection artérielle cervicale, Horton (>50 ans), glaucome aigu, sinusite.",
      steps: [
        {
          label: "A) Céphalées douteuses",
          points: [
            "► On peut faire selon la clinique : IRM (HIC), PL (cas de méningite, hémorragie cérébrale), angioscanner (thrombophlébite cérébrale, dissection artérielle cervicale), VS et CRP (céphalée subaiguë chez un sujet > 50 ans « maladie de Horton »), FO (glaucome aigu), radiologie de la face (sinusite).",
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
      rawText: `CEPHALÉES :
A)-céphalées douteuses :
► On peut faire selon la clinique: IRM (HIC), PL (cas de méningite, hémorragie cérébrale), angioscanner (thrombophlebite cérébrale, dissection artérielle cervicale), Vs et CRP (céphalée subaiguë chez un sujet plus de 50ans <<< maladie de Horton »), FO (glaucome aigu), radiologie de la face (sinusite).
NB: trt de la maladie de Horton: cortancyl 1 mg/kg/j pdt 3 semaines puis diminué la dose progressivement.
B)- simple:
1-paracétamol cp ou inj: ne pas dépasser 6 g/j.
Ou:
1-diantalvic gél: 2gel x3/j.`
    },
    {
      id: "neuro-cat-migraine-algies-vasculaires",
      module: "Neuro",
      title: "2. MIGRAINE ET ALGIES VASCULAIRES DE LA FACE",
      context: "Fiche de révision ECOS — Neurologie (Page 1)",
      redFlags: "",
      steps: [
        {
          label: "Traitement de crise & de fond",
          points: [
            "1- efferalgan codéine 500mg efferv : 2cp x2/j.",
            "Ou : 1- diantalvic gél : 2gél x3/j.",
            "2- aspégic sachet 500mg : 1sac x2/j.",
            "3- sanmigran 0,5mg cp : 1cp/j le soir les 3 premiers jours puis 1cp x2/j matin et soir puis le 7e jour 1cp x3/j matin midi et soir.",
            "Ou : 3- DHE (dihydroérgotamine) sol buvable : 30gttes x3/j avant les repas chez l'adulte et de 10-15 gttes x3/j chez l'enfant avant les repas.",
            "Plus ou moins : 4- primpéran cp 10mg : 3cp/j."
          ]
        }
      ],
      rawText: `MIGRAINE ET ALGIES VASCULAIRES DE LA FACE :
1-efferalgan codéine 500mg efferv: 2cp x2/j.
Ou:
1-diantalvic gél: 2gél x3/j.
2-aspégic sachet 500mg: 1sac x2/j.
3-sanmigran 0,5mg cp: 1cp/j le soir les 3 premier jours puis 1cp x2/j mati et soir puis le 7°jour 1cp x3/j matin midi et soir.
Ou:
3- DHE (dihydroérgotamine) sol buvable: 30gttes x3/j avant les repas chez l'adulte et de 10-15 gttes x3/j chez l'enfant avant les repas.
Plus ou moins :
4-primpéran cp 10mg: 3cp/j.`
    },
    {
      id: "neuro-cat-nevralgie-trijumeau",
      module: "Neuro",
      title: "3. NEVRALGIE DU TRIJUMEAU",
      context: "Fiche de révision ECOS — Neurologie (Page 1)",
      redFlags: "",
      steps: [
        {
          label: "Protocole & titration",
          points: [
            "1- tégrétol cp 200mg : 200mg/j pdt 3 jours puis augmenter par palier de 100mg chaque 3-7 jours jusqu'à une dose de 800mg à 1200mg/j (max 2000mg/j)."
          ]
        }
      ],
      rawText: `NEVRALGIE DU TRIJUMEAU :
1- tégrétol cp 200mg: 200mg/j pdt 3 jours puis augmenter par palier de 100mg chaque 3-7 jours jusqu'à une dose de 800mg à 1200mg/j (max 2000mg/j).`
    },
    {
      id: "neuro-cat-paralysie-faciale-peripherique",
      module: "Neuro",
      title: "4. PARALYSIE FACIALE PÉRIPHÉRIQUE ISOLÉE",
      context: "Fiche de révision ECOS — Neurologie (Page 1)",
      redFlags: "",
      steps: [
        {
          label: "*trt symptomatique — Journée & Soir",
          points: [
            "*pdt la journée : 1- larmes artificielles : 1gtte x8/j.",
            "2- vit B12 : 1gtte x4/j.",
            "*pdt le soir : 3- vit A pde oph : 1app au coucher, (+occlusion des paupières).",
            "Pour certains : 4- solupred 20mg cp : 1 mg/kg/j pdt 8 jours puis diminuer la dose progressivement sur 3 semaines.",
            "Pour d'autres : 5- vasodilatateurs."
          ]
        }
      ],
      rawText: `PARALYSIE FACIALE PÉRIPHÉRIQUE ISOLÉE :
*trt symptomatique:
*pdt la journée :
1-larmes artificielles: 1gtte x8/j.
2-vit B12: 1gtte x4/j.
*pdt le soir :
3-vit A pde oph: lapp au coucher, (+occlusion des paupières).
Pour certains :
4- solupred 20mg cp: 1 mg/kg/j pdt 8 jours puis diminuer la dose progressivement
Sur 3 semaines.
Pour d'autres :
5-vasodilatateurs.`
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
            "1- gardénal : 50mg/j en une seule prise soit 2-3 mg/kg/j.",
            "Ou : 1- avlocardyl cp 40mg : 80-240mg/j."
          ]
        }
      ],
      rawText: `TREMBLEMENT ESSENTIEL DE L'ADULTE :
1-gardénal: 50mg/j en une seule prise soit 2-3 mg/kg/j.
Ou :
1- avlocardyl cp 40mg: 80-240mg/j.`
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
            "1- myolastan cp : 2cp/j/10j.",
            "2- SSI 0,9% : perfusion de 250cc."
          ]
        }
      ],
      rawText: `CRAMPES:
1- myolastan cp: 2cp/j/10j.
2-SSI 0,9%: perfusion de 250cc.`
    },
    {
      id: "neuro-cat-crise-epilepsie",
      module: "Neuro",
      title: "7. CRISE D'ÉPILEPSIE",
      context: "Fiche de révision ECOS — Neurologie (Page 2)",
      redFlags: "*en cas de grand mal : trt anti comitial « matériel d'intubation à proximité ».",
      steps: [
        {
          label: "Mesures immédiates & trt de la crise",
          points: [
            "► Position latérale de sécurité + libération des voies aériennes sup (mettre une canule de Guédel) voire (en cas de grand mal) intubation orotrachéale et ventilation assistée + voie veineuse périphérique + restriction hydrique.",
            "1- rivotril inj 1mg : 1 inj IVL ou IM de 1mg à renouveler après 5 minutes. Ou : 1- valium inj 10mg : 10mg par voie intra-rectale ou 10-20mg en IVL ou IM.",
            "Grand mal : 1- rivotril inj 1mg (IVL/IM à renouveler après 5 min) ; 2- gardénal inj : 20mg/kg/20min en IVL dans du SSI 0,9%.",
            "En cas d'échec malade intubé : pentothal (penthiobarbital) 50mg en IVD puis 1-2g/24h IVSE. Ou : Thiopental (Nesdonal) 5 mg/kg en bolus, puis 5 mg/kg/h."
          ]
        },
        {
          label: "Trt de fond",
          points: [
            "A) épilepsie généralisée tonicoclonique : 1- dépakine 500mg (1cp x2/j matin et soir). Ou : 1- tégrétol 200mg cp LP (2cp/j matin et soir).",
            "B) épilepsie partielle : 1- tégrétol 200mg cp LP (2cp/j matin et soir).",
            "C) épilepsie généralisée type petit mal : 1- dépakine (15 mg/kg/j en 2 prises orales puis 30mg/kg/j au bout de 15 jours si pas d'amélioration)."
          ]
        },
        {
          label: "Conseils donnés au patient",
          points: [
            "Éviter les facteurs favorisants : alcool, surmenage, privation de sommeil, décalages horaires, certains médicaments, lumière intermittente (ordinateurs, boîte de nuit).",
            "Profession : éviter les métiers où la perte de connaissance est dangereuse (chauffeur de poids lourds, pilote, échafaudage, armée...).",
            "Sport : pas d'alpinisme, plongée, parachutisme... ; conduite automobile : pas avant 6 mois sans crise, avec traitement bien suivi.",
            "Grossesse : possible sous surveillance stricte du neurologue et du gynécologue.",
            "Surveillance clinique et dosage plasmatique en cas de substitution princeps/générique ; arrêt progressif si pas de crises depuis 2 ans."
          ]
        }
      ],
      rawText: `CRISE D'ÉPILEPSIE :
► Position latérale de sécurité + libération des voies aériennes sup (mettre une canule de Guédel) voire (en cas de grand mal) intubation orotrachéale et ventilation assistée + voie veineuse périphérique+ restriction hydrique.
Trt de la crise: 1-rivotril inj 1mg... Ou: 1-valium inj 10mg...
*en cas de grand mal: trt anti comitial << matériel d'intubation à proximité ». 1-rivotril inj 1mg... 2-gardénal inj: 20mg/kg/20minl en IVL dans du SSI 0,9%.
En cas d'échec malade intubé: pentothal 50mg en IVD puis 1-2g/24h IVSE. Ou: Thiopental (Nesdonal) 5 mg/kg en bolus, puis 5 mg/kg/h.
Trt de fond: A) épilepsie généralisée tonicoclonique (dépakine 500mg / tégrétol 200mg cp LP). B) épilepsie partielle (tégrétol 200mg cp LP). C) petit mal (dépakine 15 mg/kg/j puis 30mg/kg/j).
Conseils donnés au patient : éviter facteurs favorisants, profession, sport, conduite automobile (6 mois), grossesse, arrêt progressif (2 ans).`
    },
    {
      id: "neuro-cat-traumatisme-cranien",
      module: "Neuro",
      title: "8. TRAUMATISME CRÂNIEN (GRAVE)",
      context: "Fiche de révision ECOS — Neurologie (Page 2)",
      redFlags: "• Trt médical : dans tous les cas c'est une affaire de réanimateurs.",
      steps: [
        {
          label: "► Faire en urgence & radiologie",
          points: [
            "*deux voies veineuses : SSI 0,9%, macromolécule si hémorragie.",
            "*si perte de conscience : intubation et ventilation assistée et mise d'une canule de Guédel : 6L/minute.",
            "*laisser à jeun et restriction hydrique en position demi-assise. *pose d'une minerve.",
            "*radiologie : crâne face+profil, C1-C2 bouche ouverte, TLT, scanner cérébral."
          ]
        },
        {
          label: "• Trt médical",
          points: [
            "1- solumedrol inj : 120-500mg/j en IVL.",
            "2- perfalgan : 2-6 fl dans la perf.",
            "3- clamoxyl 1g inj : 3g en IVD.",
            "4- sérothérapie antitétanique si indication.",
            "5- mannitol 10% : 500-1000ml/24h en IVL en milieux très spécialisé. Ou : 5- citicoline 500mg/4ml inj : 500-750mg/24h en IV ou IM."
          ]
        }
      ],
      rawText: `TRAUMATISME CRÂNIEN : Grave.
► faire en urgence: deux voies veineuses (SSI 0,9%, macromolécule si hémorragie), intubation/ventilation + Guédel 6L/min si perte de conscience, à jeun, restriction hydrique, demi-assise, minerve.
Radiologie: crâne face+profil, C1-C2 bouche ouverte, TLT, scanner cérébral.
• Trt médical: solumedrol inj 120-500mg/j IVL, perfalgan 2-6 fl, clamoxyl 1g inj 3g IVD, SAT, mannitol 10% 500-1000ml/24h ou citicoline 500-750mg/24h.`
    },
    {
      id: "neuro-cat-avc-hemorragique",
      module: "Neuro",
      title: "9. AVC HÉMORRAGIQUE",
      context: "Fiche de révision ECOS — Neurologie (Page 3)",
      redFlags: "C'est une urgence neurologique donc hospitalisation.",
      steps: [
        {
          label: "Faire en urgence",
          points: [
            "*oxygénothérapie : 6L/min. *si perte de conscience : intubation et ventilation assistée avec pose de la canule de Guédel.",
            "*sonde nasogastrique. *position demi-assise. *restriction hydrique.",
            "*loxen : 1-5mg IVSE. *mannitol 20% : usage très spécialisé.",
            "*si convulsion : rivotril en IVL. *si thrombopénie : concentré plaquettaire. *si trt anticoagulant antérieur : sulfate de protamine. *si surdosage en AVK : vit K ou PPSB. *trt chirurgical si indication."
          ]
        },
        {
          label: "▲ Examen de certitude",
          points: [
            "Scanner ou IRM."
          ]
        }
      ],
      rawText: `AVC HÉMORRAGIQUE. C'est une urgence neurologique donc hospitalisation.
faire en urgence: oxygénothérapie 6L/min, intubation/ventilation + Guédel, SNG, demi-assise, restriction hydrique, loxen 1-5mg IVSE, mannitol 20%, rivotril IVL, concentré plaquettaire, sulfate de protamine, vit K/PPSB, chirurgie.
▲ Examen de certitude: scanner ou IRM.`
    },
    {
      id: "neuro-cat-avc-ischemique",
      module: "Neuro",
      title: "10. AVC ISCHÉMIQUE",
      context: "Fiche de révision ECOS — Neurologie (Page 3)",
      redFlags: "Hospitalisation car c'est une urgence neurologique (délai < 3h : affaire du neurologue).",
      steps: [
        {
          label: "A) À la phase aiguë & bilan étiologique",
          points: [
            "1- voie d'abord veineuse ; 2- SG 5% ; 3- aspirine 1g IV ; 4- ranitidine 50mg inj (si ulcéreux) ; 5- O2 4L/min ; 6- demi-assise (30°) ; 7- respecter HTA réactionnelle sauf TAD > 120 et TAS > 200 mmHg : loxen IVL 1cc chaque 5 min.",
            "► IRM en urgence pour éliminer AVC hémorragique. Si absent : 8- héparine IVSE (300-500UI/kg/j, TCK 1,5-2x témoin) ou 9- HBPM (3000-6000 UI x2/j) ou 10- AVK per os. Si < 3h (18-85 ans) : 11- thrombolyse (actilyse). 13- antipyrétique et hydratation si fièvre.",
            "Examens complémentaires : ECG, glycémie, TLT, dextro, FNS, TP, TCK, fibrinogène, plaquettes, urée/créat, uricémie, GDS, VS, BU, bilan hépatique, cholestérol/triglycérides, écho-doppler vaisseaux du cou + DTC, ETT/ETO."
          ]
        },
        {
          label: "B) Prophylaxie & C) Kinésithérapie",
          points: [
            "Prophylaxie : HTA + bilan retentissement (FO, écho cardio), dyslipidémie, arrêt tabac et contraception estro-progestative.",
            "Ordonnance : 1- Aspegic 250mg (jusqu'à 350mg/j) ou Plavix 75mg (1cp/j) ; 2- Somazina SO (3ml x3/j) ou Citicoline 250mg inj (1 inj IM/j).",
            "▲ Kinésithérapie (précoce) : marche, mouvements des membres, phonation (jusqu'à 6-12 mois)."
          ]
        }
      ],
      rawText: `AVC ISCHÉMIQUE : Hospitalisation urgence neurologique. A) Phase aiguë + IRM + héparine/HBPM/AVK/actilyse + bilan. B) Prophylaxie + ordonnance. C) Kinésithérapie (6-12 mois).`
    },
    {
      id: "neuro-cat-meningites",
      module: "Neuro",
      title: "11. MÉNINGITES",
      context: "Fiche de révision ECOS — Neurologie (Pages 4–5)",
      redFlags: "Trt médical sans attendre les résultats microbiologiques.",
      steps: [
        {
          label: "A) Purulente & adaptation microbiologique",
          points: [
            "► 1-2 VVP, ventilation, lutte contre l'œdème cérébral. Probabiliste : clamoxyl inj (200mg/kg/j en 4 IVL) ou claforan (200-300mg/kg/j) ou rocéfine (70-100mg/kg/j en 2 IVL). Anaérobies : péni G + flagyl. Nné : amoxicilline + aminoside + claforan.",
            "Adaptation : 1) méningocoque (clamoxyl/céfotaxime 200mg/kg/j 7-10j) ; 2) pneumocoque (céfotaxime + vancomycine 2 sem ; si résistance : vancomycine + rifampicine) ; 3) hémophilus influenza (cefotaxime/thiamphenicol 2 sem) ; 4) listéria (clamoxyl + gentamicine 3 sem) ; 5) BGN (C3G + gentamicine 4 sem) ; 6) staphylocoques ; 7) syphilitiques ; 8) brucellienne ; 9) tuberculose (4 antituberculeux 12 mois).",
            "NB adjuvant : dexaméthasone 10mg avant ATB puis /6h pdt 4j ; vaccination si méningocoque ; anti-œdème ; antiépileptique ; anti-phlébite. Prophylaxie : spiramycine (2g/j x5j) ou rifampicine."
          ]
        },
        {
          label: "B) Méningite virale & C) Mycosiques",
          points: [
            "B) Virale : 1- zovirax (15mg/kg/8h IVL 2-3 sem) ; 2- rivotril (1-2mg/12h IVSE) ; 3- gardénal (10mg/kg/j IVL) ; parfois ampicilline/aminosides.",
            "C) Mycosiques : a- candida (ancotil, fungizone, HHC, aspégic) ; b- cryptococcose (fungizone, ancotil, triflucan cp 400mg/j 6-8 sem)."
          ]
        }
      ],
      rawText: `MÉNINGITES : A) Purulente + adaptation + dexaméthasone + prophylaxie (spiramycine/rifampicine). B) Virale (zovirax). C) Mycosiques (candida, cryptococcose).`
    },
    {
      id: "neuro-cat-comas-non-traumatiques",
      module: "Neuro",
      title: "12. COMAS NON TRAUMATIQUES",
      context: "Fiche de révision ECOS — Neurologie (Page 6)",
      redFlags: "N.B. : Vit B1 dans G 5% (risque de Gayet-Wernicke) ; Naloxone (opiacés) ; Anexate (benzodiazépines).",
      steps: [
        {
          label: "1–6. Conduite à tenir immédiate",
          points: [
            "1. LVAS (intubation/ventilation si coma profond + dépression respiratoire). 2. VVP + dextro. 3. 20 ml de G 30% IVD systématique. 4. Sonde gastrique. 5. Sonde vésicale. 6. Mesures non spécifiques (nursing, mobilisation, kinésithérapie, prévention phlébites, désencombrement, pansement digestif, protection cornéenne)."
          ]
        },
        {
          label: "7–9. Examens clinique, bio & imagerie",
          points: [
            "7. Fonctions vitales (pouls, TA, FR, température). 8. Examen neurologique. 9. Ionogramme, urée/créat, glycémie, calcémie, NFS, bilan hépatique, GDS, toxiques, HbCO, alcoolémie, hémocultures/ECBU, PL si fièvre/syndrome méningé, ECG, radio thorax, scanner cérébral, EEG."
          ]
        }
      ],
      rawText: `COMAS NON TRAUMATIQUES : 1. LVAS, 2. VVP + dextro, 3. G 30% 20ml IVD, 4. SNG, 5. Sonde vésicale, 6. Mesures non spécifiques, 7. Fonctions vitales, 8. Examen neuro, 9. Bilans, scanner, PL, EEG.`
    },
    {
      id: "neuro-cat-guillain-barre",
      module: "Neuro",
      title: "13. SYNDROME DE GUILLAIN-BARRÉ",
      context: "Fiche de révision ECOS — Neurologie (Page 7)",
      redFlags: "Polyradiculonévrite aiguë inflammatoire.",
      steps: [
        {
          label: "A) Trt de la phase aiguë",
          points: [
            "1- SG5% 1500cc/j ; 2- vit B1-B6 ; 3- NaCl 6g/l SG5% ; 4- KCl 2g/l SG5%.",
            "Paralysie complète : calciparine s/c 0,3ml x3/j ou héparine 500UI/kg/24h IVSE. Marche normale : calciparine 0,3ml x1/j. Bradycardie : atropine 0,25-0,5mg s/c /6h. Maalox 3 sac/j ; UGD : azantac IVD ; SNG & kinésithérapie."
          ]
        },
        {
          label: "B) Bilan à faire",
          points: [
            "Ionogramme, glycémie, FNS, plaquettes, TP, TCK, PL, sérologies (HIV, Lyme, HBs), GDS, ECG, TLT, ECBU, +++ EMG (bloc de conduction ou ralentissement)."
          ]
        }
      ],
      rawText: `SYNDROME DE GUILLAIN-BARRÉ : A) SG5%, B1-B6, NaCl, KCl, calciparine/héparine, atropine, SNG, kinésithérapie. B) Bilans + EMG.`
    },
    {
      id: "neuro-cat-sclerose-en-plaques",
      module: "Neuro",
      title: "14. SCLÉROSE EN PLAQUES",
      context: "Fiche de révision ECOS — Neurologie (Page 7)",
      redFlags: "NB : diagnostic de certitude basé sur IRM + PE multimodaux (PEA, PEV, PES, PEM).",
      steps: [
        {
          label: "A) Trt de la poussée",
          points: [
            "1- solumedrol 1-1,5g bolus dans 250cc SG5% sur 2h/j pdt 3j ; 2- KCl 2g/l/j.",
            "Symptomatique : spasticité (baclofène 10mg, dantrolène) ; troubles urinaires (vit C, ditropan, xatral) ; dépression (tricycliques) ; douleur (tégrétol 200mg 6cp/j)."
          ]
        },
        {
          label: "B) Trt de fond & examens",
          points: [
            "1- immunosuppresseurs (imurel 2,5mg/kg/j + contrôle hématologique) ; 2- immunomodulateurs (rebif 22-44 µg s/c x3/sem ou copolymère).",
            "Autres examens : ECBU, sérologies (HIV, Lyme, TPHA/VDRL, HTLV1), lactates+pyruvate, test psychométrique, LCR."
          ]
        }
      ],
      rawText: `SCLÉROSE EN PLAQUES : A) Solumédrol bolus + KCl + symptomatique. B) Imurel / Rebif + IRM + PE + LCR.`
    },
    {
      id: "neuro-cat-neuropathies-peripheriques-diffuses",
      module: "Neuro",
      title: "15. NEUROPATHIES PÉRIPHÉRIQUES DIFFUSES",
      context: "Fiche de révision ECOS — Neurologie (Page 8)",
      redFlags: "",
      steps: [
        {
          label: "A–G) Étiologies & traitements",
          points: [
            "A) Alcoolo-carentielle : vit B1 500mg IM x2/j (21-30j), vit B1-B6 250mg 4cp/j, arrêt alcool. B) Diabétiques : insuline, arrêt toxiques, vit B1-B6. C) Folates : spéciafoldine 3cp/j. D) Arsenic/mercure/or : dimercaprol (BAL). E) Organophosphorés : pralidoxine (contrathion). F) Plomb : EDTA calcique 25-50mg/kg/j IV 5j + SSI 0,9%. G) Isoniazide : vit B6 250mg/j IM 3 sem."
          ]
        }
      ],
      rawText: `NEUROPATHIES PERIPHERIQUES DIFFUSES : A) alcoolo-carentielle, B) diabétiques, C) folates, D) arsenic/mercure/or, E) organophosphorés, F) plomb, G) isoniazide.`
    },
    {
      id: "neuro-cat-asthenie",
      module: "Neuro",
      title: "16. ASTHÉNIE",
      context: "Fiche de révision ECOS — Neurologie (Page 8)",
      redFlags: "",
      steps: [
        {
          label: "▲ Bilan étiologique",
          points: [
            "FNS (anémie), VS, ionogramme, calcémie, kaliémie, bilan martial, CPK, EMG (si atteinte musculaire), glycémie (si polyuropolydipsie), TSH, hémocultures, échocardiographie (endocardite d'Osler)."
          ]
        }
      ],
      rawText: `ASTHÉNIE : FNS, VS, ionogramme, calcémie, kaliémie, bilan martial, CPK, EMG, glycémie, TSH, hémocultures, écho cardiographie.`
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
            "1. Tanganil : 1 amp IVD lente (renouvelable 1 fois).",
            "2. Primpéran : 1 cp 3 fois/j.",
            "3. Serc 8 mg ou Vastarel 20 mg : 1 cp 3 fois/j pendant 1 mois.",
            "Repos au lit et arrêt de travail."
          ]
        }
      ],
      rawText: `VERTIGES : 1. Tanganil, 2. Primpéran, 3. Serc 8 mg ou Vastarel 20 mg, repos au lit et arrêt de travail.`
    },
    {
      id: "neuro-cat-complications-alcoolisme",
      module: "Neuro",
      title: "18. COMPLICATIONS NEUROLOGIQUES DE L'ALCOOLISME",
      context: "Fiche de révision ECOS — Neurologie (Pages 9–10)",
      redFlags: "Delirium tremens : risque suicidaire & IH (cirrhose) ; Gayet-Wernicke : SSI 0,9% (pas de SG5% seul) ; Myélinolyse centro-pontine : évolution fatale à court terme.",
      steps: [
        {
          label: "A–D) Formes aiguës",
          points: [
            "A) Ivresse pathologique : SG30% 20ml + glucagon ; sédatif (méprobamate 400mg ou valium 10mg). B) Coma éthylique : VVP, LVAS/O2/intubation, SG30%, macromolécules, SG + NaCl + KCl, vit B1/B6/PP + bilans/ECG/TLT/scanner. C) Delirium tremens : 2/3 SSI 0,9% + 1/3 SG + KCl, vitamines, valium. D) Gayet-Wernicke : vit B1 500mg-1g + SSI 0,9% (pas de SG5% seul), vit B6+PP."
          ]
        },
        {
          label: "E–H) Sevrage & formes chroniques",
          points: [
            "E) Sevrage alcoolique : 1/2 SG5% + 1/2 SSI 0,9%, vit B1/B6/PP, valium (éviter si cirrhose). F) Neuropathie périphérique : vit B6/B1/PP, spéciafoldine ; douleur : rivotril/amitriptyline ; sevrage définitif. G) Atrophie cérébelleuse : sevrage + marche à pied. H) Marchiafava-Bignami : symptomatique. Myélinolyse centro-pontine : évolution fatale à court terme."
          ]
        }
      ],
      rawText: `COMPLICATIONS NEUROLOGIQUES DE L'ALCOOLISME : A) ivresse pathologique, B) coma éthylique, C) delirium tremens, D) Gayet-Wernicke, E) sevrage, F) neuropathie, G) atrophie cérébelleuse, H) Marchiafava-Bignami, myélinolyse centro-pontine.`
    }
  ];

  try {
    if (typeof window.registerMoonQBatch === "function") {
      window.registerMoonQBatch("cat", NEURO_CAT_BATCH);
      return;
    }

    window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [], cat: [] };
    window.MOON_Q_DATA.cat = Array.isArray(window.MOON_Q_DATA.cat)
      ? window.MOON_Q_DATA.cat
      : [];

    const existingIds = new Set(window.MOON_Q_DATA.cat.map((c) => c && c.id));
    for (const item of NEURO_CAT_BATCH) {
      if (!existingIds.has(item.id)) {
        window.MOON_Q_DATA.cat.push(item);
        existingIds.add(item.id);
      }
    }

    if (typeof window.renderDashboard === "function") {
      window.renderDashboard();
    }
    if (window.state && window.state.currentView === "lessons") {
      if (window.state.section === "cat" && typeof window.renderCatView === "function") {
        window.renderCatView();
      }
    }
  } catch (err) {
    console.error("Moon Q data-neuro.js load error:", err);
  }
})();
